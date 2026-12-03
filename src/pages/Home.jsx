import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { governorates, products } from "../data.js";
import { artisans } from "../data-artisans.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap.js";
import Reveal from "../components/Reveal.jsx";

const BASE = import.meta.env.BASE_URL;

/* الرئيسية الجديدة (عينة بحركات الريفرنس):
   بريلودر: نقطة → كلمات تتجمع → ستارة تطلع
   هيرو المتحف المصري الكبير: تايبوجرافي عملاق بطبقات حوالين صورة المتحف
   عدّادات متحركة + ماركي + صفوف محافظات مرقّمة بصورة عائمة عند الهوفر
   نص أفقي عملاق بيتحرك مع السكرول ورا صورة ثابتة + كروت منتجات بتتقلب */
export default function Home() {
  const { t, pick, isAr, formatPrice } = useLanguage();
  const { addItem } = useCart();
  const rootRef = useRef(null);
  const floatRef = useRef(null);
  const [introDone, setIntroDone] = useState(prefersReducedMotion());
  const totalLandmarks = governorates.reduce((s, g) => s + g.landmarks.length, 0);
  const topProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const introWords = isAr ? ["من", "كل", "محافظة", "حكاية"] : ["Every", "Governorate", "Tells", "a Story"];

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) { setIntroDone(true); return undefined; }
    const ctx = gsap.context(() => {
      // ===== البريلودر: نقطة تكبر → كلمات تتجمع → ستارة تطلع =====
      const tl = gsap.timeline({ onComplete: () => setIntroDone(true) });
      tl.fromTo(".intro-dot", { scale: 0 }, { scale: 1, duration: 0.45, ease: "back.out(2)" })
        .to(".intro-dot", { scale: 14, opacity: 0, duration: 0.5, ease: "power2.in" }, "+=0.25")
        .fromTo(".intro-word", { y: 60, opacity: 0, filter: "blur(10px)", rotateX: -70 },
          { y: 0, opacity: 1, filter: "blur(0px)", rotateX: 0, duration: 0.7, stagger: 0.13, ease: "power3.out" }, "-=0.15")
        .to(".intro-curtain", { yPercent: -100, duration: 0.85, ease: "power4.inOut", delay: 0.55 })
        .set(".intro-curtain", { display: "none" })
        // ===== الهيرو: الكلمات العملاقة والطبقات =====
        .fromTo(".hero-word", { yPercent: 110 }, { yPercent: 0, duration: 0.95, stagger: 0.12, ease: "power4.out" }, "-=0.55")
        .fromTo(".hero-img-card", { clipPath: "inset(50% 38% 50% 38% round 2rem)", scale: 1.15 },
          { clipPath: "inset(0% 0% 0% 0% round 2rem)", scale: 1, duration: 1.1, ease: "power4.inOut" }, "-=0.7")
        .fromTo(".hero-fade", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: "power2.out" }, "-=0.5");

      // بارالاكس طبقات الهيرو مع السكرول
      gsap.to(".hero-back-word", { xPercent: isAr ? 10 : -10, ease: "none", scrollTrigger: { trigger: ".hero-sec", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero-img-card img", { scale: 1.18, ease: "none", scrollTrigger: { trigger: ".hero-sec", start: "top top", end: "bottom top", scrub: true } });

      // العدّادات
      gsap.utils.toArray(".counter-num").forEach((el) => {
        const target = Number(el.dataset.target);
        gsap.fromTo(el, { innerText: 0 }, {
          innerText: target, duration: 1.6, ease: "power2.out", snap: { innerText: 1 },
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // صفوف المحافظات
      gsap.utils.toArray(".gov-row").forEach((row, i) => {
        gsap.fromTo(row, { opacity: 0, x: isAr ? 50 : -50 }, {
          opacity: 1, x: 0, duration: 0.6, delay: (i % 4) * 0.05, ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 92%", once: true },
        });
      });

      // النص الأفقي العملاق
      gsap.to(".hscroll-text", { xPercent: isAr ? 32 : -32, ease: "none", scrollTrigger: { trigger: ".hscroll-sec", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".hscroll-img", { rotate: -4, y: 40 }, { rotate: 2, y: -30, ease: "none", scrollTrigger: { trigger: ".hscroll-sec", start: "top bottom", end: "bottom top", scrub: true } });
    }, rootRef);
    return () => ctx.revert();
  }, [isAr]);

  // صورة عائمة تتبع الماوس فوق صفوف المحافظات (ديسكتوب)
  const onRowEnter = (img) => {
    const el = floatRef.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    el.querySelector("img").src = img;
    gsap.to(el, { opacity: 1, scale: 1, rotate: -4, duration: 0.35, ease: "power3.out" });
  };
  const onRowLeave = () => {
    if (floatRef.current) gsap.to(floatRef.current, { opacity: 0, scale: 0.85, duration: 0.25 });
  };
  const onRowsMove = (e) => {
    if (floatRef.current) gsap.to(floatRef.current, { x: e.clientX, y: e.clientY, duration: 0.45, ease: "power3.out" });
  };

  return (
    <div ref={rootRef}>
      {/* ===== البريلودر ===== */}
      {!introDone && (
        <div className="intro-curtain fixed inset-0 z-[300] bg-[#05070f] flex items-center justify-center">
          <span className="intro-dot absolute w-3.5 h-3.5 rounded-full" style={{ background: "linear-gradient(92deg,#f5c451,#ff8a3d)" }} aria-hidden="true" />
          <h1 className="mega-title text-[clamp(2.2rem,7vw,5rem)] text-center px-4" style={{ perspective: 800 }}>
            {introWords.map((w, i) => (
              <span key={w} className={`intro-word ${i === introWords.length - 1 ? "gold-text" : ""}`}>{w}{i < introWords.length - 1 ? "\u00A0" : ""}</span>
            ))}
          </h1>
        </div>
      )}

      {/* ===== هيرو المتحف المصري الكبير ===== */}
      <section className="hero-sec relative min-h-[100svh] overflow-hidden flex items-center">
        <div className="absolute inset-0" aria-hidden="true">
          <img src={BASE + "assets/gem-exterior.jpg"} alt="" className="w-full h-full object-cover opacity-25" />
          <span className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/40 to-night" />
        </div>
        <span className="hero-back-word mega-title outline-text absolute top-[16%] inset-x-0 text-center text-[19vw] leading-none whitespace-nowrap pointer-events-none select-none" aria-hidden="true">
          {isAr ? "مصر" : "EGYPT"}
        </span>
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full pt-36 pb-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="hero-fade eyebrow">{isAr ? "المتحف المصري الكبير — بوابة رحلتنا" : "The Grand Egyptian Museum — our gateway"}</span>
            <h1 className="mega-title text-[clamp(3rem,8.5vw,6.8rem)] leading-[1.05]">
              <span className="block overflow-hidden pb-1"><span className="hero-word block">{t("siteNameA")}</span></span>
              <span className="block overflow-hidden pb-2"><span className="hero-word block gold-text">{t("siteNameB")}</span></span>
            </h1>
            <p className="hero-fade mt-4 max-w-lg text-mist-soft text-base md:text-lg leading-relaxed">{t("footerAbout")}</p>
            <div className="hero-fade mt-8 flex flex-wrap gap-3">
              <Link to="/map" className="btn btn-primary btn-lg animate-pulse-ring">{isAr ? "ابدأ من الخريطة" : "Start from the map"}</Link>
              <Link to="/shop" className="btn btn-outline btn-lg">{t("navShop")}</Link>
              <Link to="/hieroglyph" className="btn btn-outline btn-lg hiero-sign">{t("navHieroglyph")} 𓂀</Link>
            </div>
            <div className="hero-fade mt-10 flex flex-wrap gap-6">
              {[
                { n: governorates.length, label: isAr ? "محافظة" : "Governorates" },
                { n: totalLandmarks, label: isAr ? "معلم" : "Landmarks" },
                { n: products.length, label: isAr ? "منتج أصلي" : "Products" },
                { n: artisans.length, label: isAr ? "حرفي" : "Artisans" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="mega-title text-4xl gold-text"><span className="counter-num" data-target={s.n}>0</span></div>
                  <div className="text-xs font-bold text-mist-soft mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-img-card relative rounded-[2rem] overflow-hidden shadow-lift h-[420px] lg:h-[560px] will-change-transform">
            <img src={BASE + "assets/gem-staircase.jpg"} alt={isAr ? "الدرج العظيم بالمتحف المصري الكبير" : "The Grand Staircase of the Grand Egyptian Museum"} className="w-full h-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute bottom-5 start-5 glass-strong rounded-2xl px-4 py-3">
              <span className="mega-title text-lg block">{isAr ? "المتحف المصري الكبير" : "Grand Egyptian Museum"}</span>
              <span className="text-xs text-mist-soft font-bold">{isAr ? "أكبر متحف أثري في العالم — عند سفح الأهرامات" : "The world's largest archaeological museum — at the Pyramids' foot"}</span>
            </span>
          </div>
        </div>
      </section>

      {/* ماركي */}
      <div className="relative py-3 overflow-hidden marquee-slow" dir="ltr" aria-hidden="true">
        <div className="marquee-track gap-8">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex gap-8 shrink-0">
              {governorates.map((g) => (
                <span key={`${dup}-${g.id}`} className="mega-title text-xl whitespace-nowrap" style={{ color: g.theme.light }}>{g.name} ✦ {g.nameEn} ✦</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ===== صفوف المحافظات المرقّمة ===== */}
      <section className="max-w-7xl mx-auto px-4 py-20" onMouseMove={onRowsMove}>
        <Reveal>
          <span className="eyebrow">{isAr ? "المحافظات" : "Governorates"}</span>
          <h2 className="mega-title text-4xl md:text-6xl mb-4">{isAr ? "اختار حكايتك" : "Choose your story"}</h2>
          <p className="text-mist-soft mb-10">{isAr ? "مرّر على أي محافظة وشوف صورتها — ودوس عشان تدخلها." : "Hover any governorate to preview it — click to enter."}</p>
        </Reveal>
        <div onMouseLeave={onRowLeave}>
          {governorates.map((g, i) => (
            <Link key={g.id} to={`/governorate/${g.id}`} className="gov-row group flex items-center gap-4 md:gap-8 py-5 md:py-6 border-t border-white/10 rounded-xl px-3"
              onMouseEnter={() => onRowEnter(g.image)}>
              <span className="mega-title text-lg md:text-2xl w-12 shrink-0" dir="ltr" style={{ color: g.theme.light }}>{String(i + 1).padStart(2, "0")}</span>
              <span className="gov-row-name mega-title text-3xl md:text-5xl flex-1 leading-tight">{pick(g, "name")}</span>
              <span className="hidden md:block text-mist-soft text-sm font-bold" dir="ltr">{isAr ? g.nameEn : g.name}</span>
              <span className="glass rounded-full px-3.5 py-1.5 text-xs font-extrabold shrink-0">{t("landmarksCount", g.landmarks.length)}</span>
              <span className="text-gold text-2xl shrink-0 transition-transform group-hover:-translate-x-1.5" aria-hidden="true">{isAr ? "←" : "→"}</span>
            </Link>
          ))}
        </div>
        <div ref={floatRef} className="float-img hidden lg:block" aria-hidden="true"><img alt="" className="w-full h-full object-cover" /></div>
      </section>

      {/* ===== نص أفقي عملاق ورا صورة ثابتة ===== */}
      <section className="hscroll-sec relative py-28 overflow-hidden">
        <div className="hscroll-text mega-title whitespace-nowrap text-[13vw] leading-none absolute top-1/2 -translate-y-1/2 inset-x-0 pointer-events-none select-none" dir="ltr" aria-hidden="true">
          <span className="outline-gold">PYRAMIDS • NILE • TEMPLES • </span>
          <span className="gold-text">EGYPT • مصر • </span>
          <span className="outline-gold">PYRAMIDS • NILE • TEMPLES</span>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <span className="eyebrow">{isAr ? "معالم لا تُنسى" : "Unforgettable landmarks"}</span>
            <h2 className="mega-title text-4xl md:text-6xl leading-tight">{isAr ? "من الأهرامات لمعابد النيل" : "From the Pyramids to the Nile temples"}</h2>
            <p className="text-mist-soft leading-relaxed mt-4 max-w-lg">{isAr ? "كل معلم له حكاية كاملة وصور ودليل زيارة — ادخل الخريطة واختار معلمك الجاي." : "Every landmark has a full story, photos and a visit guide — open the map and pick your next one."}</p>
            <Link to="/map" className="btn btn-primary btn-lg mt-7">{t("navMap")}</Link>
          </Reveal>
          <div className="hscroll-img relative rounded-[2rem] overflow-hidden shadow-lift h-[380px] lg:h-[460px] will-change-transform">
            <img src={BASE + "assets/gem-interior.jpg"} alt="" className="w-full h-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute bottom-5 start-5 mega-title text-xl text-white drop-shadow">{isAr ? "من جوه المتحف المصري الكبير" : "Inside the Grand Egyptian Museum"}</span>
          </div>
        </div>
      </section>

      {/* ===== كروت منتجات بتتقلب ===== */}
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topProducts.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <div className="flip-scene h-[380px]">
                <div className="flip-inner">
                  <div className="flip-face shadow-card">
                    <img src={p.image} alt={pick(p, "name")} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    <span className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-0 inset-x-0 p-5 block">
                      <span className="text-gold text-sm block" dir="ltr">{"★".repeat(Math.round(p.rating))} {p.rating}</span>
                      <span className="mega-title text-xl text-white block mt-1 leading-snug">{pick(p, "name")}</span>
                      <span className="gold-text font-black text-lg block mt-1">{formatPrice(p.price)}</span>
                      <span className="text-white/60 text-xs font-bold block mt-2">{isAr ? "مرّر عشان تشوف التفاصيل ↻" : "Hover for details ↻"}</span>
                    </span>
                  </div>
                  <div className="flip-face flip-back glass-strong p-6 flex flex-col">
                    <span className="eyebrow">{isAr ? p.type : ""}</span>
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
          ))}
        </div>
      </section>

      {/* ===== الخاتمة ===== */}
      <section className="relative py-28 overflow-hidden">
        <span className="ghost-word absolute inset-x-0 top-4 text-center text-[16vw] pointer-events-none" aria-hidden="true">𓂀 𓆣 𓅃</span>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <Reveal>
            <h2 className="mega-title text-[clamp(2.4rem,6vw,4.5rem)]">{isAr ? "خلّد اسمك زي الفراعنة" : "Immortalize your name like the Pharaohs"}</h2>
            <p className="mt-4 text-mist-soft leading-relaxed max-w-xl mx-auto">{isAr ? "اكتب اسمك وهنحوله لحروف هيروغليفية جوه خرطوش ملكي على بردي — نزّله أو اطلبه حقيقي." : "Type your name and we'll turn it into hieroglyphs inside a royal cartouche on papyrus — download it or order the real thing."}</p>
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
