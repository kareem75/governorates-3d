// ============================================================
// Map page — simple React + Tailwind implementation.
// A flat, top-down map of Egypt (no tilt or perspective) with
// governorate pins; selecting a pin shows the governorate's
// details in the card beside the map.
// ============================================================

import { useState } from "react";
import { Link } from "react-router-dom";
import { governorates, govQuickInfo, productsByGovernorate } from "../data.js";
import { useLanguage } from "../context/LanguageContext.jsx";

// Asset base path (works locally and on GitHub Pages)
const BASE = import.meta.env.BASE_URL;

// Pin positions on the map image — percentages (x from left, y from top)
// Note: Matrouh and Aswan are not separate governorates in the data,
// so the Matrouh pin opens "Alexandria & Matrouh" and the Aswan pin opens "Luxor & Aswan".
const PINS = [
  { id: "matrouh", govId: "alex", name: "مطروح", nameEn: "Matrouh", x: 21.9, y: 10.5 },
  { id: "alex", govId: "alex", name: "الإسكندرية", nameEn: "Alexandria", x: 43.4, y: 10 },
  { id: "cairo", govId: "cairo", x: 56.5, y: 20 },
  { id: "giza", govId: "giza", x: 49.5, y: 24 },
  { id: "fayoum", govId: "fayoum", x: 44, y: 35 },
  { id: "sinai", govId: "sinai", x: 75.8, y: 35 },
  { id: "minya", govId: "minya", x: 53.5, y: 41 },
  { id: "qena", govId: "qena", x: 60, y: 55 },
  { id: "luxor", govId: "luxor", name: "الأقصر", nameEn: "Luxor", x: 65.1, y: 63 },
  { id: "aswan", govId: "luxor", name: "أسوان", nameEn: "Aswan", x: 67.2, y: 79 },
];

export default function MapPage() {
  // Current language + translation helpers from context
  const { t, pick, isAr, formatPrice } = useLanguage();

  // Currently selected governorate (default: Giza)
  const [selectedId, setSelectedId] = useState("giza");

  // Selected governorate data
  const gov = governorates.find((g) => g.id === selectedId);
  const info = govQuickInfo[gov.id] || {};
  const govProducts = productsByGovernorate(gov.id).slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-32 pb-20">
      {/* ---------- Heading ---------- */}
      <div className="mb-6 text-center">
        <h1 className="text-4xl font-black text-slate-800 md:text-5xl">
          {isAr ? "خريطة مصر من فوق" : "Egypt Map from Above"}
        </h1>
        <p className="mt-3 font-bold text-slate-500">{t("mapHintBar")}</p>
      </div>

      {/* ---------- Quick governorate buttons ---------- */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {governorates.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setSelectedId(g.id)}
            className={
              "cursor-pointer rounded-full border px-4 py-2 text-xs font-extrabold transition " +
              (selectedId === g.id
                ? "border-transparent text-white"
                : "border-slate-300 bg-white text-slate-700 hover:border-sky-400")
            }
            style={selectedId === g.id ? { backgroundColor: g.theme.primary } : undefined}
          >
            {pick(g, "name")}
          </button>
        ))}
      </div>

      {/* ---------- Map + details card ---------- */}
      {/* Large screens: map and details card side by side */}
      {/* Mobile: map on top, card below */}
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        {/* Map: flat vertical top-down image, no rotation or tilt */}
        <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-xl">
          <img
            src={BASE + "assets/egypt-map-topdown.webp"}
            alt={isAr ? "خريطة مصر من الأقمار الصناعية" : "Satellite map of Egypt"}
            className="block w-full"
            draggable={false}
          />

          {/* Pins: each pin is a button positioned by percentage over the image */}
          {PINS.map((pin) => {
            const pinGov = governorates.find((g) => g.id === pin.govId);
            const active = selectedId === pin.govId;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedId(pin.govId)}
                aria-label={pin.name ? (isAr ? pin.name : pin.nameEn) : pick(pinGov, "name")}
                className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{ left: pin.x + "%", top: pin.y + "%" }}
              >
                {/* Governorate image in a circle */}
                <span
                  className={
                    "block h-8 w-8 overflow-hidden rounded-full border-[3px] bg-white shadow-lg transition group-hover:scale-110 sm:h-12 sm:w-12 " +
                    (active ? "scale-110 ring-4 ring-pink-400/60" : "")
                  }
                  style={{ borderColor: pinGov.theme.primary }}
                >
                  <img src={pinGov.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                </span>
                {/* Governorate name below the pin */}
                <span className="mt-1 block rounded-full bg-slate-900/75 px-1.5 py-0.5 text-[9px] font-extrabold whitespace-nowrap text-white sm:px-2 sm:text-xs">
                  {pin.name ? (isAr ? pin.name : pin.nameEn) : pick(pinGov, "name")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected governorate details card */}
        <article className="overflow-hidden rounded-3xl bg-white shadow-xl">
          {/* Governorate image + name */}
          <div className="relative h-48">
            <img src={gov.image} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10">
              <h2 className="text-3xl font-black text-white">{pick(gov, "name")}</h2>
              <p className="text-sm font-bold text-white/85" dir="ltr">
                {isAr ? gov.nameEn : gov.name}
              </p>
            </div>
          </div>

          <div className="p-5">
            {/* Short overview */}
            <p className="leading-relaxed font-bold text-slate-700">{pick(gov, "brief")}</p>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">
              {pick(gov, "description")}
            </p>

            {/* Quick info: location / known for / landmark and product counts */}
            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-sky-50 p-3">
                <span className="block text-[11px] font-extrabold text-sky-600">{t("factLocation")}</span>
                <span className="block text-[13px] font-bold text-slate-700">{pick(info, "region")}</span>
              </div>
              <div className="rounded-2xl bg-amber-50 p-3">
                <span className="block text-[11px] font-extrabold text-amber-600">{t("factKnownFor")}</span>
                <span className="block text-[13px] font-bold text-slate-700">{pick(info, "knownFor")}</span>
              </div>
              <div className="rounded-2xl bg-pink-50 p-3">
                <span className="block text-[11px] font-extrabold text-pink-600">{t("factLandmarks")}</span>
                <span className="block text-[13px] font-bold text-slate-700">{gov.landmarks.length}</span>
              </div>
              <div className="rounded-2xl bg-green-50 p-3">
                <span className="block text-[11px] font-extrabold text-green-600">{t("factProducts")}</span>
                <span className="block text-[13px] font-bold text-slate-700">
                  {productsByGovernorate(gov.id).length}
                </span>
              </div>
            </div>

            {/* Landmark links */}
            <div className="mt-5 flex flex-wrap gap-2">
              {gov.landmarks.map((lm) => (
                <Link
                  key={lm.id}
                  to={`/governorate/${gov.id}/landmark/${lm.id}`}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-sky-400 hover:text-sky-600"
                >
                  {pick(lm, "name")}
                </Link>
              ))}
            </div>

            {/* First 3 products from the governorate */}
            {govProducts.length > 0 && (
              <div className="mt-5 space-y-2">
                {govProducts.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    className="flex items-center gap-3 rounded-2xl border border-slate-100 p-2 transition hover:border-amber-300"
                  >
                    <img src={p.image} alt="" className="h-11 w-14 rounded-xl object-cover" loading="lazy" />
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-bold text-slate-700">{pick(p, "name")}</span>
                      <span className="text-sm font-black text-amber-600">{formatPrice(p.price)}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}

            {/* Button to open the full governorate page */}
            <Link
              to={`/governorate/${gov.id}`}
              className="mt-6 block rounded-full py-3 text-center font-black text-white transition hover:opacity-90"
              style={{ backgroundColor: gov.theme.primary }}
            >
              {t("exploreGovernorate")} {isAr ? "←" : "→"}
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
