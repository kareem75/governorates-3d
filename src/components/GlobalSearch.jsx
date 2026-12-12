/*
  GlobalSearch.jsx — site-wide search (governorates, landmarks, products).
*/
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { governorates, products, crafts } from "../data.js";
import { artisans } from "../data-artisans.js";
import { useLanguage } from "../context/LanguageContext.jsx";

/* Global search — matches governorates, landmarks, products, crafts, and artisans */
export default function GlobalSearch({ onClose }) {
  const { t, pick } = useLanguage();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return null;
    const match = (...fields) => fields.join(" ").toLowerCase().includes(query);
    const govs = governorates.filter((g) => match(g.name, g.nameEn, g.brief, g.briefEn));
    const landmarks = governorates.flatMap((g) =>
      g.landmarks.filter((l) => match(l.name, l.nameEn, l.desc, l.descEn)).map((l) => ({ gov: g, lm: l }))
    );
    const prods = products.filter((p) => match(p.name, p.nameEn, p.description, p.descriptionEn));
    const craftList = Object.entries(crafts).flatMap(([govId, list]) =>
      list.filter((c) => match(c.name, c.nameEn)).map((c) => ({ ...c, governorateId: govId }))
    );
    const arts = artisans.filter((a) => match(a.name, a.nameEn, a.craft, a.craftEn));
    return { govs, landmarks, prods, craftList, arts };
  }, [q]);

  const total = results ? results.govs.length + results.landmarks.length + results.prods.length + results.craftList.length + results.arts.length : 0;

  const Group = ({ title, children }) => (
    <div className="mb-5">
      <h4 className="text-xs font-extrabold text-gold mb-2">{title}</h4>
      <div className="space-y-1">{children}</div>
    </div>
  );
  const Row = ({ to, img, label, sub }) => (
    <Link to={to} onClick={onClose} className="flex items-center gap-3 rounded-2xl px-3 py-2 hover:bg-sand-dark/60 transition">
      {img && <img src={img} alt="" className="w-12 h-10 rounded-lg object-cover shrink-0" loading="lazy" />}
      <span className="min-w-0">
        <span className="block text-sm font-bold text-ink leading-snug">{label}</span>
        {sub && <span className="block text-xs text-ink-soft truncate">{sub}</span>}
      </span>
    </Link>
  );

  return (
    <div className="fixed inset-0 z-[70] bg-ink/55 backdrop-blur-[2px] flex items-start justify-center p-4 pt-20" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-label={t("searchTitle")} className="bg-cream w-full max-w-xl rounded-3xl shadow-lift overflow-hidden">
        <div className="p-4 border-b border-gold/40 flex items-center gap-3">
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && total > 0) { /* first result */ } }}
            placeholder={t("searchGlobalPlaceholder")}
            className="field-input flex-1"
            type="search"
          />
          <button type="button" onClick={onClose} aria-label={t("hieroClose")} className="w-9 h-9 rounded-full bg-sand border border-sand-dark font-bold flex items-center justify-center cursor-pointer shrink-0">✕</button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-4">
          {!results && <p className="text-ink-soft text-sm">{t("searchGlobalPlaceholder")}</p>}
          {results && total === 0 && <p className="text-ink-soft text-sm font-bold">{t("searchNoResults")}</p>}
          {results && results.govs.length > 0 && (
            <Group title={t("searchGroupGovs")}>
              {results.govs.map((g) => <Row key={g.id} to={`/governorate/${g.id}`} img={g.image} label={pick(g, "name")} sub={pick(g, "brief")} />)}
            </Group>
          )}
          {results && results.landmarks.length > 0 && (
            <Group title={t("searchGroupLandmarks")}>
              {results.landmarks.map(({ gov, lm }) => <Row key={lm.id} to={`/governorate/${gov.id}/landmark/${lm.id}`} img={lm.image} label={pick(lm, "name")} sub={pick(gov, "name")} />)}
            </Group>
          )}
          {results && results.prods.length > 0 && (
            <Group title={t("searchGroupProducts")}>
              {results.prods.map((p) => <Row key={p.id} to={`/product/${p.id}`} img={p.image} label={pick(p, "name")} />)}
            </Group>
          )}
          {results && results.craftList.length > 0 && (
            <Group title={t("searchGroupCrafts")}>
              {results.craftList.map((c) => <Row key={c.id} to="/crafts" img={c.image} label={pick(c, "name")} />)}
            </Group>
          )}
          {results && results.arts.length > 0 && (
            <Group title={t("searchGroupArtisans")}>
              {results.arts.map((a) => <Row key={a.id} to={`/artisan/${a.id}`} img={a.image} label={pick(a, "name")} sub={pick(a, "craft")} />)}
            </Group>
          )}
        </div>
      </div>
    </div>
  );
}
