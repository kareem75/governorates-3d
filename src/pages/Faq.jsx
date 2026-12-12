/*
  Faq.jsx — Frequently asked questions page.
*/
import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Faq() {
  const { t } = useLanguage();
  const faqs = t("faqs");
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-10">
        <span className="eyebrow">{t("faqEyebrow")}</span>
        <h2 className="font-display text-4xl font-bold mb-2">{t("faqTitle")}</h2>
        <p className="text-mist-soft">{t("faqSub")}</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((item, i) => (
          <div key={item.q} className={`glass rounded-[1.6rem] shadow-card overflow-hidden transition ${openIdx === i ? "ring-2 ring-gold/50" : ""}`}>
            <button
              className="w-full flex items-center justify-between gap-4 px-6 py-4 font-bold text-start cursor-pointer hover:bg-white/5 transition"
              onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
              aria-expanded={openIdx === i}
            >
              <span>{item.q}</span>
              <span className="text-gold text-2xl leading-none shrink-0">{openIdx === i ? "−" : "+"}</span>
            </button>
            {openIdx === i && <p className="px-6 pb-5 text-mist-soft leading-relaxed">{item.a}</p>}
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <p className="text-mist-soft mb-3">{t("faqNotFound")}</p>
        <Link to="/contact" className="btn btn-primary">{t("contactUsBtn")}</Link>
      </div>
    </section>
  );
}
