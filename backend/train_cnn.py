"""Train the plant disease CNN (transfer learning) and export it to ONNX.

Usage (from the project root, inside the backend virtual environment):

    python backend/train_cnn.py --data-root "Dataset/New Plant Diseases Dataset(Augmented)/New Plant Diseases Dataset(Augmented)"

Outputs (in backend/models/):
    plant_disease_cnn.onnx   - the model the web app loads
    plant_disease_cnn.json   - class names, accuracy, calibration temperature
    plant_disease_cnn.pt     - PyTorch checkpoint (only needed to continue training)
"""

import argparse
import json
import math
import time
from datetime import datetime, timezone
from pathlib import Path

import torch
import torch.nn as nn
from torch.utils.data import DataLoader, Subset
from torchvision import datasets, models, transforms

IMAGE_SIZE = 224
MEAN = [0.485, 0.456, 0.406]
STD = [0.229, 0.224, 0.225]


def build_model(arch, num_classes, pretrained=True):
    if arch == "efficientnet_b0":
        weights = models.EfficientNet_B0_Weights.IMAGENET1K_V1 if pretrained else None
        model = models.efficientnet_b0(weights=weights)
        model.classifier[1] = nn.Linear(model.classifier[1].in_features, num_classes)
    elif arch == "mobilenet_v3_large":
        weights = models.MobileNet_V3_Large_Weights.IMAGENET1K_V2 if pretrained else None
        model = models.mobilenet_v3_large(weights=weights)
        model.classifier[3] = nn.Linear(model.classifier[3].in_features, num_classes)
    else:
        raise ValueError(f"Unknown architecture: {arch}")
    return model


def build_transforms():
    # Heavy augmentation: the dataset is shot in lab conditions, so we vary framing,
    # lighting and sharpness to cope better with real photos taken in the field.
    train_tf = transforms.Compose(
        [
            transforms.RandomRotation(25),
            transforms.RandomResizedCrop(IMAGE_SIZE, scale=(0.45, 1.0), ratio=(0.75, 1.33)),
            transforms.RandomHorizontalFlip(),
            transforms.RandomVerticalFlip(),
            transforms.ColorJitter(brightness=0.35, contrast=0.35, saturation=0.35, hue=0.04),
            transforms.RandomApply([transforms.GaussianBlur(5, sigma=(0.1, 2.0))], p=0.2),
            transforms.ToTensor(),
            transforms.Normalize(MEAN, STD),
            transforms.RandomErasing(p=0.2, scale=(0.02, 0.12)),
        ]
    )
    eval_tf = transforms.Compose(
        [
            transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
            transforms.ToTensor(),
            transforms.Normalize(MEAN, STD),
        ]
    )
    return train_tf, eval_tf


def limit_per_class(dataset, max_per_class):
    if not max_per_class:
        return dataset
    counts = {}
    keep = []
    for index, (_, label) in enumerate(dataset.samples):
        if counts.get(label, 0) < max_per_class:
            counts[label] = counts.get(label, 0) + 1
            keep.append(index)
    return Subset(dataset, keep)


@torch.no_grad()
def evaluate(model, loader, device, use_amp):
    model.eval()
    all_logits = []
    all_labels = []
    for images, labels in loader:
        images = images.to(device, non_blocking=True)
        with torch.autocast(device_type=device.type, enabled=use_amp):
            logits = model(images)
        all_logits.append(logits.float().cpu())
        all_labels.append(labels)
    logits = torch.cat(all_logits)
    labels = torch.cat(all_labels)
    accuracy = (logits.argmax(1) == labels).float().mean().item()
    return accuracy, logits, labels


def fit_temperature(logits, labels):
    """Find the softmax temperature that makes confidence scores honest on validation data."""
    log_t = torch.zeros(1, requires_grad=True)
    optimizer = torch.optim.LBFGS([log_t], lr=0.1, max_iter=100)
    criterion = nn.CrossEntropyLoss()

    def closure():
        optimizer.zero_grad()
        loss = criterion(logits / log_t.exp(), labels)
        loss.backward()
        return loss

    optimizer.step(closure)
    return float(log_t.exp().item())


def per_class_recall(logits, labels, class_names):
    predicted = logits.argmax(1)
    recall = {}
    for index, name in enumerate(class_names):
        mask = labels == index
        total = int(mask.sum())
        recall[name] = round(float((predicted[mask] == index).float().mean()), 4) if total else None
    return recall


def main():
    parser = argparse.ArgumentParser(description="Train the plant disease CNN and export ONNX.")
    parser.add_argument("--data-root", required=True, help="Folder that contains train/ and valid/")
    parser.add_argument("--output-dir", default=str(Path(__file__).resolve().parent / "models"))
    parser.add_argument("--arch", default="efficientnet_b0", choices=["efficientnet_b0", "mobilenet_v3_large"])
    parser.add_argument("--epochs", type=int, default=4)
    parser.add_argument("--batch-size", type=int, default=32)
    parser.add_argument("--lr", type=float, default=5e-4)
    parser.add_argument("--workers", type=int, default=8)
    parser.add_argument("--max-per-class", type=int, default=None, help="Limit images per class (smoke tests)")
    parser.add_argument("--init-from", default=None, help="Checkpoint (.pt) to continue from; use --epochs 0 to only export it")
    parser.add_argument("--amp", action="store_true", help="Mixed precision (faster on RTX cards; no gain on GTX 16xx)")
    args = parser.parse_args()

    data_root = Path(args.data_root)
    output_dir = Path(args.output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    use_amp = device.type == "cuda" and args.amp
    torch.backends.cudnn.benchmark = True
    print(f"device: {device} | amp: {use_amp} | arch: {args.arch}", flush=True)

    train_tf, eval_tf = build_transforms()
    train_full = datasets.ImageFolder(data_root / "train", transform=train_tf)
    valid_full = datasets.ImageFolder(data_root / "valid", transform=eval_tf)
    class_names = train_full.classes
    if valid_full.classes != class_names:
        raise ValueError("Validation class folders do not match training class folders.")

    train_set = limit_per_class(train_full, args.max_per_class)
    valid_set = limit_per_class(valid_full, args.max_per_class)
    print(f"classes: {len(class_names)} | train: {len(train_set)} | valid: {len(valid_set)}", flush=True)

    loader_args = dict(num_workers=args.workers, pin_memory=device.type == "cuda", persistent_workers=args.workers > 0)
    train_loader = DataLoader(train_set, batch_size=args.batch_size, shuffle=True, drop_last=True, **loader_args)
    valid_loader = DataLoader(valid_set, batch_size=args.batch_size * 2, shuffle=False, **loader_args)

    model = build_model(args.arch, len(class_names)).to(device)
    criterion = nn.CrossEntropyLoss(label_smoothing=0.1)
    optimizer = torch.optim.AdamW(model.parameters(), lr=args.lr, weight_decay=1e-4)
    total_steps = args.epochs * len(train_loader)
    scheduler = None
    if total_steps > 0:
        scheduler = torch.optim.lr_scheduler.OneCycleLR(
            optimizer, max_lr=args.lr, total_steps=total_steps, pct_start=0.15
        )
    scaler = torch.amp.GradScaler(device.type, enabled=use_amp)

    checkpoint_path = output_dir / "plant_disease_cnn.pt"
    best_accuracy = 0.0
    best_logits = None
    best_labels = None
    started = time.time()

    if args.init_from:
        # Continue from an earlier checkpoint (or, with --epochs 0, just evaluate and export it).
        previous = torch.load(args.init_from, map_location="cpu", weights_only=True)
        if previous["class_names"] != class_names:
            raise ValueError("The checkpoint was trained on different class folders.")
        model.load_state_dict(previous["state_dict"])
        best_accuracy, best_logits, best_labels = evaluate(model, valid_loader, device, use_amp)
        print(f"loaded {args.init_from} | validation accuracy {best_accuracy:.4f}", flush=True)
        torch.save(
            {"arch": args.arch, "class_names": class_names, "state_dict": model.state_dict(), "accuracy": best_accuracy},
            checkpoint_path,
        )
    elif args.epochs < 1:
        raise ValueError("--epochs must be at least 1 unless --init-from is given.")

    for epoch in range(1, args.epochs + 1):
        model.train()
        epoch_start = time.time()
        running_loss = 0.0
        running_correct = 0
        running_seen = 0
        for step, (images, labels) in enumerate(train_loader, start=1):
            images = images.to(device, non_blocking=True)
            labels = labels.to(device, non_blocking=True)
            optimizer.zero_grad(set_to_none=True)
            with torch.autocast(device_type=device.type, enabled=use_amp):
                logits = model(images)
                loss = criterion(logits, labels)
            if not math.isfinite(loss.item()):
                raise RuntimeError(
                    "Loss became NaN/inf. If --amp is on, rerun without it; otherwise lower --lr."
                )
            scaler.scale(loss).backward()
            scaler.step(optimizer)
            scaler.update()
            scheduler.step()

            running_loss += loss.item() * labels.size(0)
            running_correct += (logits.argmax(1) == labels).sum().item()
            running_seen += labels.size(0)
            if step % 100 == 0 or step == len(train_loader):
                speed = running_seen / (time.time() - epoch_start)
                print(
                    f"epoch {epoch}/{args.epochs} step {step}/{len(train_loader)} "
                    f"loss {running_loss / running_seen:.4f} acc {running_correct / running_seen:.4f} "
                    f"{speed:.0f} img/s",
                    flush=True,
                )

        accuracy, logits, labels = evaluate(model, valid_loader, device, use_amp)
        print(
            f"== epoch {epoch} done in {(time.time() - epoch_start) / 60:.1f} min | "
            f"validation accuracy {accuracy:.4f}",
            flush=True,
        )
        if accuracy >= best_accuracy:
            best_accuracy, best_logits, best_labels = accuracy, logits, labels
            torch.save(
                {"arch": args.arch, "class_names": class_names, "state_dict": model.state_dict(), "accuracy": accuracy},
                checkpoint_path,
            )

    # Reload the best weights, calibrate and export.
    checkpoint = torch.load(checkpoint_path, map_location="cpu", weights_only=True)
    export_model = build_model(args.arch, len(class_names), pretrained=False)
    export_model.load_state_dict(checkpoint["state_dict"])
    export_model.eval()

    temperature = fit_temperature(best_logits, best_labels)
    onnx_path = output_dir / "plant_disease_cnn.onnx"
    dummy = torch.randn(1, 3, IMAGE_SIZE, IMAGE_SIZE)
    torch.onnx.export(
        export_model,
        dummy,
        str(onnx_path),
        input_names=["image"],
        output_names=["logits"],
        dynamic_axes={"image": {0: "batch"}, "logits": {0: "batch"}},
        opset_version=17,
        dynamo=False,
    )

    metadata = {
        "arch": args.arch,
        "class_names": class_names,
        "image_size": IMAGE_SIZE,
        "mean": MEAN,
        "std": STD,
        "temperature": round(temperature, 4),
        "validation_accuracy": round(best_accuracy, 6),
        "validation_images": int(best_labels.numel()),
        "training_images": len(train_set),
        "epochs": args.epochs,
        "per_class_recall": per_class_recall(best_logits, best_labels, class_names),
        "trained_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    }
    (output_dir / "plant_disease_cnn.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")

    print(f"best validation accuracy: {best_accuracy:.4f} | temperature: {temperature:.3f}", flush=True)
    print(f"saved: {onnx_path}", flush=True)
    print(f"total time: {(time.time() - started) / 60:.1f} min", flush=True)


if __name__ == "__main__":
    main()
