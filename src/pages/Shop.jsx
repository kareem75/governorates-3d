import { useMemo, useState } from "react";
import { governorates, productTypes, productTypeEn, products } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

// Price ranges for the filter
const PRICE_RANGES = [
  { labelKey: "priceAll", min: 0, max: Infinity },
  { labelKey: "priceUpTo300", min: 0, max: 300 },
  { labelKey: "price300to700", min: 300, max: 700 },
  { labelKey: "price700to1500", min: 700, max: 1500 },
  { labelKey: "priceOver1500", min: 1500, max: Infinity },
];

/* Shop page:
   Filters on the side (search + governorate + type + price + sort)
   with a product grid using the shared ProductCard beside them */
export default function Shop() {
  const { t, pick, isAr } = useLanguage();

  // Filter state
  const [search, setSearch] = useState("");
  const [govFilter, setGovFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("الكل");
  const [priceIdx, setPriceIdx] = useState(0);
  const [sort, setSort] = useState("featured");

  // Filter products, then sort them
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

  // Filter chip style: active = Nubian gradient, inactive = glass
  const chip = (active) =>
    `rounded-full px-3.5 py-1.5 text-xs font-extrabold transition cursor-pointer border ${
      active ? "text-[#FFFFFF] border-transparent" : "glass text-mist-soft hover:text-mist"
    }`;
  const chipStyle = (active) =>
    active ? { background: "linear-gradient(92deg,#E8A317,#E85D8A)" } : undefined;

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      {/* ===== Page heading ===== */}
      <div className="text-center mb-10">
        <span className="eyebrow">{t("shopEyebrow")}</span>
        <WordReveal text={t("shopTitle")} className="mega-title text-4xl md:text-6xl" />
        <p className="text-mist-soft mt-3">{t("shopSub")}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr] items-start">
        {/* ===== Filters (sticky on large screens) ===== */}
        <aside className="glass-strong rounded-[1.8rem] p-5 shadow-card lg:sticky lg:top-28">
          {/* Search */}
          <input
            className="field-input mb-4"
            type="search"
            placeholder={t("searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Governorate filter */}
          <h4 className="text-xs font-extrabold text-gold mb-2">{t("filterGovernorate")}</h4>
          <div className="flex flex-wrap gap-1.5 mb-5">
            <button type="button" className={chip(govFilter === "all")} style={chipStyle(govFilter === "all")} onClick={() => setGovFilter("all")}>
              {t("allGovernorates")}
            </button>
            {governorates.map((g) => (
              <button key={g.id} type="button" className={chip(govFilter === g.id)} style={chipStyle(govFilter === g.id)} onClick={() => setGovFilter(g.id)}>
                {pick(g, "name")}
              </button>
            ))}
          </div>

          {/* Type filter */}
          <h4 className="text-xs font-extrabold text-gold mb-2">{t("filterType")}</h4>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {productTypes.map((tp) => (
              <button key={tp} type="button" className={chip(typeFilter === tp)} style={chipStyle(typeFilter === tp)} onClick={() => setTypeFilter(tp)}>
                {tp === "الكل" ? t("allTypes") : isAr ? tp : productTypeEn[tp]}
              </button>
            ))}
          </div>

          {/* Price filter */}
          <h4 className="text-xs font-extrabold text-gold mb-2">{t("filterPrice")}</h4>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {PRICE_RANGES.map((r, i) => (
              <button key={r.labelKey} type="button" className={chip(priceIdx === i)} style={chipStyle(priceIdx === i)} onClick={() => setPriceIdx(i)}>
                {t(r.labelKey)}
              </button>
            ))}
          </div>

          {/* Sort */}
          <h4 className="text-xs font-extrabold text-gold mb-2">{t("filterSort")}</h4>
          <select className="field-input cursor-pointer" value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t("filterSort")}>
            <option value="featured">{t("sortFeatured")}</option>
            <option value="price-asc">{t("sortPriceAsc")}</option>
            <option value="price-desc">{t("sortPriceDesc")}</option>
            <option value="rating">{t("sortRating")}</option>
          </select>
        </aside>

        {/* ===== Product grid ===== */}
        <div>
          <p className="text-mist-soft text-sm font-bold mb-5">{t("resultsCount", filtered.length)}</p>

          {filtered.length === 0 ? (
            // No results match the filters
            <div className="glass rounded-[1.8rem] text-center py-16 px-6">
              <h3 className="mega-title text-2xl mb-2">{t("noResults")}</h3>
              <p className="text-mist-soft">{t("noResultsSub")}</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p, i) => (
                <Reveal key={p.id} delay={(i % 6) * 60}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
