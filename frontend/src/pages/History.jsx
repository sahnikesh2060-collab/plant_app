import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import HistoryCard from "../components/HistoryCard.jsx";
import { useLanguage } from "../i18n.jsx";
import { clearHistory, getHistory } from "../services/history.js";

export default function History() {
  const { t } = useLanguage();
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getHistory());
  }, []);

  function handleClear() {
    if (!window.confirm(t("history.confirmClear"))) return;
    clearHistory();
    setItems([]);
  }

  return (
    <section className="page-shell py-6 sm:py-10">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-forest-950 sm:text-4xl">{t("history.title")}</h1>
          <p className="mt-2 text-base text-slate-600">{t("history.subtitle")}</p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-red-200 bg-white px-4 py-3 text-base font-semibold text-red-700 hover:bg-red-50"
          >
            <Trash2 size={18} aria-hidden="true" />
            {t("history.clear")}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-forest-100 bg-white p-8 text-center shadow-soft">
          <p className="text-xl font-semibold text-forest-950">{t("history.empty")}</p>
          <p className="mt-2 text-base text-slate-600">{t("history.emptyBody")}</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {items.map((item) => (
            <HistoryCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
