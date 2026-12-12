/*
  Product.jsx — Single product page: details and add to cart.
*/
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getGovernorate, getProduct, productTypeEn } from "../data.js";
import { useCart } from "../context/CartContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import ShareButtons from "../components/ShareButtons.jsx";
import FavoriteButton from "../components/FavoriteButton.jsx";
import TiltCard from "../components/TiltCard.jsx";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { t, pick, formatPrice, isAr } = useLanguage();
  const [qty, setQtyLocal] = useState(1);
  const [added, setAdded] = useState(false);
  const product = getProduct(id);

  if (!product) {
    return (
      <section className="max-w-3xl mx-auto px-4 pt-40 pb-20 text-center">
        <h2 className="mega-title text-3xl mb-4">{t("productNotFound")}</h2>
        <Link to="/shop" className="btn btn-primary">{t("backToShop")}</Link>
      </section>
    );
  }
  const gov = getGovernorate(product.governorateId);
  const specs = isAr ? product.specs : product.specsEn;

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="grid gap-12 lg:grid-cols-2 items-start">
        <Reveal>
          <TiltCard className="relative rounded-[2rem] overflow-hidden shadow-lift aspect-[4/3]">
            <img src={product.image} alt={pick(product, "name")} className="w-full h-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-night/55 via-transparent to-transparent" aria-hidden="true" />
            {product.oldPrice && (
              <span className="absolute top-4 start-4 text-[#FFFFFF] text-sm font-extrabold px-4 py-1.5 rounded-full -rotate-6" style={{ background: "linear-gradient(92deg,#E8A317,#E85D8A)" }}>{t("sale")}</span>
            )}
            <FavoriteButton type="product" id={product.id} className="absolute top-4 end-4" />
            <span className="absolute bottom-4 start-4 glass rounded-full px-4 py-1.5 text-sm font-bold" style={{ color: gov?.theme.light }}>{pick(gov, "name")}</span>
          </TiltCard>
        </Reveal>
        <Reveal delay={120}>
          <span className="eyebrow">{isAr ? product.type : productTypeEn[product.type]}</span>
          <WordReveal as="h1" text={pick(product, "name")} className="mega-title text-4xl md:text-5xl leading-tight" />
          <div className="text-gold mt-3" dir="ltr">{"★".repeat(Math.round(product.rating))} <span className="text-mist-soft font-semibold">{product.rating}</span></div>
          <p className="text-mist-soft leading-loose mt-4">{pick(product, "description")}</p>
          <div className="flex items-baseline gap-3 mt-6">
            <strong className="gold-text text-4xl font-black">{formatPrice(product.price)}</strong>
            {product.oldPrice && <del className="text-mist-soft/70 text-lg">{formatPrice(product.oldPrice)}</del>}
          </div>
          {specs?.length > 0 && (
            <ul className="mt-6 space-y-2">
              {specs.map((s) => (
                <li key={s} className="glass rounded-2xl px-4 py-2.5 text-sm font-semibold flex items-center gap-2">
                  <span className="text-gold" aria-hidden="true">✦</span> {s}
                </li>
              ))}
            </ul>
          )}
          <div className="flex items-center gap-4 mt-7">
            <span className="font-bold">{t("quantity")}:</span>
            <div className="flex items-center gap-2">
              <button className="qty-btn" onClick={() => setQtyLocal((q) => Math.max(1, q - 1))} aria-label={t("decrease")}>−</button>
              <span className="min-w-8 text-center font-bold">{qty}</span>
              <button className="qty-btn" onClick={() => setQtyLocal((q) => q + 1)} aria-label={t("increase")}>+</button>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <button className="btn btn-primary btn-lg" onClick={() => { addItem(product, qty); setAdded(true); setTimeout(() => setAdded(false), 2000); }}>
              {added ? t("added") : t("addToCart")}
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => { addItem(product, qty); navigate("/cart"); }}>{t("buyNow")}</button>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ShareButtons title={pick(product, "name")} />
            <Link to={`/governorate/${gov.id}`} className="text-sm font-extrabold text-gold-light hover:underline">{pick(gov, "name")} {isAr ? "←" : "→"}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
