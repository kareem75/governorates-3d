/*
  Story.jsx — Single story page.
*/
import { Link, useParams } from "react-router-dom";
import { getGovernorate } from "../data.js";
import { getStory } from "../data-stories.js";
import ShareButtons from "../components/ShareButtons.jsx";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Story() {
  const { id } = useParams();
  const { t, pick, isAr } = useLanguage();
  const story = getStory(id);
  if (!story) {
    return (
      <section className="max-w-3xl mx-auto px-4 pt-40 pb-20 text-center">
        <h2 className="mega-title text-3xl mb-4">{t("noResults")}</h2>
        <Link to="/stories" className="btn btn-primary">{t("navStories")}</Link>
      </section>
    );
  }
  const gov = getGovernorate(story.governorateId);
  const body = isAr ? story.body : story.bodyEn;
  return (
    <article>
      <section className="relative min-h-[70svh] flex items-end overflow-hidden">
        <img src={story.image} alt="" className="absolute inset-0 w-full h-full object-cover scale-110" />
        <span className="absolute inset-0" style={{ background: `linear-gradient(to top, #FFFFFF 6%, ${gov?.theme.dark}66 50%, #070b1855)` }} aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 w-full pb-16 pt-44">
          <span className="inline-block text-xs font-extrabold text-white rounded-full px-3.5 py-1.5" style={{ background: gov?.theme.primary }}>{pick(gov, "name")}</span>
          <WordReveal as="h1" text={pick(story, "title")} className="mega-title text-[clamp(2.4rem,6.5vw,5rem)] text-white drop-shadow-2xl mt-4 leading-tight" />
          <p className="text-white/85 text-lg leading-relaxed mt-4 max-w-2xl">{pick(story, "intro")}</p>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-4 py-16">
        <Reveal>
          <div className="space-y-6 text-lg leading-[2] text-mist/90">
            {body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="mt-12 flex flex-wrap gap-4 items-center justify-between">
            <ShareButtons title={pick(story, "title")} />
            <Link to={`/governorate/${story.governorateId}`} className="btn btn-primary">{t("exploreGovernorate")}</Link>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
