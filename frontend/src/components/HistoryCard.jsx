import { CalendarDays, Gauge } from "lucide-react";
import { localeFor, useLanguage } from "../i18n.jsx";

export default function HistoryCard({ item }) {
  const { t, lang } = useLanguage();
  const info = item.info?.[lang] || item.info?.en;
  const title = info?.title || item.disease;
  const unsure = item.certainty === "low";

  const date = new Intl.DateTimeFormat(localeFor(lang), {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(item.createdAt));

  return (
    <article className="grid gap-4 rounded-lg border border-forest-100 bg-white p-4 shadow-soft sm:grid-cols-[120px_1fr]">
      {item.imageUrl ? (
        <img src={item.imageUrl} alt="" className="h-32 w-full rounded-md object-cover sm:h-full sm:max-h-40" />
      ) : (
        <div className="h-32 rounded-md bg-forest-50" />
      )}
      <div className="min-w-0">
        <h3 className="text-lg font-bold text-forest-950">{unsure ? t("result.unsure") : title}</h3>
        {unsure && (
          <p className="mt-1 text-base text-slate-600">
            {t("result.bestGuess")}: {title}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2 rounded-md bg-forest-50 px-3 py-2 font-medium text-forest-800">
            <Gauge size={16} aria-hidden="true" />
            {item.certainty ? `${t(`certainty.${item.certainty}`)} · ` : ""}
            {Number(item.confidence).toFixed(0)}%
          </span>
          <span className="inline-flex items-center gap-2 rounded-md bg-slate-100 px-3 py-2">
            <CalendarDays size={16} aria-hidden="true" />
            {date}
          </span>
        </div>
        {!unsure && (info?.steps?.length > 0 || item.treatment) && (
          <details className="mt-3">
            <summary className="cursor-pointer text-base font-semibold text-forest-800">{t("history.details")}</summary>
            {info?.steps?.length > 0 ? (
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-base leading-7 text-slate-700">
                {info.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 text-base leading-7 text-slate-700">{item.treatment}</p>
            )}
          </details>
        )}
      </div>
    </article>
  );
}
