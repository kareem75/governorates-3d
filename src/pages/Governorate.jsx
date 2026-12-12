/*
  Governorate.jsx — Single governorate page: landmarks, crafts, products, and artisans.
*/
import { Link, useParams } from "react-router-dom";
import { getGovernorate, productsByGovernorate, craftsByGovernorate, experiences } from "../data.js";
import { artisansByGovernorate } from "../data-artisans.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import TiltCard from "../components/TiltCard.jsx";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";
import Counter from "../components/Counter.jsx";

/* New governorate layout: sticky side image, scrolling content beside it */
export default function Governorate() {
  const { id } = useParams();
  const { t, pick, isAr } = useLanguage();
  const gov = getGovernorate(id);
  if (!gov) {
    return (
      <section className="max-w-3xl mx-auto px-4 pt-40 pb-20 text-center">
        <h2 className="mega-title text-3xl mb-4">{t("noResults")}</h2>
        <Link to="/map" className="btn btn-primary">{t("navMap")}</Link>
      </section>
    );
  }
  const products = productsByGovernorate(gov.id);
  const craftsList = craftsByGovernorate(gov.id);
  const exps = experiences.filter((e) => e.governorateId === gov.id);
  const arts = artisansByGovernorate(gov.id);

  return (
    <div className="pt-28">
      <div className="max-w-7xl mx-auto px-4 grid gap-10 lg:grid-cols-[42%_58%] items-start">
        {/* Sticky image */}
        <div className="lg:sticky lg:top-28">
          <TiltCard className="relative rounded-[2rem] overflow-hidden shadow-lift h-[420px] lg:h-[calc(100svh-9rem)]">
            <img src={gov.image} alt={pick(gov, "name")} className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute inset-0" style={{ background: `linear-gradient(to top, ${gov.theme.dark} 6%, transparent 55%)` }} aria-hidden="true" />
            <span className="absolute bottom-0 inset-x-0 p-7 block">
              <span className="inline-block text-[11px] font-extrabold text-white rounded-full px-3 py-1 mb-2" style={{ background: gov.theme.primary }}>{t("governorateWord")}</span>
              <span className="mega-title text-[clamp(2.4rem,5vw,4rem)] text-white block drop-shadow-2xl">{pick(gov, "name")}</span>
              <span className="text-white/85 font-bold" dir="ltr">{isAr ? gov.nameEn : gov.name}</span>
              <span className="flex gap-2 mt-4">
                <Link to="/map" className="btn btn-outline !py-2 !px-4 !text-xs">{t("navMap")}</Link>
                <Link to="/shop" className="btn btn-primary !py-2 !px-4 !text-xs">{t("navShop")}</Link>
              </span>
            </span>
          </TiltCard>
        </div>

        {/* Scrolling content */}
        <div className="pb-10">
          <Reveal>
            <p className="text-xl font-bold leading-relaxed">{pick(gov, "brief")}</p>
            <p className="text-mist-soft leading-loose mt-3">{pick(gov, "description")}</p>
            <div className="flex flex-wrap gap-6 mt-7">
              {[
                { n: gov.landmarks.length, label: t("landmarksTitle") },
                { n: craftsList.length, label: t("craftsTitle") },
                { n: products.length, label: t("topProductsTitle") },
                { n: arts.length, label: t("navArtisans") },
              ].map((s) => (
                <div key={s.label}>
                  <div className="mega-title text-3xl" style={{ color: gov.theme.light }}><Counter value={s.n} /></div>
                  <div className="text-[11px] font-bold text-mist-soft mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="neon-line my-8" />
            <h3 className="mega-title text-3xl mb-3" style={{ color: gov.theme.light }}>{isAr ? "حكايتها عبر الزمن" : "Its story through time"}</h3>
            <p className="text-mist-soft leading-loose">{pick(gov, "history")}</p>
          </Reveal>

          <Reveal className="mt-12">
            <WordReveal as="h3" text={t("landmarksTitle")} className="mega-title text-3xl mb-6" />
            <div className="grid gap-4 sm:grid-cols-2">
              {gov.landmarks.map((lm, i) => (
                <Reveal key={lm.id} delay={i * 60}>
                  <TiltCard className="glass rounded-[1.5rem] overflow-hidden shadow-card h-full">
                    <Link to={`/governorate/${gov.id}/landmark/${lm.id}`} className="block">
                      <span className="relative block aspect-[16/9] overflow-hidden">
                        <img src={lm.image} alt={pick(lm, "name")} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition duration-700" />
                        <span className="absolute top-3 start-3 mega-title text-2xl text-white/90 drop-shadow" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                      </span>
                      <span className="block p-4">
                        <span className="font-display text-lg font-bold block">{pick(lm, "name")}</span>
                        <span className="text-sm text-mist-soft leading-relaxed line-clamp-2 block mt-1">{pick(lm, "desc")}</span>
                      </span>
                    </Link>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {craftsList.length > 0 && (
            <Reveal className="mt-12">
              <WordReveal as="h3" text={t("craftsTitle")} className="mega-title text-3xl mb-6" />
              <div className="space-y-3">
                {craftsList.map((c) => (
                  <div key={c.id} className="glass rounded-[1.4rem] p-3 flex items-center gap-4 hover:border-gold/50 transition">
                    <img src={c.image} alt="" loading="lazy" className="w-24 h-20 rounded-2xl object-cover shrink-0" />
                    <div>
                      <h4 className="font-bold" style={{ color: gov.theme.light }}>{pick(c, "name")}</h4>
                      <p className="text-sm text-mist-soft leading-relaxed line-clamp-2">{pick(c, "desc")}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {exps.length > 0 && (
            <Reveal className="mt-12">
              <WordReveal as="h3" text={t("topExperiences")} className="mega-title text-3xl mb-6" />
              <div className="flex flex-wrap gap-2.5">
                {exps.map((e) => (
                  <span key={e.id} className="glass rounded-full px-4 py-2 text-sm font-bold">
                    {pick(e, "name")} <span className="text-gold" dir="ltr">★ {e.rating.toFixed(1)}</span>
                    <span className="text-mist-soft text-xs"> · {pick(e, "meta")}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          )}

          {arts.length > 0 && (
            <Reveal className="mt-12">
              <WordReveal as="h3" text={t("navArtisans")} className="mega-title text-3xl mb-6" />
              <div className="grid gap-4 sm:grid-cols-2">
                {arts.map((a) => (
                  <Link key={a.id} to={`/artisan/${a.id}`} className="glass rounded-[1.4rem] p-4 flex items-center gap-4 hover:border-gold/50 transition">
                    <img src={a.image} alt="" loading="lazy" className="w-16 h-16 rounded-full object-cover shrink-0 border-2" style={{ borderColor: gov.theme.primary }} />
                    <span>
                      <span className="font-bold block">{pick(a, "name")}</span>
                      <span className="text-xs text-mist-soft">{pick(a, "craft")} · {t("artisanYears", a.years)}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          )}

          {products.length > 0 && (
            <Reveal className="mt-12">
              <WordReveal as="h3" text={t("topProductsTitle")} className="mega-title text-3xl mb-6" />
              <div className="grid gap-5 sm:grid-cols-2">
                {products.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </div>
  );
}
