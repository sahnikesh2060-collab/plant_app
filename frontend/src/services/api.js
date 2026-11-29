import axios from "axios";

// Empty base URL = same address the page was opened from (the Flask server serves both).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
  timeout: 60000
});

export async function predictDisease(file, crop) {
  const formData = new FormData();
  formData.append("image", file, file.name || "leaf.jpg");
  if (crop) formData.append("crop", crop);
  const { data } = await api.post("/api/predict", formData);
  return data;
}

/**
 * Online double-check (Google Gemini). The server mixes it with the offline model and returns one
 * combined answer in `result`. Only called when the server has a key and the user allows it.
 */
export async function askSecondOpinion(file, { crop, lang }) {
  const formData = new FormData();
  formData.append("image", file, file.name || "leaf.jpg");
  formData.append("lang", lang);
  if (crop) formData.append("crop", crop);
  const { data } = await api.post("/api/second-opinion", formData, { timeout: 90000 });
  return data;
}

export async function checkApiHealth() {
  const { data } = await api.get("/api/health");
  return data;
}

export const qrCodeUrl = `${import.meta.env.VITE_API_URL || ""}/api/qr.svg`;

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("unreadable image"));
    };
    image.src = url;
  });
}

function drawScaled(image, maxSide) {
  const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

/**
 * Shrink a phone photo before upload (fast on slow Wi-Fi) and make a tiny thumbnail for history.
 * Falls back to the original file if the browser cannot decode it.
 */
export async function prepareImage(file) {
  try {
    const image = await loadImage(file);
    const upload = await new Promise((resolve) => drawScaled(image, 1280).toBlob(resolve, "image/jpeg", 0.9));
    const thumbnail = drawScaled(image, 240).toDataURL("image/jpeg", 0.7);
    if (!upload) return { upload: file, thumbnail };
    return { upload: new File([upload], "leaf.jpg", { type: "image/jpeg" }), thumbnail };
  } catch {
    return { upload: file, thumbnail: "" };
  }
}
