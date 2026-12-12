/*
  ProductCard.jsx — single product card: image, name, price, cart button; used in the shop and on the home page.
*/
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getGovernorate, productTypeEn } from "../data.js";
import FavoriteButton from "./FavoriteButton.jsx";
import TiltCard from "./TiltCard.jsx";

/* 3D glass product card */
export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { t, pick, formatPrice, isAr } = useLanguage();
  const gov = getGovernorate(product.governorateId);
  const typeLabel = isAr ? product.type : productTypeEn[product.type] ?? product.type;

  return (
    <TiltCard className="glass rounded-[1.6rem] overflow-hidden shadow-card hover:shadow-lift flex flex-col h-full">
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden">
        <img src={product.image} alt={pick(product, "name")} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition duration-700" />
        <span className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" aria-hidden="true" />
        {product.oldPrice && (
          <span className="absolute top-3 start-3 text-[#FFFFFF] text-xs font-extrabold px-3 py-1 rounded-full -rotate-6" style={{ background: "linear-gradient(92deg,#E8A317,#E85D8A)" }}>{t("sale")}</span>
        )}
        <FavoriteButton type="product" id={product.id} className="absolute top-3 end-3" />
        <span className="absolute bottom-3 start-3 glass text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ color: gov?.theme.light }}>{pick(gov, "name")} · {typeLabel}</span>
      </Link>
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <Link to={`/product/${product.id}`} className="font-bold text-mist hover:text-gold-light transition leading-snug">{pick(product, "name")}</Link>
        <div className="text-gold text-sm" dir="ltr">{"★".repeat(Math.round(product.rating))} <span className="text-mist-soft font-semibold">{product.rating}</span></div>
        <div className="flex items-baseline gap-2 mt-auto pt-1">
          <strong className="gold-text text-xl font-black">{formatPrice(product.price)}</strong>
          {product.oldPrice && <del className="text-mist-soft/70 text-sm">{formatPrice(product.oldPrice)}</del>}
        </div>
        <button className="btn btn-primary btn-block mt-2" onClick={() => addItem(product)}>{t("addToCart")}</button>
      </div>
    </TiltCard>
  );
}
