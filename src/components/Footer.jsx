/*
  Footer.jsx — footer shown on every page: links + governorate names.
*/
import { Link } from "react-router-dom";
import { governorates } from "../data.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Footer() {
  const { t, pick } = useLanguage();
  const colTitle = "text-xs font-extrabold tracking-widest text-gold mb-4";
  const linkCls = "block text-sm text-mist-soft hover:text-gold-light transition py-1";
  return (
    <footer className="relative z-10 mt-24">
      <div className="neon-line max-w-6xl mx-auto" />
      <div className="max-w-7xl mx-auto px-4 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-3xl gold-text">𓂀</span>
            <span className="font-display text-xl font-bold">{t("siteNameA")} <em className="not-italic gold-text">{t("siteNameB")}</em></span>
          </div>
          <p className="text-sm text-mist-soft leading-relaxed">{t("footerAbout") || t("shopSub")}</p>
        </div>
        <div>
          <h4 className={colTitle}>{t("navMap")}</h4>
          {governorates.map((g) => (
            <Link key={g.id} to={`/governorate/${g.id}`} className={linkCls}>{pick(g, "name")}</Link>
          ))}
        </div>
        <div>
          <h4 className={colTitle}>{t("browseShop")}</h4>
          <Link to="/shop" className={linkCls}>{t("navShop")}</Link>
          <Link to="/crafts" className={linkCls}>{t("navCrafts")}</Link>
          <Link to="/artisans" className={linkCls}>{t("navArtisans")}</Link>
          <Link to="/experiences" className={linkCls}>{t("navExperiences")}</Link>
          <Link to="/stories" className={linkCls}>{t("navStories")}</Link>
          <Link to="/hieroglyph" className={linkCls}>{t("navHieroglyph")}</Link>
        </div>
        <div>
          <h4 className={colTitle}>{t("navAbout")}</h4>
          <Link to="/about" className={linkCls}>{t("navAbout")}</Link>
          <Link to="/contact" className={linkCls}>{t("navContact")}</Link>
          <Link to="/faq" className={linkCls}>{t("navFaq")}</Link>
          <Link to="/favorites" className={linkCls}>{t("navFavorites")}</Link>
          <Link to="/cart" className={linkCls}>{t("cart")}</Link>
        </div>
      </div>
      <div className="text-center text-xs text-mist-soft/70 pb-8">© {new Date().getFullYear()} {t("siteNameA")} {t("siteNameB")}</div>
    </footer>
  );
}
