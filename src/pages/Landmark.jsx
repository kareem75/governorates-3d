/*
  Landmark.jsx — Single landmark page: story, photos, and visit guide.
*/
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getLandmark, productsByGovernorate } from "../data.js";
import { getVisitGuide } from "../lib/visitGuide.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import FavoriteButton from "../components/FavoriteButton.jsx";
import ShareButtons from "../components/ShareButtons.jsx";
import Reveal from "../components/Reveal.jsx";
import WordReveal from "../components/WordReveal.jsx";

/* Cinematic landmark page: full-screen hero and scrolling chapters */
export default function Landmark() {
  const { govId, landmarkId } = useParams();
  const { t, pick, isAr } = useLanguage();
  const [lightbox, setLightbox] = useState(null);
  const found = getLandmark(govId, landmarkId);
  if (!found) {
    return (
      <section className="max-w-3xl mx-auto px-4 pt-40 pb-20 text-center">
        <h2 className="mega-title text-3xl mb-4">{t("landmarkNotFound")}</h2>
        <Link to="/map" className="btn btn-primary">{t("navMap")}</Link>
      </section>
    );
  }
  const { governorate: gov, landmark } = found;
  const facts = pick(landmark, "facts") || {};
  const gallery = landmark.gallery?.length ? landmark.gallery : [landmark.image].filter(Boolean);
  const longDesc = pick(landmark, "longDesc");
  const vg = getVisitGuide(gov.id, landmark.id);
  const nearby = gov.landmarks.filter((l) => l.id !== landmark.id).slice(0, 3);
  const govProducts = productsByGovernorate(gov.id).slice(0, 4);

  return (
    <div>
      {/* Cinematic hero */}
      <section className="relative min-h-[92svh] flex items-end overflow-hidden">
        <img src={landmark.image} alt="" className="absolute inset-0 w-full h-full object-cover scale-110" />
        <span className="absolute inset-0" style={{ background: `linear-gradient(to top, #FFFFFF 6%, ${gov.theme.dark}66 45%, #070b1855 100%)` }} aria-hidden="true" />
        <span className="ghost-word absolute top-28 start-0 text-[15vw] whitespace-nowrap pointer-events-none" aria-hidden="true">{isAr ? gov.name : gov.nameEn}</span>
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full pb-20 pt-40">
          <Link to={`/governorate/${gov.id}`} className="btn btn-outline !py-2 !px-5 text-sm mb-8">
            <span aria-hidden="true">{isAr ? "→" : "←"}</span> {t("backToGov", pick(gov, "name"))}
          </Link>
          <span className="block">
            <span className="inline-block text-xs font-extrabold text-white rounded-full px-3.5 py-1.5 -rotate-2" style={{ background: gov.theme.primary }}>
              {t("landmarkWord")} · {pick(gov, "name")}
            </span>
          </span>
          <WordReveal as="h1" text={pick(landmark, "name")} className="mega-title text-[clamp(2.8rem,8vw,6.5rem)] text-white drop-shadow-2xl mt-4" />
          <p className="max-w-2xl text-white/85 text-base md:text-lg leading-relaxed mt-4">{pick(landmark, "desc")}</p>
          <div className="flex flex-wrap gap-3 mt-7">
            {[
              { label: t("factLocation"), value: facts.location },
              { label: t("factEra"), value: facts.era },
              { label: t("factType"), value: facts.type },
            ].filter((f) => f.value).map((f) => (
              <div key={f.label} className="glass-strong rounded-2xl px-4 py-3">
                <span className="block text-[11px] font-extrabold text-gold">{f.label}</span>
                <span className="block font-bold text-sm mt-0.5">{f.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <Reveal>
          <span className="eyebrow">{t("storyEyebrow")}</span>
          <WordReveal text={t("landmarkStoryTitle")} className="mega-title text-4xl md:text-5xl mb-8" />
          <div className="space-y-6 text-lg leading-[2] text-mist/90">
            {(Array.isArray(longDesc) ? longDesc : [longDesc]).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <FavoriteButton type="landmark" id={`${gov.id}:${landmark.id}`} />
            <ShareButtons title={pick(landmark, "name")} />
          </div>
        </Reveal>
      </section>

      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <Reveal>
          <WordReveal text={t("landmarkGalleryTitle")} className="mega-title text-4xl mb-8" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((src, i) => (
              <button key={src} type="button" onClick={() => setLightbox(src)} className={`group relative overflow-hidden rounded-[1.5rem] shadow-card cursor-pointer ${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`} aria-label={`${pick(landmark, "name")} — ${i + 1}`}>
                <img src={src} alt="" loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-110 ${i === 0 ? "h-72 sm:h-full min-h-72" : "h-52"}`} />
                <span className="absolute top-3 start-3 glass text-xs font-extrabold px-2.5 py-1 rounded-full" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
          <p className="text-mist-soft/70 text-xs mt-5">{t("photoSources")}</p>
        </Reveal>
      </section>

      {/* Visit it in person */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <Reveal>
          <WordReveal text={t("visitGuideTitle")} className="mega-title text-4xl mb-8" />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: t("visitBestTime"), value: pick(vg, "bestTime") },
              { label: t("visitTicket"), value: pick(vg, "ticket") },
              { label: t("visitTransport"), value: pick(vg, "transport") },
            ].map((it) => (
              <div key={it.label} className="glass rounded-[1.5rem] p-5 shadow-card">
                <span className="text-[11px] font-extrabold text-gold block">{it.label}</span>
                <p className="leading-relaxed mt-2 text-[0.95rem]">{it.value}</p>
              </div>
            ))}
          </div>
          {nearby.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="font-extrabold">{t("visitNearby")}:</span>
              {nearby.map((l) => (
                <Link key={l.id} to={`/governorate/${gov.id}/landmark/${l.id}`} className="btn !py-2 !px-4 text-sm text-white" style={{ background: gov.theme.primary }}>{pick(l, "name")}</Link>
              ))}
            </div>
          )}
        </Reveal>
      </section>

      {/* Governorate products */}
      {govProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-24">
          <Reveal>
            <WordReveal text={t("landmarkProductsTitle", pick(gov, "name"))} className="mega-title text-4xl mb-8" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {govProducts.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </Reveal>
        </section>
      )}

      {lightbox && (
        <div className="fixed inset-0 z-[90] bg-black/88 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="" className="max-h-[88vh] max-w-full rounded-2xl shadow-2xl object-contain" />
          <button type="button" onClick={() => setLightbox(null)} className="absolute top-4 end-4 w-11 h-11 rounded-full glass text-xl flex items-center justify-center cursor-pointer" aria-label={t("hieroClose")}>✕</button>
        </div>
      )}
    </div>
  );
}
