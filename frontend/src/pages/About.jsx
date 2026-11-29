import { AlertTriangle, BrainCircuit, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "../i18n.jsx";
import { checkApiHealth } from "../services/api.js";

export default function About() {
  const { t } = useLanguage();
  const [health, setHealth] = useState(null);

  useEffect(() => {
    checkApiHealth()
      .then(setHealth)
      .catch(() => setHealth({ model_loaded: false }));
  }, []);

  const limits = ["about.limit1", "about.limit2", "about.limit3", "about.limit4"];
  const accuracy = health?.validation_accuracy ? (health.validation_accuracy * 100).toFixed(1) : null;

  return (
    <section className="page-shell py-6 sm:py-10">
      <h1 className="text-3xl font-bold text-forest-950 sm:text-4xl">{t("about.title")}</h1>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-700">{t("about.intro")}</p>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <article className="rounded-lg border-2 border-amber-200 bg-amber-50 p-6">
          <h2 className="flex items-center gap-2 text-xl font-bold text-amber-900">
            <AlertTriangle size={22} aria-hidden="true" />
            {t("about.limitsTitle")}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-amber-950">
            {limits.map((key) => (
              <li key={key}>{t(key)}</li>
            ))}
          </ul>
        </article>

        <div className="grid gap-5">
          <article className="rounded-lg border border-forest-100 bg-white p-6 shadow-soft">
            <h2 className="flex items-center gap-2 text-xl font-bold text-forest-950">
              <BrainCircuit size={22} aria-hidden="true" />
              {t("about.modelTitle")}
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-700">{t("about.modelBody")}</p>
            {accuracy && <p className="mt-2 text-base leading-7 text-slate-700">{t("about.accuracy", { accuracy })}</p>}
            {health && (
              <p className="mt-3 text-base font-semibold">
                {t("about.status")}:{" "}
                <span className={health.model_loaded ? "text-forest-700" : "text-red-700"}>
                  {health.model_loaded ? t("about.statusOk") : t("about.statusBad")}
                </span>
              </p>
            )}
          </article>

          <article className="rounded-lg border border-forest-100 bg-white p-6 shadow-soft">
            <h2 className="flex items-center gap-2 text-xl font-bold text-forest-950">
              <Lock size={22} aria-hidden="true" />
              {t("about.privacyTitle")}
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-700">{t(health?.online?.enabled ? "about.privacyOnline" : "about.privacy")}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
