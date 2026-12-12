import { useEffect, useId, useMemo, useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getProduct } from "../data.js";
import { nameToSigns, signsToString } from "../lib/hieroglyphs.js";

/* ============================================================
   Hieroglyph tool: type your name → converted to hieroglyphic signs
   in a royal cartouche on papyrus; download as an image or order as a product
   ============================================================ */
const PAPYRUS_ID = "custom-hieroglyph-papyrus"; // Papyrus product in the shop
const MAX_LEN = 24; // Max name length

/* Draw the papyrus card on a canvas for PNG download */
function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawPapyrusCard({ name, signsStr, caption, siteName }) {
  const W = 1200;
  const H = 800;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Papyrus background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#eedcae");
  bg.addColorStop(0.5, "#e6cf95");
  bg.addColorStop(1, "#dcbf7d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Crossed fibers
  ctx.strokeStyle = "rgba(160,120,60,0.10)";
  ctx.lineWidth = 1;
  for (let y = 0; y < H; y += 7) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(160,120,60,0.07)";
  for (let x = 0; x < W; x += 9) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  // Natural spots
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(120,84,32,${0.04 + Math.random() * 0.09})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 2.5, 1 + Math.random() * 2.5);
  }
  // Edge shading
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95);
  vig.addColorStop(0, "rgba(120,80,30,0)");
  vig.addColorStop(1, "rgba(120,80,30,0.28)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // Double border
  ctx.strokeStyle = "rgba(143,78,19,0.55)";
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, W - 52, H - 52);
  ctx.strokeStyle = "rgba(143,78,19,0.3)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 40, W - 80, H - 80);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Eye of Horus at the top of the card
  ctx.font = '72px "Noto Sans Egyptian Hieroglyphs"';
  ctx.fillStyle = "rgba(143,78,19,0.75)";
  ctx.fillText("\u{13080}", W / 2, 118);

  // Measure signs to size the font and cartouche
  let fontSize = 170;
  ctx.font = `${fontSize}px "Noto Sans Egyptian Hieroglyphs"`;
  const maxTextW = 940;
  const measured = ctx.measureText(signsStr).width;
  if (measured > maxTextW) {
    fontSize = Math.floor((fontSize * maxTextW) / measured);
    ctx.font = `${fontSize}px "Noto Sans Egyptian Hieroglyphs"`;
  }
  const textW = ctx.measureText(signsStr).width;
  const cartW = Math.min(W - 140, textW + 170);
  const cartH = 240;
  const cartX = (W - cartW) / 2;
  const cartY = 205;

  // Royal cartouche
  ctx.fillStyle = "rgba(243,227,179,0.45)";
  roundRectPath(ctx, cartX, cartY, cartW, cartH, cartH / 2);
  ctx.fill();
  ctx.strokeStyle = "#8f4e13";
  ctx.lineWidth = 8;
  roundRectPath(ctx, cartX, cartY, cartW, cartH, cartH / 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(143,78,19,0.45)";
  ctx.lineWidth = 2.5;
  roundRectPath(ctx, cartX + 13, cartY + 13, cartW - 26, cartH - 26, (cartH - 26) / 2);
  ctx.stroke();
  // Cartouche bottom bar
  ctx.fillStyle = "#8f4e13";
  roundRectPath(ctx, W / 2 - 55, cartY + cartH + 12, 110, 12, 6);
  ctx.fill();

  // Hieroglyphic signs
  ctx.fillStyle = "#6f3f0e";
  ctx.fillText(signsStr, W / 2, cartY + cartH / 2 + 6);

  // Name in Amiri font
  ctx.font = "700 76px Amiri";
  ctx.fillStyle = "#2b2118";
  ctx.fillText(name, W / 2, 545);

  // Short caption
  ctx.font = "600 34px Cairo";
  ctx.fillStyle = "#5a4a38";
  ctx.fillText(caption, W / 2, 612);

  // Site name at the bottom of the card
  ctx.font = "700 38px Amiri";
  ctx.fillStyle = "#8f4e13";
  ctx.fillText(siteName, W / 2, 712);

  return canvas;
}

/* A single hieroglyphic sign: animates in when rendered,
   each sign delayed slightly after the previous one (staggered reveal) */
function HieroSign({ sign, delay }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setShown(true), delay);
    return () => clearTimeout(id);
  }, [delay]);
  return (
    <span className={`font-hiero text-5xl sm:text-6xl leading-none text-[#6f3f0e] motion-safe:transition-all motion-safe:duration-300 ${shown ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-50"}`}>
      {sign}
    </span>
  );
}

export default function HieroglyphTool() {
  const { t, formatPrice, isAr } = useLanguage();
  const { addItem } = useCart();
  const inputId = useId();
  const [name, setName] = useState(""); // Name typed by the user
  const [added, setAdded] = useState(false); // Added to cart? (temporary message)
  const [copied, setCopied] = useState(false); // Link copied? (temporary message)

  // ===== Convert name to signs =====
  // With no name, show a faded example name (Kareem)
  const product = getProduct(PAPYRUS_ID);
  const exampleName = isAr ? "كريم" : "Kareem";
  const trimmed = name.trim();
  const signs = useMemo(() => nameToSigns(trimmed), [trimmed]);
  const hasName = signs.length > 0;
  const displayName = hasName ? trimmed : exampleName;
  const displaySigns = useMemo(
    () => (hasName ? signs : nameToSigns(exampleName)),
    [hasName, signs, exampleName]
  );

  // ===== Download the papyrus as a PNG image =====
  const handleDownload = async () => {
    if (!hasName) return;
    try {
      await document.fonts.load('170px "Noto Sans Egyptian Hieroglyphs"');
      await document.fonts.load("700 76px Amiri");
      await document.fonts.load("600 34px Cairo");
    } catch {
      /* Fonts may already be loaded */
    }
    const canvas = drawPapyrusCard({
      name: displayName,
      signsStr: signsToString(signs),
      caption: t("hieroCaption"),
      siteName: t("siteName"),
    });
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hieroglyph-${displayName}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }, "image/png");
  };

  // ===== Order the papyrus: add the papyrus product to the cart with the typed name =====
  const handleOrder = () => {
    if (!hasName || !product) return;
    addItem(product, 1, displayName);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  // ===== Share the tool (or copy the link if sharing is unavailable) =====
  const handleShare = async () => {
    if (!hasName) return;
    const url = `${window.location.origin}${import.meta.env.BASE_URL}hieroglyph`;
    const text = t("hieroShareText", displayName);
    if (navigator.share) {
      try {
        await navigator.share({ title: t("hieroTitle"), text, url });
        return;
      } catch {
        /* User cancelled sharing */
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard unavailable */
    }
  };

  const btnDisabled = "disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:translate-y-0";

  return (
    <div>
      {/* ===== Name input field ===== */}
      <div className="max-w-md mx-auto mb-7">
        <label className="field-label text-center" htmlFor={inputId}>
          {t("hieroInputLabel")}
        </label>
        <input
          id={inputId}
          className="field-input text-center text-xl font-bold"
          value={name}
          onChange={(e) => setName(e.target.value.slice(0, MAX_LEN))}
          placeholder={t("hieroPlaceholder")}
          maxLength={MAX_LEN}
          autoComplete="off"
        />
      </div>

      {/* Papyrus card and royal cartouche */}
      <div className="papyrus-card relative rounded-3xl px-4 py-8 sm:px-8 text-center overflow-hidden">
        {!hasName && (
          <span className="absolute top-3 start-3 bg-terra text-cream text-xs font-bold px-3 py-1 rounded-full shadow-card">
            {t("hieroExample")}
          </span>
        )}
        <div className="font-hiero text-4xl leading-none text-[#8f4e13]/70 mb-4" aria-hidden="true">
          {"\u{13080}"}
        </div>

        <div className="relative inline-block max-w-full">
          <div className="relative border-[3px] border-[#8f4e13] rounded-full px-6 py-4 sm:px-10 sm:py-5 bg-[#f3e3b3]/40 shadow-[inset_0_0_0_2px_rgba(143,78,19,0.25)]">
            <div
              dir="ltr"
              className={`flex flex-wrap items-center justify-center gap-x-1 ${hasName ? "" : "opacity-45"}`}
              aria-label={signsToString(displaySigns)}
            >
              {displaySigns.map((s, i) => (
                <HieroSign key={i} sign={s.sign} delay={i * 70} />
              ))}
            </div>
          </div>
          <div className="mx-auto mt-1.5 h-[6px] w-16 rounded-full bg-[#8f4e13]" aria-hidden="true" />
        </div>

        <div className="font-display text-3xl sm:text-4xl font-bold text-ink mt-4">{displayName}</div>
        <p className="text-ink-soft font-semibold mt-1">{t("hieroCaption")}</p>

        {/* Letter-by-letter sign breakdown */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mt-5" dir="ltr">
          {displaySigns.map((s, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 bg-cream/70 border border-[#c8a45c]/50 rounded-lg px-2 py-0.5 text-sm font-bold text-ink"
            >
              {s.char}
              <span className="font-hiero text-lg leading-none text-[#8f4e13]">{s.sign}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
        <button type="button" className={`btn btn-primary btn-lg ${btnDisabled}`} onClick={handleDownload} disabled={!hasName}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          {t("hieroDownload")}
        </button>
        <button type="button" className={`btn btn-outline btn-lg ${btnDisabled}`} onClick={handleOrder} disabled={!hasName}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {added ? t("added") : `${t("hieroOrder")} · ${product ? formatPrice(product.price) : ""}`}
        </button>
        <button type="button" className={`btn btn-outline btn-lg ${btnDisabled}`} onClick={handleShare} disabled={!hasName}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          {copied ? t("linkCopied") : t("hieroShare")}
        </button>
      </div>

      <p className="text-center text-ink-soft text-sm mt-4">{t("hieroNote")}</p>
    </div>
  );
}
