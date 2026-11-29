import { Camera, ImagePlus, RotateCcw, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { useLanguage } from "../i18n.jsx";

export default function UploadBox({ previewUrl, onFileSelect, onRemove }) {
  const cameraRef = useRef(null);
  const galleryRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const { t } = useLanguage();

  function handleFile(nextFile) {
    if (!nextFile) return;
    // Some phones report no type at all; only reject files that are clearly not photos.
    if (nextFile.type && !nextFile.type.startsWith("image/")) {
      setError(t("error.notImage"));
      return;
    }
    setError("");
    onFileSelect(nextFile);
  }

  function handleInput(event) {
    handleFile(event.target.files?.[0]);
    event.target.value = ""; // lets the user pick the same photo again
  }

  return (
    <div className="rounded-lg border border-forest-100 bg-white p-4 shadow-soft">
      <div
        className={`rounded-lg border-2 border-dashed p-4 text-center transition ${
          dragging ? "border-forest-500 bg-forest-50" : "border-forest-200 bg-[#fbfdf8]"
        }`}
        onDragEnter={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          handleFile(event.dataTransfer.files?.[0]);
        }}
      >
        {previewUrl ? (
          <div>
            <img src={previewUrl} alt="" className="mx-auto max-h-80 w-full rounded-md object-contain" />
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-md border border-forest-200 px-4 py-3 text-base font-semibold text-forest-800 hover:bg-forest-50"
                onClick={() => galleryRef.current?.click()}
              >
                <RotateCcw size={18} aria-hidden="true" />
                {t("predict.change")}
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-md border border-red-200 px-4 py-3 text-base font-semibold text-red-700 hover:bg-red-50"
                onClick={onRemove}
              >
                <Trash2 size={18} aria-hidden="true" />
                {t("predict.remove")}
              </button>
            </div>
          </div>
        ) : (
          <div className="py-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                className="inline-flex min-h-[64px] items-center justify-center gap-3 rounded-lg bg-forest-700 px-4 py-4 text-lg font-bold text-white shadow-sm hover:bg-forest-800"
                onClick={() => cameraRef.current?.click()}
              >
                <Camera size={26} aria-hidden="true" />
                {t("predict.take")}
              </button>
              <button
                type="button"
                className="inline-flex min-h-[64px] items-center justify-center gap-3 rounded-lg border-2 border-forest-600 bg-white px-4 py-4 text-lg font-bold text-forest-800 hover:bg-forest-50"
                onClick={() => galleryRef.current?.click()}
              >
                <ImagePlus size={26} aria-hidden="true" />
                {t("predict.choose")}
              </button>
            </div>
            <p className="mt-4 hidden text-sm text-slate-500 md:block">{t("predict.drop")}</p>
          </div>
        )}
      </div>

      <input ref={cameraRef} className="sr-only" type="file" accept="image/*" capture="environment" onChange={handleInput} />
      <input ref={galleryRef} className="sr-only" type="file" accept="image/*" onChange={handleInput} />
      {error && <p className="mt-3 text-base font-medium text-red-700">{error}</p>}
    </div>
  );
}
