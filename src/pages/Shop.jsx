import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { governorates, productTypes, productTypeEn, products, getGovernorate } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";
import FavoriteButton from "../components/FavoriteButton.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const PRICE_RANGES = [
  { labelKey: "priceAll", min: 0, max: Infinity },
  { labelKey: "priceUpTo300", min: 0, max: 300 },
  { labelKey: "price300to700", min: 300, max: 700 },
  { labelKey: "price700to1500", min: 700, max: 1500 },
  { labelKey: "priceOver1500", min: 1500, max: Infinity },
];

/* متجر بترتيب جديد: فلاتر لاصقة على جنب وشبكة منتجات واسعة */
export default function Shop() {
  const { t, pick, isAr, formatPrice } = useLanguage();
  const { addItem } = useCart();
  const [search, setSearch] = useState("");
  const [govFilter, setGovFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("الكل");
  const [priceIdx, setPriceIdx] = useState(0);
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    const range = PRICE_RANGES[priceIdx];
    const q = search.trim().toLowerCase();
    let list = products.filter((p) => {
      if (govFilter !== "all" && p.governorateId !== govFilter) return false;
      if (typeFilter !== "الكل" && p.type !== typeFilter) return false;
      if (p.price < range.min || p.price > range.max) return false;
      if (q && !`${p.name} ${p.nameEn} ${p.description} ${p.descriptionEn}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, govFilter, typeFilter, priceIdx, sort]);

  const chip = (active) => `rounded-full px-3.5 py-1.5 text-xs font-extrabold transition cursor-pointer border ${active ? "text-[#241503] border-transparent" : "glass text-mist-soft hover:text-mist"}`;
  const chipStyle = (active) => (active ? { background: "linear-gradient(92deg,#f5c451,#ff8a3d)" } : undefined);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-10">
        <span className="eyebrow">{t("shopEyebrow")}</span>
        <WordReveal text={t("shopTitle")} className="mega-title text-4xl md:text-6xl" />
        <p className="text-mist-soft mt-3">{t("shopSub")}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr] items-start">
        {/* الفلاتر اللاصقة */}
        <aside className="glass-strong rounded-[1.8rem] p-5 shadow-card lg:sticky lg:top-28">
          <input className="field-input mb-4" type="search" placeholder={t("searchPlaceholder")} value={search} onChange={(e) => setSearch(e.target.value)} />
          <h4 className="text-xs font-extrabold text-gold mb-2">{t("filterGovernorate")}</h4>
          <div className="flex flex-wrap gap-1.5 mb-5">
            <button type="button" className={chip(govFilter === "all")} style={chipStyle(govFilter === "all")} onClick={() => setGovFilter("all")}>{t("allGovernorates")}</button>
            {governorates.map((g) => (
              <button key={g.id} type="button" className={chip(govFilter === g.id)} style={chipStyle(govFilter === g.id)} onClick={() => setGovFilter(g.id)}>{pick(g, "name")}</button>
            ))}
          </div>
          <h4 className="text-xs font-extrabold text-gold mb-2">{t("filterType")}</h4>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {productTypes.map((tp) => (
              <button key={tp} type="button" className={chip(typeFilter === tp)} style={chipStyle(typeFilter === tp)} onClick={() => setTypeFilter(tp)}>
                {tp === "الكل" ? t("allTypes") : isAr ? tp : productTypeEn[tp]}
              </button>
            ))}
          </div>
          <h4 className="text-xs font-extrabold text-gold mb-2">{t("filterPrice")}</h4>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {PRICE_RANGES.map((r, i) => (
              <button key={r.labelKey} type="button" className={chip(priceIdx === i)} style={chipStyle(priceIdx === i)} onClick={() => setPriceIdx(i)}>{t(r.labelKey)}</button>
            ))}
          </div>
          <h4 className="text-xs font-extrabold text-gold mb-2">{t("filterSort")}</h4>
          <select className="field-input cursor-pointer" value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t("filterSort")}>
            <option value="featured">{t("sortFeatured")}</option>
            <option value="price-asc">{t("sortPriceAsc")}</option>
            <option value="price-desc">{t("sortPriceDesc")}</option>
            <option value="rating">{t("sortRating")}</option>
          </select>
        </aside>

        <div>
          <p className="text-mist-soft text-sm font-bold mb-5">{t("resultsCount", filtered.length)}</p>
          {filtered.length === 0 ? (
            <div className="glass rounded-[1.8rem] text-center py-16 px-6">
              <h3 className="mega-title text-2xl mb-2">{t("noResults")}</h3>
              <p className="text-mist-soft">{t("noResultsSub")}</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p, i) => {
                const gov = getGovernorate(p.governorateId);
                return (
                  <Reveal key={p.id} delay={(i % 6) * 60}>
                    <div className="flip-scene h-[380px]">
                      <div className="flip-inner">
                        <div className="flip-face shadow-card">
                          <img src={p.image} alt={pick(p, "name")} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                          <span className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent" aria-hidden="true" />
                          {p.oldPrice && <span className="absolute top-3 start-3 text-[#241503] text-xs font-extrabold px-3 py-1 rounded-full -rotate-6" style={{ background: "linear-gradient(92deg,#f5c451,#ff8a3d)" }}>{t("sale")}</span>}
                          <FavoriteButton type="product" id={p.id} className="absolute top-3 end-3" />
                          <span className="absolute bottom-0 inset-x-0 p-5 block">
                            <span className="text-xs font-extrabold block" style={{ color: gov?.theme.light }}>{pick(gov, "name")}</span>
                            <span className="text-gold text-sm block mt-1" dir="ltr">{"★".repeat(Math.round(p.rating))} {p.rating}</span>
                            <span className="mega-title text-xl text-white block mt-1 leading-snug">{pick(p, "name")}</span>
                            <span className="gold-text font-black text-lg block mt-1">{formatPrice(p.price)}</span>
                            <span className="text-white/60 text-xs font-bold block mt-2">{isAr ? "مرّر عشان تشوف التفاصيل ↻" : "Hover for details ↻"}</span>
                          </span>
                        </div>
                        <div className="flip-face flip-back glass-strong p-6 flex flex-col">
                          <span className="eyebrow">{isAr ? p.type : productTypeEn[p.type]}</span>
                          <h3 className="mega-title text-2xl leading-snug">{pick(p, "name")}</h3>
                          <p className="text-sm text-mist-soft leading-relaxed mt-3 flex-1 line-clamp-5">{pick(p, "description")}</p>
                          <div className="flex items-baseline gap-2 mt-3">
                            <strong className="gold-text text-2xl font-black">{formatPrice(p.price)}</strong>
                            {p.oldPrice && <del className="text-mist-soft/70 text-sm">{formatPrice(p.oldPrice)}</del>}
                          </div>
                          <div className="flex gap-2 mt-4">
                            <button type="button" onClick={() => addItem(p)} className="btn btn-primary flex-1">{t("addToCart")}</button>
                            <Link to={`/product/${p.id}`} className="btn btn-outline">{isAr ? "التفاصيل" : "Details"}</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
