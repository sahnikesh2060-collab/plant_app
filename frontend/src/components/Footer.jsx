import { Leaf } from "lucide-react";
import { useLanguage } from "../i18n.jsx";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-forest-100 bg-forest-900 text-forest-50">
      <div className="page-shell flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Leaf size={18} aria-hidden="true" />
          <span className="font-semibold">PlantDx</span>
        </div>
        <p className="max-w-2xl text-sm text-forest-100">{t("footer.text")}</p>
      </div>
    </footer>
  );
}
