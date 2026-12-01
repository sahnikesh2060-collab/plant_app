import { Languages, Leaf, Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { LANGUAGES, useLanguage } from "../i18n.jsx";

const links = [
  { to: "/", key: "nav.home" },
  { to: "/predict", key: "nav.check" },
  { to: "/guide", key: "nav.guide" },
  { to: "/history", key: "nav.history" },
  { to: "/about", key: "nav.about" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { t, lang, setLang } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-forest-100 bg-white/95 backdrop-blur">
      <nav className="page-shell flex h-16 items-center justify-between gap-2">
        <NavLink to="/" className="flex items-center gap-2 text-lg font-bold text-forest-800">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-forest-700 text-white">
            <Leaf size={20} aria-hidden="true" />
          </span>
          <span>PlantDx</span>
        </NavLink>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-base font-medium transition ${
                  isActive ? "bg-forest-100 text-forest-800" : "text-slate-600 hover:bg-forest-50 hover:text-forest-800"
                }`
              }
            >
              {t(link.key)}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="inline-flex h-10 items-center gap-1 rounded-md border border-forest-200 bg-white pl-3 pr-1 text-base font-semibold text-forest-800 hover:bg-forest-50">
            <Languages size={18} aria-hidden="true" />
            <select
              value={lang}
              onChange={(event) => setLang(event.target.value)}
              aria-label="Language / भाषा"
              className="h-9 cursor-pointer rounded bg-transparent px-1 text-base font-semibold text-forest-800 outline-none"
            >
              {LANGUAGES.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.label}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md border border-forest-100 text-forest-800 md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Menu"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-forest-100 bg-white md:hidden">
          <div className="page-shell grid gap-1 py-3">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-base font-medium ${
                    isActive ? "bg-forest-100 text-forest-800" : "text-slate-700"
                  }`
                }
              >
                {t(link.key)}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
