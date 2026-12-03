import { Link } from "react-router-dom";
import { getGovernorate } from "../data.js";
import { stories } from "../data-stories.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import TiltCard from "../components/TiltCard.jsx";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";

/* حكايات بترتيب مجلة: أول حكاية كبيرة والباقي شبكة */
export default function Stories() {
  const { t, pick } = useLanguage();
  const [first, ...rest] = stories;
  const firstGov = getGovernorate(first.governorateId);
  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-12">
        <span className="eyebrow">{t("navStories")}</span>
        <WordReveal text={t("storiesPageTitle")} className="mega-title text-4xl md:text-6xl" />
        <p className="text-mist-soft mt-3">{t("storiesPageSub")}</p>
      </div>
      <Reveal>
        <TiltCard className="relative rounded-[2rem] overflow-hidden shadow-lift h-[420px] mb-8">
          <Link to={`/stories/${first.id}`} className="block h-full">
            <img src={first.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute inset-0" style={{ background: `linear-gradient(to top, #070b18 8%, ${firstGov?.theme.dark}66 55%, transparent)` }} aria-hidden="true" />
            <span className="tilt-inner absolute top-5 start-5 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ background: firstGov?.theme.primary }}>{pick(firstGov, "name")}</span>
            <span className="tilt-inner absolute bottom-0 inset-x-0 p-7 block max-w-3xl">
              <span className="mega-title text-3xl md:text-5xl text-white block leading-tight">{pick(first, "title")}</span>
              <span className="text-white/80 leading-relaxed block mt-2">{pick(first, "intro")}</span>
              <span className="inline-flex mt-4 btn btn-primary !py-2">{t("readStory")}</span>
            </span>
          </Link>
        </TiltCard>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 perspective-1200">
        {rest.map((s, i) => {
          const gov = getGovernorate(s.governorateId);
          return (
            <Reveal key={s.id} delay={(i % 6) * 60}>
              <TiltCard className="glass rounded-[1.6rem] overflow-hidden shadow-card h-full flex flex-col">
                <Link to={`/stories/${s.id}`} className="relative block aspect-[16/9] overflow-hidden">
                  <img src={s.image} alt="" loading="lazy" className="w-full h-full object-cover hover:scale-110 transition duration-700" />
                  <span className="tilt-inner-sm absolute top-3 start-3 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ background: gov?.theme.primary }}>{pick(gov, "name")}</span>
                </Link>
                <div className="tilt-inner-sm p-5 flex flex-col flex-1">
                  <Link to={`/stories/${s.id}`} className="font-display text-xl font-bold hover:text-gold-light transition leading-snug">{pick(s, "title")}</Link>
                  <p className="text-sm text-mist-soft leading-relaxed flex-1 mt-1">{pick(s, "intro")}</p>
                  <Link to={`/stories/${s.id}`} className="btn btn-primary btn-block mt-4">{t("readStory")}</Link>
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
