import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { governorates, experiences, govQuickInfo, productsByGovernorate, craftsByGovernorate } from "../data.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import { gsap, prefersReducedMotion } from "../lib/gsap.js";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";
import Counter from "../components/Counter.jsx";

const BASE = import.meta.env.BASE_URL;

/* مواضع المحافظات على الخريطة (نسب مئوية) */
const SPOTS = {
  alex: { x: 43.4, y: 10 },
  matrouh: { x: 21.9, y: 10.5 },
  cairo: { x: 56.5, y: 20 },
  giza: { x: 49.5, y: 24 },
  fayoum: { x: 44, y: 35 },
  minya: { x: 53.5, y: 41 },
  qena: { x: 60, y: 55 },
  luxor: { x: 65.1, y: 63 },
  aswan: { x: 67.2, y: 79 },
  sinai: { x: 75.8, y: 35 },
};
const SPOT_GOV = { matrouh: "alex", aswan: "luxor" };

/* خريطة 3D مائلة — سطح قمر صناعي مائل في الفضاء ودبابيس واقفة،
   ولوحة زجاجية عائمة تحت الخريطة (ترتيب جديد كلياً) */
export default function MapPage() {
  const { t, pick, isAr, formatPrice } = useLanguage();
  const [selectedId, setSelectedId] = useState("giza");
  const [tilt, setTilt] = useState({ rx: 52, rz: -8 });
  const panelRef = useRef(null);
  const gov = governorates.find((g) => g.id === selectedId);
  const info = govQuickInfo[gov.id] || {};
  const govProducts = productsByGovernorate(gov.id).slice(0, 3);
  const govCrafts = craftsByGovernorate(gov.id);
  const govExp = experiences.filter((e) => e.governorateId === gov.id);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !panelRef.current) return undefined;
    const tween = gsap.fromTo(panelRef.current, { opacity: 0, y: 30, rotateX: -12 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.55, ease: "power3.out" });
    return () => tween.kill();
  }, [selectedId]);

  const onMouse = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: 52 - py * 14, rz: -8 + px * 10 });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-6">
        <span className="eyebrow">{t("navMap")}</span>
        <WordReveal text={isAr ? "مصر من فوق… بس بزاوية" : "Egypt from above… at an angle"} className="mega-title text-4xl md:text-6xl" />
        <p className="text-mist-soft mt-3">{t("mapHintBar")}</p>
      </div>

      {/* أزرار سريعة */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {governorates.map((g) => (
          <button key={g.id} type="button" onClick={() => setSelectedId(g.id)} aria-pressed={selectedId === g.id}
            className="rounded-full text-xs font-extrabold px-4 py-2 transition cursor-pointer border"
            style={selectedId === g.id ? { background: g.theme.primary, color: "#fff", borderColor: g.theme.primary, boxShadow: `0 10px 26px -8px ${g.theme.primary}` } : { background: "rgb(255 255 255 / 0.05)", color: g.theme.light, borderColor: "rgb(255 255 255 / 0.18)" }}>
            {pick(g, "name")}
          </button>
        ))}
      </div>

      {/* مسرح الخريطة المائل */}
      <div className="map-3d-stage relative mx-auto max-w-4xl" onMouseMove={onMouse} onMouseLeave={() => setTilt({ rx: 52, rz: -8 })}>
        <div className="map-3d-plane relative rounded-[2rem] overflow-visible shadow-lift" style={{ transform: `rotateX(${tilt.rx}deg) rotateZ(${tilt.rz}deg)` }}>
          <img src={BASE + "assets/egypt-map-topdown.webp"} alt="" className="w-full rounded-[2rem] border border-white/15" draggable={false} />
          {Object.entries(SPOTS).map(([spotId, s]) => {
            const govId = SPOT_GOV[spotId] || spotId;
            const g = governorates.find((x) => x.id === govId);
            if (!g) return null;
            const active = selectedId === govId;
            return (
              <button key={spotId} type="button" onClick={() => setSelectedId(govId)}
                className="map-pin-3d absolute z-10 cursor-pointer group"
                style={{ left: `${s.x}%`, top: `${s.y}%`, transform: `translate(-50%,-100%) rotateZ(${-tilt.rz}deg) rotateX(${-tilt.rx}deg)` }}
                aria-label={pick(g, "name")}>
                <span className={`block w-11 h-11 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 shadow-lift transition-transform group-hover:scale-125 ${active ? "animate-pulse-ring" : ""}`} style={{ borderColor: g.theme.primary }}>
                  <img src={g.image} alt="" className="w-full h-full object-cover" loading="lazy" />
                </span>
                <span className="block mt-1 text-[10px] sm:text-xs font-extrabold text-white bg-night/70 backdrop-blur rounded-full px-2 py-0.5 whitespace-nowrap">{pick(g, "name")}</span>
              </button>
            );
          })}
        </div>
        <div className="mx-auto mt-6 h-10 w-3/4 rounded-[50%] bg-black/50 blur-2xl" aria-hidden="true" />
      </div>

      {/* لوحة المحافظة العائمة */}
      <div ref={panelRef} className="glass-strong rounded-[2rem] shadow-lift mt-10 overflow-hidden perspective-1200">
        <div className="grid md:grid-cols-[320px_1fr]">
          <div className="relative min-h-56">
            <img src={gov.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute inset-0" style={{ background: `linear-gradient(to top, ${gov.theme.dark} 5%, transparent 60%)` }} aria-hidden="true" />
            <span className="absolute bottom-4 start-4">
              <span className="mega-title text-3xl text-white block drop-shadow">{pick(gov, "name")}</span>
              <span className="text-white/85 text-sm font-bold" dir="ltr">{isAr ? gov.nameEn : gov.name}</span>
            </span>
          </div>
          <div className="p-6">
            <p className="font-bold leading-relaxed">{pick(gov, "brief")}</p>
            <p className="text-sm text-mist-soft leading-relaxed mt-2 line-clamp-3">{pick(gov, "description")}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5">
              {[
                { label: t("factLocation"), value: pick(info, "region") },
                { label: t("factKnownFor"), value: pick(info, "knownFor") },
                { label: t("factLandmarks"), value: gov.landmarks.length, num: true },
                { label: t("factProducts"), value: productsByGovernorate(gov.id).length, num: true },
              ].map((f) => (
                <div key={f.label} className="glass rounded-2xl px-3 py-2.5">
                  <span className="block text-[11px] font-extrabold text-gold mb-0.5">{f.label}</span>
                  <span className="block text-[13px] font-bold leading-snug">{f.num ? <Counter value={f.value} /> : f.value}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-5">
              {gov.landmarks.map((lm) => (
                <Link key={lm.id} to={`/governorate/${gov.id}/landmark/${lm.id}`} className="glass rounded-full px-3.5 py-1.5 text-xs font-bold hover:border-gold/60 transition">{pick(lm, "name")}</Link>
              ))}
            </div>
            {govProducts.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-5">
                {govProducts.map((p) => (
                  <Link key={p.id} to={`/product/${p.id}`} className="flex items-center gap-2.5 glass rounded-2xl p-2 pe-4 hover:border-gold/60 transition">
                    <img src={p.image} alt="" className="w-12 h-10 rounded-xl object-cover" loading="lazy" />
                    <span>
                      <span className="block text-xs font-bold leading-snug">{pick(p, "name")}</span>
                      <span className="gold-text text-sm font-black">{formatPrice(p.price)}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-2 mt-5">
              {govCrafts.map((c) => (
                <span key={c.id} className="text-[11px] font-extrabold rounded-full px-3 py-1 border" style={{ color: gov.theme.light, borderColor: gov.theme.light }}>{pick(c, "name")}</span>
              ))}
              {govExp.map((e) => (
                <span key={e.id} className="text-[11px] font-bold rounded-full px-3 py-1 glass">★ {e.rating.toFixed(1)} {pick(e, "name")}</span>
              ))}
            </div>
            <Link to={`/governorate/${gov.id}`} className="btn btn-primary mt-6" style={{ background: gov.theme.primary, color: "#fff" }}>
              {t("exploreGovernorate")} {isAr ? "←" : "→"}
            </Link>
          </div>
        </div>
      </div>

      <Reveal className="mt-14 text-center">
        <Link to="/" className="btn btn-outline">{isAr ? "ارجع لرحلة السكرول" : "Back to the scroll journey"}</Link>
      </Reveal>
    </section>
  );
}
