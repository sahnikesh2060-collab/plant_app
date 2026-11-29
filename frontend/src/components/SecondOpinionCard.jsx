import { Loader2, WifiOff } from "lucide-react";
import { useLanguage } from "../i18n.jsx";

const KNOWN_ERRORS = ["online_no_internet", "online_bad_key", "online_quota"];

/**
 * Small status line for the online double-check. The combined answer itself is shown by
 * PredictionCard; this only says "still checking" or "could not check online".
 * state: null | { status: "loading" } | { status: "error", code } | { status: "done" }
 */
export default function SecondOpinionCard({ state }) {
  const { t } = useLanguage();
  if (!state || state.status === "done") return null;

  if (state.status === "loading") {
    return (
      <section className="flex items-center gap-3 rounded-lg border border-sky-200 bg-sky-50 p-4 text-base text-sky-900">
        <Loader2 className="shrink-0 animate-spin" size={22} aria-hidden="true" />
        <span>{t("online.asking")}</span>
      </section>
    );
  }

  const key = KNOWN_ERRORS.includes(state.code) ? `online.error.${state.code}` : "online.error.generic";
  return (
    <section className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-base text-slate-700">
      <WifiOff className="mt-1 shrink-0" size={20} aria-hidden="true" />
      <span>{t(key)}</span>
    </section>
  );
}
