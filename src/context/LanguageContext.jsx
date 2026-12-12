/*
  LanguageContext.jsx — current language (Arabic/English) and the t and pick translation helpers.
*/
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "../i18n.js";

const LanguageContext = createContext(null);
const STORAGE_KEY = "hekaya-lang";

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || "ar";
    } catch {
      return "ar";
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title =
      lang === "ar"
        ? "من كل محافظة حكاية | منتجات المحافظات المصرية"
        : "Every Governorate Has a Story | Egyptian Governorate Products";
  }, [lang]);

  const value = useMemo(() => {
    const dict = translations[lang];
    const t = (key, ...args) => {
      const val = dict[key] ?? translations.ar[key] ?? key;
      return typeof val === "function" ? val(...args) : val;
    };
    // Pick the right field from bilingual data: pick(gov, "name")
    const pick = (obj, field) => {
      if (!obj) return "";
      if (lang === "en") return obj[`${field}En`] ?? obj[field] ?? "";
      return obj[field] ?? "";
    };
    const formatPrice = (n) =>
      lang === "ar" ? `${n.toLocaleString("ar-EG")} ج.م` : `EGP ${n.toLocaleString("en-US")}`;
    return { lang, setLang, t, pick, formatPrice, isAr: lang === "ar", dir: lang === "ar" ? "rtl" : "ltr" };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
