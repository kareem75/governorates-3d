/*
  NotFound.jsx — 404 page: link not found.
*/
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function NotFound() {
  const { t, isAr } = useLanguage();
  return (
    <section className="max-w-3xl mx-auto px-4 pt-44 pb-24 text-center">
      <span className="ghost-word block text-[10rem] leading-none" aria-hidden="true">404</span>
      <h1 className="mega-title text-4xl -mt-6">{isAr ? "الصفحة دي مش موجودة" : "This page does not exist"}</h1>
      <p className="text-mist-soft mt-3">{isAr ? "يمكن اتنقلت أو الرابط غلط — ارجع للرحلة وكمل من هناك." : "It may have moved or the link is wrong — head back to the journey."}</p>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <Link to="/" className="btn btn-primary btn-lg">{t("backHome")}</Link>
        <Link to="/map" className="btn btn-outline btn-lg">{t("navMap")}</Link>
      </div>
    </section>
  );
}
