import { Lightbulb, Loader2, Search, ServerCrash } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import PredictionCard from "../components/PredictionCard.jsx";
import UploadBox from "../components/UploadBox.jsx";
import { CROPS, useLanguage } from "../i18n.jsx";
import SecondOpinionCard from "../components/SecondOpinionCard.jsx";
import { askSecondOpinion, checkApiHealth, predictDisease, prepareImage } from "../services/api.js";
import { newId, savePrediction, updatePrediction } from "../services/history.js";

const KNOWN_ERRORS = ["bad_image", "model_missing", "too_large", "server"];
const ONLINE_KEY = "plantdx-online-check";

export default function Predict() {
  const { t, lang } = useLanguage();
  const [crop, setCrop] = useState("");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorKey, setErrorKey] = useState("");
  const resultRef = useRef(null);

  // Optional online second opinion (Google Gemini): offered only when the server has a key.
  const [onlineAvailable, setOnlineAvailable] = useState(false);
  const [useOnline, setUseOnline] = useState(() => {
    try {
      return localStorage.getItem(ONLINE_KEY) !== "off";
    } catch {
      return true;
    }
  });
  const [opinion, setOpinion] = useState(null);
  const checkNumber = useRef(0);

  useEffect(() => {
    checkApiHealth()
      .then((health) => setOnlineAvailable(Boolean(health.online?.enabled)))
      .catch(() => setOnlineAvailable(false));
  }, []);

  function toggleOnline(event) {
    setUseOnline(event.target.checked);
    try {
      localStorage.setItem(ONLINE_KEY, event.target.checked ? "on" : "off");
    } catch {
      // The choice simply will not be remembered.
    }
  }

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function clearResult() {
    checkNumber.current += 1; // any online answer still on its way is for an old photo
    setResult(null);
    setOpinion(null);
    setErrorKey("");
  }

  function handleFileSelect(nextFile) {
    setFile(nextFile);
    setPreviewUrl(URL.createObjectURL(nextFile));
    clearResult();
  }

  function handleRemove() {
    setFile(null);
    setPreviewUrl("");
    clearResult();
  }

  function handleReset() {
    handleRemove();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDetect() {
    if (!file || loading) return;
    setLoading(true);
    setErrorKey("");

    try {
      const { upload, thumbnail } = await prepareImage(file);
      const prediction = await predictDisease(upload, crop);
      const entryId = newId();
      setResult(prediction);
      savePrediction({
        id: entryId,
        createdAt: new Date().toISOString(),
        imageUrl: thumbnail,
        raw_class: prediction.raw_class,
        disease: prediction.disease,
        confidence: prediction.confidence,
        certainty: prediction.certainty,
        is_healthy: prediction.is_healthy,
        severity: prediction.severity,
        info: prediction.info
      });
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);

      if (onlineAvailable && useOnline) {
        // The offline result is already on screen; the online opinion arrives a few seconds later.
        const thisCheck = (checkNumber.current += 1);
        setOpinion({ status: "loading" });
        askSecondOpinion(upload, { crop, lang })
          .then((data) => {
            if (checkNumber.current !== thisCheck) return;
            // The server mixed both checks into one answer: show that instead of the offline-only one.
            const combined = data.result;
            setResult(combined);
            setOpinion({ status: "done" });
            updatePrediction(entryId, {
              raw_class: combined.raw_class,
              disease: combined.disease,
              confidence: combined.confidence,
              certainty: combined.certainty,
              is_healthy: combined.is_healthy,
              severity: combined.severity,
              info: combined.info
            });
          })
          .catch((onlineError) => {
            if (checkNumber.current === thisCheck) {
              setOpinion({ status: "error", code: onlineError?.response?.data?.code || "online_no_internet" });
            }
          });
      }
    } catch (requestError) {
      const code = requestError?.response?.data?.code;
      if (!requestError?.response) setErrorKey("error.network");
      else setErrorKey(KNOWN_ERRORS.includes(code) ? `error.${code}` : "error.server");
    } finally {
      setLoading(false);
    }
  }

  const tips = ["predict.tip1", "predict.tip2", "predict.tip3", "predict.tip4"];

  return (
    <section className="page-shell py-6 sm:py-10">
      <h1 className="text-3xl font-bold text-forest-950 sm:text-4xl">{t("predict.title")}</h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-forest-900">{t("predict.step1")}</h2>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
              <CropButton active={crop === ""} emoji="❓" label={t("predict.auto")} onClick={() => setCrop("")} />
              {CROPS.map((item) => (
                <CropButton
                  key={item.id}
                  active={crop === item.id}
                  emoji={item.emoji}
                  label={item[lang]}
                  onClick={() => setCrop(item.id)}
                />
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-forest-900">{t("predict.step2")}</h2>
            <div className="mt-3">
              <UploadBox previewUrl={previewUrl} onFileSelect={handleFileSelect} onRemove={handleRemove} />
            </div>

            {!file && (
              <div className="mt-4 rounded-lg border border-forest-100 bg-white p-4">
                <p className="flex items-center gap-2 text-base font-bold text-forest-900">
                  <Lightbulb size={20} aria-hidden="true" />
                  {t("predict.tipsTitle")}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-base leading-7 text-slate-700">
                  {tips.map((tip) => (
                    <li key={tip}>{t(tip)}</li>
                  ))}
                </ul>
              </div>
            )}

            {onlineAvailable && (
              <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-lg border border-sky-200 bg-sky-50 p-4 text-base text-sky-950">
                <input
                  type="checkbox"
                  checked={useOnline}
                  onChange={toggleOnline}
                  className="mt-1 h-5 w-5 shrink-0 accent-sky-700"
                />
                <span>{t("online.toggle")}</span>
              </label>
            )}

            {file && !result && (
              <button
                type="button"
                disabled={loading}
                onClick={handleDetect}
                className="mt-4 inline-flex min-h-[64px] w-full items-center justify-center gap-3 rounded-lg bg-forest-700 px-5 py-4 text-xl font-bold text-white shadow-sm hover:bg-forest-800 disabled:cursor-wait disabled:bg-forest-400"
              >
                {loading ? <Loader2 className="animate-spin" size={24} aria-hidden="true" /> : <Search size={24} aria-hidden="true" />}
                {loading ? t("predict.loading") : t("predict.button")}
              </button>
            )}

            {errorKey && (
              <div className="mt-4 flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-base text-red-800">
                <ServerCrash className="mt-1 shrink-0" size={20} aria-hidden="true" />
                <p>{t(errorKey)}</p>
              </div>
            )}
          </div>
        </div>

        <div ref={resultRef} className="scroll-mt-20">
          <h2 className="text-xl font-bold text-forest-900">{t("predict.step3")}</h2>
          <div className="mt-3">
            <PredictionCard
              result={result}
              onReset={handleReset}
              afterBanner={<SecondOpinionCard state={opinion} />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CropButton({ active, emoji, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex min-h-[76px] flex-col items-center justify-center gap-1 rounded-lg border-2 px-1 py-2 text-center text-sm font-semibold leading-tight transition ${
        active
          ? "border-forest-700 bg-forest-100 text-forest-900"
          : "border-forest-100 bg-white text-slate-700 hover:border-forest-300"
      }`}
    >
      <span className="text-2xl" aria-hidden="true">
        {emoji}
      </span>
      <span>{label}</span>
    </button>
  );
}
