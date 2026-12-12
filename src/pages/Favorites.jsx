/*
  Favorites.jsx — Favorites page: saved products and landmarks.
*/
import { Link } from "react-router-dom";
import { getProduct, getGovernorate } from "../data.js";
import { useFavorites } from "../context/FavoritesContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import TiltCard from "../components/TiltCard.jsx";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Favorites() {
  const { t, pick } = useLanguage();
  const { favorites, count } = useFavorites();
  const favProducts = favorites.products.map((id) => getProduct(id)).filter(Boolean);
  const favLandmarks = favorites.landmarks.map((key) => {
    const [govId, lmId] = key.split(":");
    const gov = getGovernorate(govId);
    const lm = gov?.landmarks.find((l) => l.id === lmId);
    return lm ? { gov, lm } : null;
  }).filter(Boolean);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-12">
        <span className="eyebrow">{t("navFavorites")}</span>
        <WordReveal text={t("favoritesTitle")} className="mega-title text-4xl md:text-6xl" />
        <p className="text-mist-soft mt-3">{t("favoritesSub")}</p>
      </div>
      {count === 0 ? (
        <div className="glass rounded-[2rem] text-center py-16 px-6 shadow-card">
          <h3 className="mega-title text-2xl mb-2">{t("favoritesEmpty")}</h3>
          <p className="text-mist-soft mb-6">{t("favoritesEmptySub")}</p>
          <Link to="/shop" className="btn btn-primary">{t("browseShop")}</Link>
        </div>
      ) : (
        <>
          {favProducts.length > 0 && (
            <div className="mb-14">
              <h3 className="mega-title text-3xl mb-6">{t("favProducts")}</h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {favProducts.map((p, i) => <Reveal key={p.id} delay={(i % 6) * 60}><ProductCard product={p} /></Reveal>)}
              </div>
            </div>
          )}
          {favLandmarks.length > 0 && (
            <div>
              <h3 className="mega-title text-3xl mb-6">{t("favLandmarks")}</h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {favLandmarks.map(({ gov, lm }, i) => (
                  <Reveal key={lm.id} delay={(i % 6) * 60}>
                    <TiltCard className="relative rounded-[1.6rem] overflow-hidden shadow-card h-[300px]">
                      <Link to={`/governorate/${gov.id}/landmark/${lm.id}`} className="block h-full">
                        <img src={lm.image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                        <span className="absolute inset-0" style={{ background: `linear-gradient(to top, #FFFFFF 8%, ${gov.theme.dark}66 55%, transparent)` }} aria-hidden="true" />
                        <span className="absolute top-4 start-4 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ background: gov.theme.primary }}>{pick(gov, "name")}</span>
                        <span className="absolute bottom-0 inset-x-0 p-5 block">
                          <span className="mega-title text-2xl text-white block">{pick(lm, "name")}</span>
                          <span className="text-white/75 text-sm leading-relaxed line-clamp-2 block mt-1">{pick(lm, "desc")}</span>
                        </span>
                      </Link>
                    </TiltCard>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
