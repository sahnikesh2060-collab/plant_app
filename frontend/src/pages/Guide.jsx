import { CalendarDays, Coins, Info, ListChecks, MapPin, Search, ShoppingBasket, Sprout } from "lucide-react";

const REGIONS = ["all", "terai", "hills", "high"];
import { useRef, useState } from "react";
import { GUIDE, MONTHS } from "../guideData.js";
import { useLanguage } from "../i18n.jsx";

/** Crop guide: what to plant in which month, how to grow it, and when prices are usually better. */
export default function Guide() {
  const { t, lang } = useLanguage();
  const [month, setMonth] = useState(() => new Date().getMonth() + 1);
  const [cropId, setCropId] = useState(GUIDE[0].id);
  const [region, setRegion] = useState("all");
  const [query, setQuery] = useState("");
  const detailRef = useRef(null);

  const months = MONTHS[lang] || MONTHS.en;
  // Search by crop name (in any of the three languages) and filter by where the farm is.
  const wanted = query.trim().toLowerCase();
  const plantMonths = (item) => (region === "all" ? item.plant : item.regions[region] || []);
  const visible = GUIDE.filter(
    (item) =>
      plantMonths(item).length > 0 &&
      (!wanted || ["en", "hi", "ne"].some((code) => item[code].name.toLowerCase().includes(wanted)))
  );
  const plantNow = visible.filter((item) => plantMonths(item).includes(month));
  const sellsWell = visible.filter((item) => item.goodPrice.includes(month));
  const crop = visible.find((item) => item.id === cropId) || visible[0] || null;
  const text = crop ? crop[lang] || crop.en : null;

  function openCrop(id) {
    setCropId(id);
    setTimeout(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  return (
    <section className="page-shell py-6 sm:py-10">
      <h1 className="text-3xl font-bold text-forest-950 sm:text-4xl">{t("guide.title")}</h1>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-700">{t("guide.intro")}</p>
      <p className="mt-4 flex max-w-3xl gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-base leading-7 text-amber-950">
        <Info className="mt-1 shrink-0" size={20} aria-hidden="true" />
        <span>{t("guide.note")}</span>
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <label className="flex min-h-[56px] items-center gap-3 rounded-lg border-2 border-forest-200 bg-white px-4 focus-within:border-forest-600">
          <Search className="shrink-0 text-forest-700" size={22} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("guide.search")}
            aria-label={t("guide.search")}
            className="w-full bg-transparent py-3 text-lg text-slate-900 outline-none placeholder:text-slate-400"
          />
        </label>
        <div>
          <p className="text-base font-bold text-forest-900">{t("guide.region")}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {REGIONS.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={region === code}
                onClick={() => setRegion(code)}
                className={`min-h-[44px] rounded-full border-2 px-4 py-2 text-base font-semibold transition ${
                  region === code
                    ? "border-forest-700 bg-forest-100 text-forest-900"
                    : "border-forest-100 bg-white text-slate-700 hover:border-forest-300"
                }`}
              >
                {t(`region.${code}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-bold text-forest-900">{t("guide.month")}</h2>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {months.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={month === index + 1}
            onClick={() => setMonth(index + 1)}
            className={`min-h-[52px] rounded-lg border-2 px-2 py-2 text-base font-semibold leading-tight transition ${
              month === index + 1
                ? "border-forest-700 bg-forest-100 text-forest-900"
                : "border-forest-100 bg-white text-slate-700 hover:border-forest-300"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <CropList icon={<Sprout size={22} aria-hidden="true" />} title={t("guide.plantNow")} crops={plantNow} lang={lang} onOpen={openCrop} empty={t("guide.none")} />
        <CropList icon={<Coins size={22} aria-hidden="true" />} title={t("guide.sellsWell")} crops={sellsWell} lang={lang} onOpen={openCrop} empty={t("guide.none")} />
      </div>

      <h2 ref={detailRef} className="mt-10 scroll-mt-20 text-xl font-bold text-forest-900">
        {t("guide.crop")}
      </h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === crop.id}
            onClick={() => setCropId(item.id)}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 px-4 py-2 text-base font-semibold transition ${
              item.id === crop.id
                ? "border-forest-700 bg-forest-100 text-forest-900"
                : "border-forest-100 bg-white text-slate-700 hover:border-forest-300"
            }`}
          >
            <span aria-hidden="true">{item.emoji}</span>
            {(item[lang] || item.en).name}
          </button>
        ))}
      </div>

      {!crop && (
        <p className="mt-4 rounded-lg border border-forest-100 bg-white p-5 text-lg text-slate-700">{t("guide.noMatch")}</p>
      )}
      {crop && (
      <article className="mt-5 rounded-lg border border-forest-100 bg-white p-5 shadow-soft sm:p-6">
        <h3 className="flex items-center gap-3 text-2xl font-bold text-forest-950">
          <span aria-hidden="true">{crop.emoji}</span>
          {text.name}
        </h3>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-5">
            <Fact icon={<CalendarDays size={20} aria-hidden="true" />} title={t("guide.when")} body={text.when} />
            <Fact icon={<ShoppingBasket size={20} aria-hidden="true" />} title={t("guide.harvest")} body={text.harvest} />
            <Fact icon={<MapPin size={20} aria-hidden="true" />} title={t("guide.climate")} body={text.climate} />
            <Fact icon={<Coins size={20} aria-hidden="true" />} title={t("guide.profit")} body={text.profit} tone="bg-amber-50" />
          </div>
          <div>
            <h4 className="flex items-center gap-2 text-lg font-bold text-forest-900">
              <ListChecks size={20} aria-hidden="true" />
              {t("guide.steps")}
            </h4>
            <ol className="mt-3 space-y-3">
              {text.steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-base leading-7 text-slate-800">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest-700 text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </article>
      )}
    </section>
  );
}

function CropList({ icon, title, crops, lang, onOpen, empty }) {
  return (
    <div className="rounded-lg border border-forest-100 bg-white p-5 shadow-soft">
      <h3 className="flex items-center gap-2 text-lg font-bold text-forest-900">
        <span className="text-forest-700">{icon}</span>
        {title}
      </h3>
      {crops.length === 0 ? (
        <p className="mt-3 text-base text-slate-600">{empty}</p>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          {crops.map((crop) => (
            <button
              key={crop.id}
              type="button"
              onClick={() => onOpen(crop.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-4 py-2 text-base font-semibold text-forest-900 hover:bg-forest-100"
            >
              <span aria-hidden="true">{crop.emoji}</span>
              {(crop[lang] || crop.en).name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Fact({ icon, title, body, tone = "bg-forest-50" }) {
  return (
    <div className={`rounded-lg p-4 ${tone}`}>
      <h4 className="flex items-center gap-2 text-base font-bold text-forest-900">
        {icon}
        {title}
      </h4>
      <p className="mt-2 text-base leading-7 text-slate-800">{body}</p>
    </div>
  );
}
