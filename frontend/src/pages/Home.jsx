import { ArrowRight, Camera, Leaf, ListChecks, Smartphone, Sprout, WifiOff } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CROPS, useLanguage } from "../i18n.jsx";
import { checkApiHealth, qrCodeUrl } from "../services/api.js";

const steps = [
  { icon: Sprout, key: "home.step1" },
  { icon: Camera, key: "home.step2" },
  { icon: ListChecks, key: "home.step3" }
];

export default function Home() {
  const { t, lang } = useLanguage();
  const [phoneUrl, setPhoneUrl] = useState("");
  const [online, setOnline] = useState(false);

  useEffect(() => {
    // The "open on your phone" card only makes sense on the computer that runs the app.
    const onThisComputer = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
    checkApiHealth()
      .then((health) => {
        setOnline(Boolean(health.online?.enabled));
        setPhoneUrl(onThisComputer ? health.phone_url || "" : "");
      })
      .catch(() => setPhoneUrl(""));
  }, []);

  return (
    <>
      <section className="bg-gradient-to-br from-forest-100 via-[#f7fbf5] to-white">
        <div className="page-shell py-10 sm:py-16">
          <span className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-forest-800 shadow-sm">
            <Leaf size={16} aria-hidden="true" />
            {t("home.badge")}
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-forest-950 sm:text-5xl">{t("home.title")}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">{t("home.subtitle")}</p>
          <Link
            to="/predict"
            className="mt-7 inline-flex min-h-[64px] items-center gap-3 rounded-lg bg-forest-700 px-7 py-4 text-xl font-bold text-white shadow-soft hover:bg-forest-800"
          >
            <Camera size={26} aria-hidden="true" />
            {t("home.cta")}
            <ArrowRight size={22} aria-hidden="true" />
          </Link>
          <Link
            to="/guide"
            className="mt-3 inline-flex min-h-[56px] items-center gap-3 rounded-lg border-2 border-forest-600 bg-white px-6 py-3 text-lg font-bold text-forest-800 hover:bg-forest-50 sm:ml-3"
          >
            <Sprout size={22} aria-hidden="true" />
            {t("guide.title")}
          </Link>
          <p className="mt-5 flex items-center gap-2 text-base text-slate-600">
            <WifiOff size={18} aria-hidden="true" />
            {t(online ? "home.offlineOnline" : "home.offline")}
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="page-shell py-10">
          <h2 className="text-2xl font-bold text-forest-950">{t("home.howTitle")}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.key} className="flex items-center gap-4 rounded-lg border border-forest-100 bg-white p-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest-700 text-xl font-bold text-white">
                  {index + 1}
                </span>
                <p className="flex-1 text-lg font-semibold text-slate-800">{t(step.key)}</p>
                <step.icon className="shrink-0 text-forest-600" size={26} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="page-shell py-10">
          <h2 className="text-2xl font-bold text-forest-950">{t("home.cropsTitle")}</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {CROPS.map((crop) => (
              <span
                key={crop.id}
                className="inline-flex items-center gap-2 rounded-full border border-forest-100 bg-white px-4 py-2 text-base font-semibold text-slate-800"
              >
                <span aria-hidden="true">{crop.emoji}</span>
                {crop[lang]}
              </span>
            ))}
          </div>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{t("home.cropsNote")}</p>
        </div>
      </section>

      {phoneUrl && (
        <section className="section-band">
          <div className="page-shell grid items-center gap-6 py-10 sm:grid-cols-[auto_1fr]">
            <img src={qrCodeUrl} alt="QR code" className="h-44 w-44 rounded-lg border border-forest-100 bg-white p-2" />
            <div>
              <h2 className="flex items-center gap-2 text-2xl font-bold text-forest-950">
                <Smartphone size={26} aria-hidden="true" />
                {t("home.phoneTitle")}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-700">{t("home.phoneBody")}</p>
              <p className="mt-3 inline-block select-all rounded-md bg-forest-900 px-4 py-2 font-mono text-lg font-bold text-white">
                {phoneUrl}
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
