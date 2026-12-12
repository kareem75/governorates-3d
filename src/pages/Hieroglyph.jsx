/*
  Hieroglyph.jsx — "Your name in hieroglyphs" page (tool lives in components/HieroglyphTool.jsx).
*/
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getGovernorate } from "../data.js";
import HieroglyphTool from "../components/HieroglyphTool.jsx";

export default function Hieroglyph() {
  const { t, pick } = useLanguage();
  const giza = getGovernorate("giza");

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <span className="eyebrow">{t("hieroEyebrow")}</span>
        <h2 className="font-display text-4xl font-bold mb-3">{t("hieroTitle")}</h2>
        <p className="text-ink-soft max-w-2xl mx-auto leading-relaxed">{t("hieroSub")}</p>
      </div>

      <div className="max-w-2xl mx-auto bg-cream rounded-3xl shadow-card p-6 sm:p-8">
        <HieroglyphTool />
      </div>

      <div className="ornament-divider mt-10" aria-hidden="true">
        <span className="font-hiero text-xl">{"\u{13080}"}</span>
      </div>

      <div className="text-center">
        <Link to="/governorate/giza" className="btn btn-outline">
          {t("visitGov", pick(giza, "name"))}
        </Link>
      </div>
    </section>
  );
}
