import { AlertTriangle, CheckCircle2, Eye, HelpCircle, ListChecks, RotateCcw, ShieldCheck, Sprout, Square, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { localeFor, useLanguage } from "../i18n.jsx";

const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

/** True unless the device has reported its voices and none of them speaks this language. */
function useHasVoice(lang) {
  const [hasVoice, setHasVoice] = useState(true);
  useEffect(() => {
    if (!canSpeak) return undefined;
    function check() {
      const voices = window.speechSynthesis.getVoices();
      // An empty list only means the browser has not loaded its voices yet.
      setHasVoice(
        voices.length === 0 || voices.some((voice) => voice.lang.toLowerCase().replace("_", "-").startsWith(lang))
      );
    }
    check();
    window.speechSynthesis.addEventListener?.("voiceschanged", check);
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", check);
  }, [lang]);
  return hasVoice;
}

function bannerStyle(result) {
  if (result.certainty === "low") {
    return { tone: "border-slate-300 bg-slate-100 text-slate-900", Icon: HelpCircle, key: "result.unsure" };
  }
  if (result.is_healthy) {
    return { tone: "border-forest-300 bg-forest-50 text-forest-900", Icon: CheckCircle2, key: "result.healthy" };
  }
  const tone =
    result.severity === "high"
      ? "border-red-300 bg-red-50 text-red-900"
      : "border-amber-300 bg-amber-50 text-amber-900";
  return { tone, Icon: AlertTriangle, key: "result.disease" };
}

export default function PredictionCard({ result, onReset, afterBanner = null }) {
  const { t, lang, cropName } = useLanguage();
  const [speaking, setSpeaking] = useState(false);
  const hasVoice = useHasVoice(lang);

  // Stop any speech when the result changes or the card disappears.
  useEffect(() => {
    return () => {
      if (canSpeak) window.speechSynthesis.cancel();
    };
  }, [result, lang]);

  if (!result) {
    return (
      <div className="rounded-lg border border-forest-100 bg-white p-6 shadow-soft">
        <div className="flex items-start gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-forest-100 text-forest-700">
            <Sprout size={22} aria-hidden="true" />
          </div>
          <p className="text-base leading-7 text-slate-600">{t("predict.waiting")}</p>
        </div>
      </div>
    );
  }

  const info = result.info?.[lang] || result.info?.en;
  const unsure = result.certainty === "low";
  const confidence = Number(result.confidence || 0);
  const banner = bannerStyle(result);
  const warnings = (result.warnings || []).map((code) =>
    t(`warning.${code}`, {
      selected: cropName(result.selected_crop),
      suggested: cropName(result.suggested_crop)
    })
  );

  function toggleSpeech() {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const parts = unsure
      ? [t("result.unsure"), t("result.unsureBody")]
      : [info.title, t("result.steps"), ...info.steps, t("result.prevention"), ...info.prevention];
    const utterance = new SpeechSynthesisUtterance(parts.join(". "));
    utterance.lang = localeFor(lang);
    utterance.rate = 0.9;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  return (
    <div className="space-y-4">
      <section className={`rounded-lg border-2 p-5 ${banner.tone}`}>
        <div className="flex items-start gap-3">
          <banner.Icon className="mt-1 shrink-0" size={30} aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-base font-semibold">{t(banner.key)}</p>
            {unsure ? (
              <p className="mt-2 text-base leading-7">{t("result.unsureBody")}</p>
            ) : (
              <h2 className="mt-1 text-2xl font-bold leading-snug sm:text-3xl">{info.title}</h2>
            )}
            {!unsure && !result.is_healthy && (
              <div className="mt-3 flex flex-wrap gap-2">
                {t(`type.${result.type}`) !== `type.${result.type}` && (
                  <span className="rounded-md bg-white/70 px-3 py-1 text-sm font-semibold">{t(`type.${result.type}`)}</span>
                )}
                <span className="rounded-md bg-white/70 px-3 py-1 text-sm font-bold">{t(`severity.${result.severity}`)}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {warnings.length > 0 && (
        <ul className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-4 text-base text-amber-900">
          {warnings.map((warning) => (
            <li key={warning} className="flex gap-2">
              <AlertTriangle className="mt-1 shrink-0" size={18} aria-hidden="true" />
              <span>{warning}</span>
            </li>
          ))}
        </ul>
      )}

      {afterBanner}

      <section className="rounded-lg border border-forest-100 bg-white p-5 shadow-soft">
        <p className="text-sm font-medium text-slate-600">{t("result.confidence")}</p>
        <div className="mt-1 flex items-baseline justify-between gap-3">
          <p className="text-xl font-bold text-forest-900">{t(`certainty.${result.certainty}`)}</p>
          {/* A percentage next to "Not sure" reads as a contradiction, so it is shown only when the app is sure. */}
          {!unsure && <p className="text-lg font-semibold text-slate-700">{confidence.toFixed(0)}%</p>}
        </div>
        <div className="mt-2 h-3 rounded-full bg-forest-100">
          <div
            className={`h-3 rounded-full ${unsure ? "bg-slate-400" : "bg-forest-600"}`}
            style={{ width: `${Math.min(confidence, unsure ? 35 : 100)}%` }}
          />
        </div>
        {unsure && (
          <p className="mt-3 text-base text-slate-700">
            {t("result.bestGuess")}: <span className="font-semibold">{info.title}</span>
          </p>
        )}
        {result.certainty === "medium" && <p className="mt-3 text-base text-slate-700">{t("result.mediumNote")}</p>}
        {!unsure && ["agree", "conflict", "online"].includes(result.combined) && (
          <p
            className={`mt-3 flex items-start gap-2 rounded-md p-3 text-sm leading-6 ${
              result.combined === "agree" ? "bg-forest-50 text-forest-900" : "bg-amber-50 text-amber-900"
            }`}
          >
            {result.combined === "agree" ? (
              <CheckCircle2 className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
            ) : (
              <AlertTriangle className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
            )}
            <span>{t(`source.${result.combined}`)}</span>
          </p>
        )}
      </section>

      {!unsure && !result.is_healthy && ["yes", "no"].includes(result.curable) && (
        <section
          className={`rounded-lg border-2 p-5 ${
            result.curable === "yes" ? "border-forest-200 bg-forest-50" : "border-red-200 bg-red-50"
          }`}
        >
          <h3 className="text-lg font-bold text-forest-950">{t("result.cureTitle")}</h3>
          <p className="mt-2 text-base leading-7 text-slate-800">{t(`cure.${result.curable}`)}</p>
        </section>
      )}

      {!unsure && (
        <>
          <InfoPanel icon={<Eye size={22} aria-hidden="true" />} title={t("result.symptoms")}>
            <p className="text-base leading-7 text-slate-700">{info.symptoms}</p>
          </InfoPanel>

          <InfoPanel icon={<ListChecks size={22} aria-hidden="true" />} title={t("result.steps")}>
            <ol className="space-y-3">
              {info.steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-base leading-7 text-slate-800">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest-700 text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </InfoPanel>

          <InfoPanel icon={<ShieldCheck size={22} aria-hidden="true" />} title={t("result.prevention")}>
            <ul className="list-disc space-y-2 pl-5 text-base leading-7 text-slate-700">
              {info.prevention.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </InfoPanel>
        </>
      )}

      {!unsure && !result.is_healthy && result.related?.length > 0 && (
        <section className="rounded-lg border border-forest-100 bg-white p-5 shadow-soft">
          <h3 className="text-lg font-bold text-forest-900">{t("result.related")}</h3>
          <ul className="mt-3 space-y-3">
            {result.related.map((item) => (
              <li key={item.raw_class} className="text-base leading-7 text-slate-700">
                <span className="font-semibold text-slate-900">{item.title?.[lang] || item.title?.en}</span>
                <br />
                {item.symptoms?.[lang] || item.symptoms?.en}
              </li>
            ))}
          </ul>
        </section>
      )}

      {result.alternatives?.length > 0 && (
        <section className="rounded-lg border border-forest-100 bg-white p-5 shadow-soft">
          <h3 className="text-base font-semibold text-forest-900">{t("result.others")}</h3>
          <ul className="mt-2 space-y-1 text-base text-slate-700">
            {result.alternatives.map((item) => (
              <li key={item.raw_class} className="flex justify-between gap-3">
                <span>{item.title?.[lang] || item.title?.en}</span>
                <span className="font-semibold">{Number(item.confidence).toFixed(0)}%</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {canSpeak && hasVoice && (
          <button
            type="button"
            onClick={toggleSpeech}
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border-2 border-forest-600 bg-white px-4 py-3 text-lg font-bold text-forest-800 hover:bg-forest-50"
          >
            {speaking ? <Square size={20} aria-hidden="true" /> : <Volume2 size={22} aria-hidden="true" />}
            {speaking ? t("result.stop") : t("result.listen")}
          </button>
        )}
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-forest-700 px-4 py-3 text-lg font-bold text-white hover:bg-forest-800"
        >
          <RotateCcw size={20} aria-hidden="true" />
          {t("result.again")}
        </button>
      </div>

      {!result.is_healthy && !unsure && (
        <p className="rounded-lg bg-slate-100 p-4 text-sm leading-6 text-slate-700">{t("result.safety")}</p>
      )}
    </div>
  );
}

function InfoPanel({ icon, title, children }) {
  return (
    <article className="rounded-lg border border-forest-100 bg-white p-5 shadow-soft">
      <div className="mb-3 flex items-center gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-forest-100 text-forest-700">{icon}</div>
        <h3 className="text-lg font-bold text-forest-900">{title}</h3>
      </div>
      {children}
    </article>
  );
}
