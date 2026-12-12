import { Link } from "react-router-dom";
import { governorates, products } from "../data.js";
import { artisans } from "../data-artisans.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import Reveal from "../components/Reveal.jsx";
import ProductCard from "../components/ProductCard.jsx";

const BASE = import.meta.env.BASE_URL;

/* Home page — simple and readable:
   1) Grand Egyptian Museum hero + stat counters shown immediately
   2) Governorate rows, each with a thumbnail
   3) Landmarks section
   4) Top products using the shared ProductCard
   5) Closing section for hieroglyphs, artisans, and stories */
export default function Home() {
  const { t, pick, isAr } = useLanguage();

  // Total landmark count across all governorates
  const totalLandmarks = governorates.reduce((sum, g) => sum + g.landmarks.length, 0);

  // Top 4 products by rating
  const topProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  // Stats shown below the hero buttons
  const stats = [
    { n: governorates.length, label: isAr ? "محافظة" : "Governorates" },
    { n: totalLandmarks, label: isAr ? "معلم" : "Landmarks" },
    { n: products.length, label: isAr ? "منتج أصلي" : "Products" },
    { n: artisans.length, label: isAr ? "حرفي" : "Artisans" },
  ];

  return (
    <div>
      {/* ===== 1) Hero: Grand Egyptian Museum ===== */}
      <section className="relative min-h-[100svh] overflow-hidden flex items-center">
        {/* Background image */}
        <div className="absolute inset-0" aria-hidden="true">
          <img src={BASE + "assets/gem-exterior.jpg"} alt="" className="w-full h-full object-cover opacity-25" />
          <span className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/40 to-night" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full pt-36 pb-24 grid lg:grid-cols-2 gap-10 items-center">
          {/* Text, buttons, and stats */}
          <div>
            <span className="eyebrow">{isAr ? "المتحف المصري الكبير — بوابة رحلتنا" : "The Grand Egyptian Museum — our gateway"}</span>
            <h1 className="mega-title text-[clamp(3rem,8.5vw,6.8rem)] leading-[1.05]">
              <span className="block">{t("siteNameA")}</span>
              <span className="block gold-text">{t("siteNameB")}</span>
            </h1>
            <p className="mt-4 max-w-lg text-mist-soft text-base md:text-lg leading-relaxed">{t("footerAbout")}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/map" className="btn btn-primary btn-lg">{isAr ? "ابدأ من الخريطة" : "Start from the map"}</Link>
              <Link to="/shop" className="btn btn-outline btn-lg">{t("navShop")}</Link>
              <Link to="/hieroglyph" className="btn btn-outline btn-lg hiero-sign">{t("navHieroglyph")} 𓂀</Link>
            </div>

            {/* Stats — shown directly, no count-up animation */}
            <div className="mt-10 flex flex-wrap gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="mega-title text-4xl gold-text">{s.n}</div>
                  <div className="text-xs font-bold text-mist-soft mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Grand Staircase image */}
          <div className="relative rounded-[2rem] overflow-hidden shadow-lift h-[420px] lg:h-[560px]">
            <img
              src={BASE + "assets/gem-staircase.jpg"}
              alt={isAr ? "الدرج العظيم بالمتحف المصري الكبير" : "The Grand Staircase of the Grand Egyptian Museum"}
              className="w-full h-full object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute bottom-5 start-5 glass-strong rounded-2xl px-4 py-3">
              <span className="mega-title text-lg block">{isAr ? "المتحف المصري الكبير" : "Grand Egyptian Museum"}</span>
              <span className="text-xs text-mist-soft font-bold">{isAr ? "أكبر متحف أثري في العالم — عند سفح الأهرامات" : "The world's largest archaeological museum — at the Pyramids' foot"}</span>
            </span>
          </div>
        </div>
      </section>

      {/* ===== 2) Governorate rows ===== */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <Reveal>
          <span className="eyebrow">{isAr ? "المحافظات" : "Governorates"}</span>
          <h2 className="mega-title text-4xl md:text-6xl mb-4">{isAr ? "اختار حكايتك" : "Choose your story"}</h2>
          <p className="text-mist-soft mb-10">{isAr ? "دوس على أي محافظة عشان تدخلها." : "Click any governorate to enter it."}</p>
        </Reveal>

        {/* One row per governorate: number + thumbnail + name + landmark count */}
        <div>
          {governorates.map((g, i) => (
            <Link
              key={g.id}
              to={`/governorate/${g.id}`}
              className="gov-row group flex items-center gap-3 md:gap-8 py-5 md:py-6 border-t border-white/10 rounded-xl px-2 sm:px-3"
            >
              <span className="mega-title text-lg md:text-2xl w-8 sm:w-12 shrink-0" dir="ltr" style={{ color: g.theme.light }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <img
                src={g.image}
                alt={pick(g, "name")}
                loading="lazy"
                className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-2xl object-cover shrink-0"
              />
              <span className="gov-row-name mega-title text-2xl sm:text-3xl md:text-5xl flex-1 leading-tight min-w-0">{pick(g, "name")}</span>
              <span className="hidden md:block text-mist-soft text-sm font-bold" dir="ltr">{isAr ? g.nameEn : g.name}</span>
              <span className="glass rounded-full px-3.5 py-1.5 text-xs font-extrabold shrink-0 hidden sm:block">{t("landmarksCount", g.landmarks.length)}</span>
              <span className="text-gold text-2xl shrink-0 hidden sm:block transition-transform group-hover:-translate-x-1.5" aria-hidden="true">{isAr ? "←" : "→"}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== 3) Landmarks section ===== */}
      <section className="max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-10 items-center">
        <Reveal>
          <span className="eyebrow">{isAr ? "معالم لا تُنسى" : "Unforgettable landmarks"}</span>
          <h2 className="mega-title text-4xl md:text-6xl leading-tight">{isAr ? "من الأهرامات لمعابد النيل" : "From the Pyramids to the Nile temples"}</h2>
          <p className="text-mist-soft leading-relaxed mt-4 max-w-lg">
            {isAr ? "كل معلم له حكاية كاملة وصور ودليل زيارة — ادخل الخريطة واختار معلمك الجاي." : "Every landmark has a full story, photos and a visit guide — open the map and pick your next one."}
          </p>
          <Link to="/map" className="btn btn-primary btn-lg mt-7">{t("navMap")}</Link>
        </Reveal>

        <div className="relative rounded-[2rem] overflow-hidden shadow-lift h-[380px] lg:h-[460px]">
          <img src={BASE + "assets/gem-interior.jpg"} alt="" className="w-full h-full object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" aria-hidden="true" />
          <span className="absolute bottom-5 start-5 mega-title text-xl text-white drop-shadow">
            {isAr ? "من جوه المتحف المصري الكبير" : "Inside the Grand Egyptian Museum"}
          </span>
        </div>
      </section>

      {/* ===== 4) Top products ===== */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="eyebrow">{t("shopEyebrow")}</span>
              <h2 className="mega-title text-4xl md:text-6xl">{t("topProductsTitle")}</h2>
            </div>
            <Link to="/shop" className="btn btn-outline">{t("navShop")} {isAr ? "←" : "→"}</Link>
          </div>
        </Reveal>

        {/* Shared product card — image, price, and add-to-cart button */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topProducts.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== 5) Closing: hieroglyphs, artisans, and stories ===== */}
      <section className="py-28">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Reveal>
            <h2 className="mega-title text-[clamp(2.4rem,6vw,4.5rem)]">{isAr ? "خلّد اسمك زي الفراعنة" : "Immortalize your name like the Pharaohs"}</h2>
            <p className="mt-4 text-mist-soft leading-relaxed max-w-xl mx-auto">
              {isAr ? "اكتب اسمك وهنحوله لحروف هيروغليفية جوه خرطوش ملكي على بردي — نزّله أو اطلبه حقيقي." : "Type your name and we'll turn it into hieroglyphs inside a royal cartouche on papyrus — download it or order the real thing."}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/hieroglyph" className="btn btn-primary btn-lg hiero-sign">{t("navHieroglyph")} 𓂀</Link>
              <Link to="/artisans" className="btn btn-outline btn-lg">{t("navArtisans")}</Link>
              <Link to="/stories" className="btn btn-outline btn-lg">{t("navStories")}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
