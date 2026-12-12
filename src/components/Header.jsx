import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import GlobalSearch from "./GlobalSearch.jsx";

/* ============================================================
   Floating top header
   - Logo + nav links (large screens)
   - Buttons: search / favorites / language / login / cart
   - Mobile menu toggled with useState,
     animated with Tailwind transition classes (no library)
   ============================================================ */
export default function Header() {
  // ===== Data and state =====
  const { count } = useCart(); // Cart item count (badge)
  const { count: favCount } = useFavorites(); // Favorites count (badge)
  const { t, lang, setLang } = useLanguage(); // Translations and current language
  const { pathname } = useLocation(); // Current page
  const [menuOpen, setMenuOpen] = useState(false); // Mobile menu open?
  const [searchOpen, setSearchOpen] = useState(false); // Search dialog open?

  // Nav links
  const links = [
    { to: "/", label: t("navHome"), end: true },
    { to: "/map", label: t("navMap") },
    { to: "/shop", label: t("navShop") },
    { to: "/crafts", label: t("navCrafts") },
    { to: "/artisans", label: t("navArtisans") },
    { to: "/stories", label: t("navStories") },
    { to: "/experiences", label: t("navExperiences") },
    { to: "/favorites", label: t("navFavorites") },
  ];

  // Close the mobile menu on page change
  useEffect(() => setMenuOpen(false), [pathname]);

  // ===== Reusable styles =====
  // Nav link: active page gets a Nubian gradient (gold → pink)
  const navCls = ({ isActive }) =>
    `px-2.5 2xl:px-3.5 py-2 rounded-full text-[12px] 2xl:text-[13px] font-bold whitespace-nowrap transition-all ${isActive ? "text-[#FFFFFF] shadow-[0_8px_22px_-8px_rgb(255_138_61/0.8)]" : "text-mist-soft hover:text-mist hover:bg-white/8"}`;
  const activeStyle = ({ isActive }) => (isActive ? { background: "linear-gradient(92deg,#E8A317,#E85D8A)" } : undefined);

  // Round icon button (search / favorites / cart / menu)
  const iconBtn = "relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full glass text-mist hover:border-gold/60 transition cursor-pointer";

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-3">
      <div className="max-w-7xl mx-auto glass-strong rounded-[1.6rem] shadow-card">
        <div className="flex items-center gap-1.5 sm:gap-3 px-2.5 sm:px-4 py-2.5">
          {/* ===== Logo and site name ===== */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl sm:text-3xl leading-none gold-text animate-floaty">𓂀</span>
            <span className="font-display text-sm sm:text-xl font-bold whitespace-nowrap">
              <span className="hidden min-[420px]:inline">{t("siteNameA")} </span> <em className="not-italic gold-text">{t("siteNameB")}</em>
            </span>
          </Link>

          {/* ===== Nav links (large screens only) ===== */}
          <nav className="hidden xl:flex items-center gap-0.5 mx-auto">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={navCls} style={activeStyle}>{l.label}</NavLink>
            ))}
          </nav>

          {/* ===== Right-side buttons ===== */}
          <div className="flex items-center gap-1.5 sm:gap-2 ms-auto xl:ms-0 shrink-0">
            {/* Search button */}
            <button type="button" onClick={() => setSearchOpen(true)} aria-label={t("searchTitle")} className={iconBtn}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            </button>

            {/* Favorites button + count badge */}
            <Link to="/favorites" aria-label={t("navFavorites")} className={`${iconBtn} hidden sm:flex`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
              {favCount > 0 && <span className="absolute -top-1.5 -end-1.5 bg-terra text-white text-[10px] font-bold rounded-full min-w-4.5 h-4.5 flex items-center justify-center px-1">{favCount}</span>}
            </Link>

            {/* Arabic / English language toggle */}
            <button onClick={() => setLang(lang === "ar" ? "en" : "ar")} className="rounded-full glass px-2.5 sm:px-3 py-2 text-xs font-bold hover:border-gold/60 transition cursor-pointer" aria-label="Switch language">
              {lang === "ar" ? "English" : "عربي"}
            </button>

            {/* Login link */}
            <Link to="/login" className="text-sm font-bold hidden lg:block text-mist-soft hover:text-gold-light transition">{t("login")}</Link>

            {/* Cart button + count badge */}
            <Link to="/cart" aria-label={t("cart")} className={iconBtn}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
              {count > 0 && <span className="absolute -top-1.5 -end-1.5 bg-terra text-white text-[10px] font-bold rounded-full min-w-4.5 h-4.5 flex items-center justify-center px-1">{count}</span>}
            </Link>

            {/* Mobile menu toggle button */}
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-label={t("menuLabel")} className={`${iconBtn} xl:hidden`}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? <><path d="M5 5l14 14" /><path d="M19 5L5 19" /></> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
              </svg>
            </button>
          </div>
        </div>

        {/* ===== Mobile menu =====
            Animation trick: grid-rows 0fr → 1fr with transition,
            so the menu opens/closes smoothly without JS height math */}
        <div className={`xl:hidden grid motion-safe:transition-all motion-safe:duration-300 ${menuOpen ? "grid-rows-[1fr] opacity-100 visible" : "grid-rows-[0fr] opacity-0 invisible"}`}>
          <div className="overflow-hidden min-h-0">
            <nav className="px-4 pb-5 pt-1 grid grid-cols-2 gap-2">
              {links.map((l, i) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  // Each link appears slightly after the previous one (transitionDelay)
                  style={({ isActive }) => ({ ...activeStyle({ isActive }), transitionDelay: menuOpen ? `${i * 40}ms` : "0ms" })}
                  className={({ isActive }) => `block rounded-2xl px-4 py-3 text-sm font-bold text-center motion-safe:transition-all motion-safe:duration-300 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"} ${isActive ? "text-[#FFFFFF]" : "glass text-mist"}`}
                >
                  {l.label}
                </NavLink>
              ))}
              <Link to="/login" className="col-span-2 text-center rounded-full px-4 py-3 text-sm font-extrabold text-[#FFFFFF]" style={{ background: "linear-gradient(92deg,#E8A317,#E85D8A)" }}>{t("login")}</Link>
            </nav>
          </div>
        </div>
      </div>

      {/* ===== Global search dialog ===== */}
      {searchOpen && <GlobalSearch onClose={() => setSearchOpen(false)} />}
    </header>
  );
}
