/*
  Artisan.jsx — Single artisan page: story and products.
*/
import { Link, useParams } from "react-router-dom";
import { getGovernorate, getProduct } from "../data.js";
import { getArtisan } from "../data-artisans.js";
import ProductCard from "../components/ProductCard.jsx";
import ShareButtons from "../components/ShareButtons.jsx";
import TiltCard from "../components/TiltCard.jsx";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Artisan() {
  const { id } = useParams();
  const { t, pick } = useLanguage();
  const artisan = getArtisan(id);
  if (!artisan) {
    return (
      <section className="max-w-3xl mx-auto px-4 pt-40 pb-20 text-center">
        <h2 className="mega-title text-3xl mb-4">{t("noResults")}</h2>
        <Link to="/artisans" className="btn btn-primary">{t("navArtisans")}</Link>
      </section>
    );
  }
  const gov = getGovernorate(artisan.governorateId);
  const products = artisan.productIds.map((pid) => getProduct(pid)).filter(Boolean);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="grid gap-12 lg:grid-cols-2 items-center">
        <Reveal>
          <TiltCard className="relative rounded-[2rem] overflow-hidden shadow-lift aspect-[4/5] max-h-[560px] w-full">
            <img src={artisan.image} alt={pick(artisan, "name")} className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute inset-0" style={{ background: `linear-gradient(to top, ${gov?.theme.dark} 4%, transparent 55%)` }} aria-hidden="true" />
            <span className="absolute bottom-5 start-5 text-white text-sm font-bold px-4 py-1.5 rounded-full" style={{ background: gov?.theme.primary }}>{pick(gov, "name")}</span>
          </TiltCard>
        </Reveal>
        <Reveal delay={120}>
          <span className="eyebrow">{pick(artisan, "craft")}</span>
          <WordReveal as="h1" text={pick(artisan, "name")} className="mega-title text-4xl md:text-6xl leading-tight" />
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <span className="text-gold" dir="ltr">{"★".repeat(Math.round(artisan.rating))} <span className="text-mist-soft font-semibold">{artisan.rating}</span></span>
            <span className="glass rounded-full px-3.5 py-1.5 text-sm font-bold">{t("artisanYears", artisan.years)}</span>
            <Link to={`/governorate/${artisan.governorateId}`} className="glass rounded-full px-3.5 py-1.5 text-sm font-bold hover:border-gold/60 transition">{pick(gov, "name")}</Link>
          </div>
          <h2 className="mega-title text-2xl mt-8 mb-3">{t("artisanStory")}</h2>
          <p className="text-mist-soft leading-loose text-lg">{pick(artisan, "story")}</p>
          <div className="mt-7"><ShareButtons title={pick(artisan, "name")} /></div>
        </Reveal>
      </div>
      {products.length > 0 && (
        <Reveal className="mt-16">
          <h2 className="mega-title text-3xl md:text-4xl mb-8">{t("artisanProducts")}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </Reveal>
      )}
    </section>
  );
}
