import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { gsap, prefersReducedMotion } from "../lib/gsap.js";
import GlobalSearch from "./GlobalSearch.jsx";

/* هيدر عائم زجاجي — تصميم جديد */
export default function Header() {
  const { count } = useCart();
  const { count: favCount } = useFavorites();
  const { t, lang, setLang } = useLanguage();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const panelRef = useRef(null);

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

  useEffect(() => setMenuOpen(false), [pathname]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    if (prefersReducedMotion()) { gsap.set(panel, { height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }); return undefined; }
    if (menuOpen) {
      gsap.fromTo(panel, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.45, ease: "power3.out" });
      gsap.fromTo(panel.querySelectorAll(".m-link"), { y: 16, opacity: 0, rotateX: -30 }, { y: 0, opacity: 1, rotateX: 0, duration: 0.4, stagger: 0.05, delay: 0.08, ease: "power2.out" });
    } else {
      gsap.to(panel, { height: 0, opacity: 0, duration: 0.3, ease: "power2.in" });
    }
    return undefined;
  }, [menuOpen]);

  const navCls = ({ isActive }) =>
    `px-3.5 py-2 rounded-full text-[13px] font-bold transition-all ${isActive ? "text-[#241503] shadow-[0_8px_22px_-8px_rgb(255_138_61/0.8)]" : "text-mist-soft hover:text-mist hover:bg-white/8"}`;
  const activeStyle = ({ isActive }) => (isActive ? { background: "linear-gradient(92deg,#f5c451,#ff8a3d)" } : undefined);

  const iconBtn = "relative flex items-center justify-center w-10 h-10 rounded-full glass text-mist hover:border-gold/60 transition cursor-pointer";

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-3">
      <div className="max-w-7xl mx-auto glass-strong rounded-[1.6rem] shadow-card">
        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5">
          <Link to="/" className="flex items-center gap-2 min-w-0">
            <span className="text-2xl sm:text-3xl leading-none gold-text animate-floaty">𓂀</span>
            <span className="font-display text-base sm:text-xl font-bold truncate">
              {t("siteNameA")} <em className="not-italic gold-text">{t("siteNameB")}</em>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5 mx-auto">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={navCls} style={activeStyle}>{l.label}</NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 ms-auto xl:ms-0 shrink-0">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label={t("searchTitle")} className={iconBtn}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            </button>
            <Link to="/favorites" aria-label={t("navFavorites")} className={`${iconBtn} hidden sm:flex`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
              {favCount > 0 && <span className="absolute -top-1.5 -end-1.5 bg-terra text-white text-[10px] font-bold rounded-full min-w-4.5 h-4.5 flex items-center justify-center px-1">{favCount}</span>}
            </Link>
            <button onClick={() => setLang(lang === "ar" ? "en" : "ar")} className="rounded-full glass px-3 py-2 text-xs font-bold hover:border-gold/60 transition cursor-pointer" aria-label="Switch language">
              {lang === "ar" ? "English" : "عربي"}
            </button>
            <Link to="/login" className="text-sm font-bold hidden lg:block text-mist-soft hover:text-gold-light transition">{t("login")}</Link>
            <Link to="/cart" aria-label={t("cart")} className={iconBtn}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
              {count > 0 && <span className="absolute -top-1.5 -end-1.5 bg-terra text-white text-[10px] font-bold rounded-full min-w-4.5 h-4.5 flex items-center justify-center px-1">{count}</span>}
            </Link>
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-label={t("menuLabel")} className={`${iconBtn} xl:hidden`}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? <><path d="M5 5l14 14" /><path d="M19 5L5 19" /></> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
              </svg>
            </button>
          </div>
        </div>

        <div ref={panelRef} className="xl:hidden overflow-hidden" style={{ height: 0, opacity: 0 }}>
          <nav className="px-4 pb-5 pt-1 grid grid-cols-2 gap-2 perspective-1200">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `m-link block rounded-2xl px-4 py-3 text-sm font-bold text-center transition ${isActive ? "text-[#241503]" : "glass text-mist"}`} style={activeStyle}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/login" className="m-link col-span-2 text-center rounded-full px-4 py-3 text-sm font-extrabold text-[#241503]" style={{ background: "linear-gradient(92deg,#f5c451,#ff8a3d)" }}>{t("login")}</Link>
          </nav>
        </div>
      </div>
      {searchOpen && <GlobalSearch onClose={() => setSearchOpen(false)} />}
    </header>
  );
}
