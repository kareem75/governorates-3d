/*
  Crafts.jsx — Traditional crafts page.
*/
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { governorates, crafts, getGovernorate } from "../data.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import TiltCard from "../components/TiltCard.jsx";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";

export default function Crafts() {
  const { t, pick } = useLanguage();
  const [govFilter, setGovFilter] = useState("all");
  const [search, setSearch] = useState("");
  const allCrafts = useMemo(() => Object.entries(crafts).flatMap(([govId, list]) => list.map((c) => ({ ...c, governorateId: govId }))), []);
  const filtered = allCrafts.filter((c) => {
    if (govFilter !== "all" && c.governorateId !== govFilter) return false;
    const q = search.trim().toLowerCase();
    return !q || `${c.name} ${c.nameEn} ${c.desc} ${c.descEn}`.toLowerCase().includes(q);
  });
  const chip = (active) => `rounded-full px-3.5 py-1.5 text-xs font-extrabold transition cursor-pointer border ${active ? "text-[#FFFFFF] border-transparent" : "glass text-mist-soft hover:text-mist"}`;
  const chipStyle = (active) => (active ? { background: "linear-gradient(92deg,#E8A317,#E85D8A)" } : undefined);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-10">
        <span className="eyebrow">{t("navCrafts")}</span>
        <WordReveal text={t("craftsPageTitle")} className="mega-title text-4xl md:text-6xl" />
        <p className="text-mist-soft mt-3">{t("craftsPageSub")}</p>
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((craft, i) => {
            const gov = getGovernorate(craft.governorateId);
            return (
              <Reveal key={craft.id} delay={(i % 6) * 60}>
                <TiltCard className="glass rounded-[1.6rem] overflow-hidden shadow-card h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={craft.image} alt={pick(craft, "name")} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition duration-700" />
                    <span className="absolute top-3 start-3 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ background: gov?.theme.primary }}>{pick(gov, "name")}</span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-bold">{pick(craft, "name")}</h3>
                    <p className="text-sm text-mist-soft leading-relaxed flex-1 mt-1">{pick(craft, "desc")}</p>
                    <Link to={`/governorate/${craft.governorateId}`} className="btn btn-primary btn-block mt-4">{t("exploreGovernorate")}</Link>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
