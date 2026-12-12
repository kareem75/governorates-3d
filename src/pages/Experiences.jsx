/*
  Experiences.jsx — Tourist experiences page.
*/
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { governorates, experiences, getGovernorate } from "../data.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import TiltCard from "../components/TiltCard.jsx";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";

export default function Experiences() {
  const { t, pick } = useLanguage();
  const [govFilter, setGovFilter] = useState("all");
  const [sort, setSort] = useState("rating");
  const filtered = useMemo(() => {
    let list = experiences.filter((e) => govFilter === "all" || e.governorateId === govFilter);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [govFilter, sort]);
  const chip = (active) => `rounded-full px-3.5 py-1.5 text-xs font-extrabold transition cursor-pointer border ${active ? "text-[#FFFFFF] border-transparent" : "glass text-mist-soft hover:text-mist"}`;
  const chipStyle = (active) => (active ? { background: "linear-gradient(92deg,#E8A317,#E85D8A)" } : undefined);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-10">
        <span className="eyebrow">{t("navExperiences")}</span>
        <WordReveal text={t("experiencesPageTitle")} className="mega-title text-4xl md:text-6xl" />
        <p className="text-mist-soft mt-3">{t("experiencesPageSub")}</p>
      </div>
      <div className="glass-strong rounded-[1.8rem] p-4 shadow-card flex flex-wrap items-center gap-3 mb-8">
        <div className="flex flex-wrap gap-1.5 flex-1">
          <button type="button" className={chip(govFilter === "all")} style={chipStyle(govFilter === "all")} onClick={() => setGovFilter("all")}>{t("allGovernorates")}</button>
          {governorates.map((g) => (
            <button key={g.id} type="button" className={chip(govFilter === g.id)} style={chipStyle(govFilter === g.id)} onClick={() => setGovFilter(g.id)}>{pick(g, "name")}</button>
          ))}
        </div>
        <select className="field-input !w-auto cursor-pointer" value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t("filterSort")}>
          <option value="rating">{t("sortRating")}</option>
          <option value="featured">{t("sortFeatured")}</option>
        </select>
      </div>
      <p className="text-mist-soft text-sm font-bold mb-6">{t("resultsCount", filtered.length)}</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((exp, i) => {
          const gov = getGovernorate(exp.governorateId);
          return (
            <Reveal key={exp.id} delay={(i % 6) * 60}>
              <TiltCard className="relative rounded-[1.6rem] overflow-hidden shadow-card h-[340px]">
                <img src={gov?.image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <span className="absolute inset-0" style={{ background: `linear-gradient(to top, #FFFFFF 8%, ${gov?.theme.dark}77 55%, transparent)` }} aria-hidden="true" />
                <span className="absolute top-4 start-4 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ background: gov?.theme.primary }}>{pick(gov, "name")}</span>
                <span className="absolute top-4 end-4 glass text-gold text-sm font-extrabold px-2.5 py-1 rounded-full" dir="ltr">★ {exp.rating.toFixed(1)}</span>
                <span className="absolute bottom-0 inset-x-0 p-5 block">
                  <span className="mega-title text-2xl text-white block leading-snug">{pick(exp, "name")}</span>
                  <span className="text-white/75 text-sm block mt-1">{pick(exp, "meta")}</span>
                  <Link to={`/governorate/${exp.governorateId}`} className="inline-flex mt-3 text-sm font-extrabold text-white rounded-full px-4 py-1.5" style={{ background: gov?.theme.primary }}>{t("exploreGovernorate")}</Link>
                </span>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
