/*
  ShareButtons.jsx — share buttons (WhatsApp / Facebook / copy link).
*/
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";

/* Share buttons: WhatsApp / Facebook / copy link */
export default function ShareButtons({ title }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const text = encodeURIComponent(title || "");
  const encodedUrl = encodeURIComponent(url);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  const btn = "inline-flex items-center gap-1.5 rounded-full border-2 border-gold/60 bg-cream text-terra text-xs font-bold px-3.5 py-1.5 hover:bg-sand-dark transition cursor-pointer";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-bold text-ink">{t("shareBtn")}:</span>
      <a className={btn} href={`https://wa.me/?text=${text}%20${encodedUrl}`} target="_blank" rel="noreferrer">{t("shareWhatsApp")}</a>
      <a className={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noreferrer">{t("shareFacebook")}</a>
      <button type="button" className={btn} onClick={copy}>{copied ? t("shareCopied") : t("shareCopy")}</button>
    </div>
  );
}
