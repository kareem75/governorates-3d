import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { governorates, getGovernorate } from "../data.js";
import { artisans } from "../data-artisans.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import TiltCard from "../components/TiltCard.jsx";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";

/* حرفيون بترتيب جديد: كروت بورتريه طويلة */
export default function Artisans() {
  const { t, pick } = useLanguage();
  const [govFilter, setGovFilter] = useState("all");
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return artisans.filter((a) => {
      if (govFilter !== "all" && a.governorateId !== govFilter) return false;
      return !q || `${a.name} ${a.nameEn} ${a.craft} ${a.craftEn}`.toLowerCase().includes(q);
    });
  }, [govFilter, search]);
  const chip = (active) => `rounded-full px-3.5 py-1.5 text-xs font-extrabold transition cursor-pointer border ${active ? "text-[#241503] border-transparent" : "glass text-mist-soft hover:text-mist"}`;
  const chipStyle = (active) => (active ? { background: "linear-gradient(92deg,#f5c451,#ff8a3d)" } : undefined);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-10">
        <span className="eyebrow">{t("navArtisans")}</span>
        <WordReveal text={t("artisansPageTitle")} className="mega-title text-4xl md:text-6xl" />
        <p className="text-mist-soft mt-3">{t("artisansPageSub")}</p>
      </div>
      <div className="glass-strong rounded-[1.8rem] p-4 shadow-card flex flex-wrap items-center gap-3 mb-8">
        <input className="field-input !w-auto flex-[2] min-w-[200px]" type="search" placeholder={t("searchPlaceholder")} value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="flex flex-wrap gap-1.5">
          <button type="button" className={chip(govFilter === "all")} style={chipStyle(govFilter === "all")} onClick={() => setGovFilter("all")}>{t("allGovernorates")}</button>
          {governorates.map((g) => (
            <button key={g.id} type="button" className={chip(govFilter === g.id)} style={chipStyle(govFilter === g.id)} onClick={() => setGovFilter(g.id)}>{pick(g, "name")}</button>
          ))}
        </div>
      </div>
      <p className="text-mist-soft text-sm font-bold mb-6">{t("resultsCount", filtered.length)}</p>
      {filtered.length === 0 ? (
        <div className="glass rounded-[1.8rem] text-center py-16 px-6">
          <h3 className="mega-title text-2xl mb-2">{t("noResults")}</h3>
          <p className="text-mist-soft">{t("noResultsSub")}</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 perspective-1200">
          {filtered.map((a, i) => {
            const gov = getGovernorate(a.governorateId);
            return (
              <Reveal key={a.id} delay={(i % 6) * 60}>
                <TiltCard className="relative rounded-[1.8rem] overflow-hidden shadow-card h-[460px]">
                  <Link to={`/artisan/${a.id}`} className="block h-full">
                    <img src={a.image} alt={pick(a, "name")} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    <span className="absolute inset-0" style={{ background: `linear-gradient(to top, #070b18 10%, ${gov?.theme.dark}66 55%, transparent)` }} aria-hidden="true" />
                    <span className="tilt-inner absolute top-4 start-4 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ background: gov?.theme.primary }}>{pick(gov, "name")}</span>
                    <span className="tilt-inner absolute top-4 end-4 glass text-gold text-xs font-extrabold px-2.5 py-1 rounded-full" dir="ltr">★ {a.rating}</span>
                    <span className="tilt-inner absolute bottom-0 inset-x-0 p-5 block">
                      <span className="text-xs font-extrabold block" style={{ color: gov?.theme.light }}>{pick(a, "craft")} · {t("artisanYears", a.years)}</span>
                      <span className="mega-title text-2xl text-white block mt-1">{pick(a, "name")}</span>
                      <span className="text-white/75 text-sm leading-relaxed line-clamp-2 block mt-1">{pick(a, "story")}</span>
                      <span className="inline-flex mt-3 btn btn-primary !py-2 !px-5 !text-xs">{t("artisanStory")}</span>
                    </span>
                  </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
