import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { gsap, prefersReducedMotion } from "../lib/gsap.js";
import { pageGuide, tourSteps, quickQuestions, answerQuestion } from "../lib/guideData.js";
import HieroglyphTool from "./HieroglyphTool.jsx";

/* ============================================================
   المرشد المساعد — يمشي مع المستخدم في كل صفحة ويشرحله الموقع
   تطوير للروبوت الفرعوني العائم: جولة تعريفية + شرح كل صفحة
   + أسئلة وشات من بيانات الموقع + أداة الهيروغليفي في تبويب
   ============================================================ */

function RobotIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-11 h-11" aria-hidden="true">
      <defs>
        <clipPath id="guide-nemes-clip">
          <path d="M32 4 C46 4 53 15 53 29 L55 53 C55 56.5 52 58.5 48.5 57.5 L15.5 57.5 C12 58.5 9 56.5 9 53 L11 29 C11 15 18 4 32 4 Z" />
        </clipPath>
      </defs>
      <path d="M32 4 C46 4 53 15 53 29 L55 53 C55 56.5 52 58.5 48.5 57.5 L15.5 57.5 C12 58.5 9 56.5 9 53 L11 29 C11 15 18 4 32 4 Z" fill="#c08a3e" stroke="#2b2118" strokeWidth="1.6" />
      <g clipPath="url(#guide-nemes-clip)" fill="#1d6fa5">
        <rect x="6" y="11" width="52" height="4.2" />
        <rect x="6" y="19.5" width="52" height="4.2" />
        <rect x="6" y="28" width="52" height="4.2" />
        <rect x="6" y="36.5" width="52" height="4.2" />
        <rect x="6" y="45" width="52" height="4.2" />
        <rect x="6" y="53.5" width="52" height="4.2" />
      </g>
      <circle cx="18.5" cy="31" r="2.6" fill="#e3c07f" stroke="#2b2118" strokeWidth="1.3" />
      <circle cx="45.5" cy="31" r="2.6" fill="#e3c07f" stroke="#2b2118" strokeWidth="1.3" />
      <rect x="20" y="19" width="24" height="24" rx="7" fill="#fdfaf3" stroke="#2b2118" strokeWidth="1.6" />
      <rect x="19" y="15" width="26" height="5.5" rx="2.75" fill="#c08a3e" stroke="#2b2118" strokeWidth="1.2" />
      <circle cx="32" cy="12.5" r="3.1" fill="#e3c07f" stroke="#2b2118" strokeWidth="1.2" />
      <circle cx="32" cy="12.5" r="1.2" fill="#8f4e13" />
      <circle cx="26.5" cy="29" r="2.7" fill="#1f5f5b" />
      <circle cx="37.5" cy="29" r="2.7" fill="#1f5f5b" />
      <circle cx="27.4" cy="28.1" r="0.9" fill="#ffffff" />
      <circle cx="38.4" cy="28.1" r="0.9" fill="#ffffff" />
      <ellipse cx="23.2" cy="34.6" rx="2.2" ry="1.4" fill="#e89a72" opacity="0.55" />
      <ellipse cx="40.8" cy="34.6" rx="2.2" ry="1.4" fill="#e89a72" opacity="0.55" />
      <path d="M28 36.5 Q32 39.6 36 36.5" fill="none" stroke="#2b2118" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="25" y="44.5" width="14" height="4.2" rx="2.1" fill="#c08a3e" stroke="#2b2118" strokeWidth="1.2" />
    </svg>
  );
}

const ENABLED_KEY = "hekaya-guide-enabled";
const TOUR_KEY = "hekaya-guide-tour-seen";

function parseParams(pathname) {
  const lm = pathname.match(/^\/governorate\/([^/]+)\/landmark\/([^/]+)/);
  if (lm) return { govId: lm[1], landmarkId: lm[2] };
  const gov = pathname.match(/^\/governorate\/([^/]+)/);
  if (gov) return { id: gov[1] };
  const prod = pathname.match(/^\/product\/([^/]+)/);
  if (prod) return { id: prod[1] };
  return {};
}

export default function GuideAssistant() {
  const { t, pick, formatPrice, isAr } = useLanguage();
  const { count: cartCount } = useCart();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem(ENABLED_KEY) !== "off"; } catch { return true; }
  });
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("guide");
  const [tourStep, setTourStep] = useState(-1);
  const [showBubble, setShowBubble] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const btnRef = useRef(null);
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const chatEndRef = useRef(null);

  const guide = useMemo(() => pageGuide(pathname, parseParams(pathname)), [pathname]);
  const touring = tourStep >= 0;

  // طفو الزر
  useEffect(() => {
    if (!enabled || prefersReducedMotion() || !btnRef.current) return undefined;
    const tween = gsap.to(btnRef.current, { y: -7, duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
    return () => tween.kill();
  }, [enabled]);

  // فقاعة أول زيارة
  useEffect(() => {
    if (!enabled) return undefined;
    let seen = false;
    try { seen = localStorage.getItem(TOUR_KEY) === "1"; } catch { /* ignore */ }
    if (seen) return undefined;
    const id = setTimeout(() => setShowBubble(true), 1800);
    return () => clearTimeout(id);
  }, [enabled]);

  // فتح/قفل اللوحة
  useEffect(() => {
    if (!open) return undefined;
    if (!prefersReducedMotion()) {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out" });
      gsap.fromTo(panelRef.current, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", clearProps: "transform" });
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") handleClose(); };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, tab]);

  const markTourSeen = () => { try { localStorage.setItem(TOUR_KEY, "1"); } catch { /* ignore */ } };

  const handleClose = () => {
    if (prefersReducedMotion() || !panelRef.current) { setOpen(false); return; }
    gsap.to(panelRef.current, { y: 50, opacity: 0, duration: 0.22, ease: "power2.in" });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.22, ease: "power1.in", onComplete: () => setOpen(false) });
  };

  const openPanel = (which = "guide") => {
    setTab(which);
    setShowBubble(false);
    setOpen(true);
  };

  const startTour = () => {
    setShowBubble(false);
    setTab("guide");
    setTourStep(0);
    setOpen(true);
    navigate(tourSteps[0].to);
  };

  const tourNext = () => {
    const next = tourStep + 1;
    if (next >= tourSteps.length) {
      setTourStep(-1);
      markTourSeen();
      return;
    }
    setTourStep(next);
    navigate(tourSteps[next].to);
  };

  const endTour = () => { setTourStep(-1); markTourSeen(); };

  const disableGuide = () => {
    setEnabled(false);
    setOpen(false);
    setShowBubble(false);
    try { localStorage.setItem(ENABLED_KEY, "off"); } catch { /* ignore */ }
  };

  const enableGuide = () => {
    setEnabled(true);
    try { localStorage.setItem(ENABLED_KEY, "on"); } catch { /* ignore */ }
  };

  const ask = (raw) => {
    const text = String(raw || "").trim();
    if (!text) return;
    const answer = answerQuestion(text, { pick, formatPrice, isAr });
    setMessages((m) => [...m, { from: "user", text }, { from: "guide", ...answer }]);
    setInput("");
    if (answer.to) {
      setTimeout(() => { navigate(answer.to); }, 600);
    }
  };

  const goTo = (to) => { navigate(to); };

  if (!enabled) {
    return (
      <button
        type="button"
        onClick={enableGuide}
        className="fixed bottom-5 end-5 z-50 w-11 h-11 rounded-full bg-ink text-gold-light ring-2 ring-gold shadow-lift flex items-center justify-center cursor-pointer text-lg"
        aria-label={t("guideShow")}
        title={t("guideShow")}
      >
        𓂀
      </button>
    );
  }

  const tabs = [
    { id: "guide", label: t("guideTabGuide") },
    { id: "ask", label: t("guideTabAsk") },
    { id: "hiero", label: t("navHieroglyph") },
  ];

  return (
    <>
      {/* الزر العائم + فقاعة أول زيارة */}
      <div className="fixed bottom-5 end-5 z-50">
        {showBubble && !open && (
          <div className="absolute bottom-full mb-3 end-0 w-64 bg-cream border-2 border-gold rounded-3xl shadow-lift p-4 text-start">
            <p className="font-bold text-ink text-sm leading-relaxed">{t("guideBubble")}</p>
            <div className="flex gap-2 mt-3">
              <button type="button" onClick={startTour} className="flex-1 rounded-full bg-terra text-cream text-sm font-bold px-3 py-2 cursor-pointer hover:bg-terra-dark transition">
                {t("guideStartTour")}
              </button>
              <button type="button" onClick={() => { setShowBubble(false); markTourSeen(); }} className="rounded-full border-2 border-gold text-terra text-sm font-bold px-3 py-2 cursor-pointer hover:bg-sand transition">
                {t("guideLater")}
              </button>
            </div>
          </div>
        )}
        <div className="group relative">
          <span className="robot-ping absolute inset-0 rounded-full bg-gold/50 pointer-events-none" aria-hidden="true" />
          <span className="absolute bottom-full mb-3 end-0 whitespace-nowrap bg-ink text-cream text-xs font-bold px-3 py-1.5 rounded-full shadow-lift opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition pointer-events-none" role="tooltip">
            {t("guideName")}
          </span>
          <button
            ref={btnRef}
            type="button"
            onClick={() => openPanel("guide")}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-label={t("guideName")}
            title={t("guideName")}
            className="relative w-16 h-16 rounded-full bg-gradient-to-br from-nile to-ink ring-2 ring-gold shadow-lift flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
          >
            <RobotIcon />
          </button>
        </div>
      </div>

      {/* لوحة المرشد */}
      {open && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[60] bg-ink/55 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-6"
          onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t("guideName")}
            className="bg-sand w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-lift"
          >
            <div className="sticky top-0 bg-sand/95 backdrop-blur px-6 py-4 border-b border-gold/40 z-10">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-bold flex items-center gap-2">
                  <span className="text-terra text-2xl leading-none" aria-hidden="true">𓂀</span>
                  {t("guideName")}
                </h3>
                <button ref={closeRef} type="button" onClick={handleClose} aria-label={t("hieroClose")} className="w-9 h-9 rounded-full bg-cream border border-sand-dark text-ink font-bold flex items-center justify-center hover:bg-sand-dark transition cursor-pointer shrink-0">
                  ✕
                </button>
              </div>
              <div className="flex gap-2 mt-3" role="tablist">
                {tabs.map((tb) => (
                  <button
                    key={tb.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === tb.id}
                    onClick={() => setTab(tb.id)}
                    className={`rounded-full px-4 py-1.5 text-sm font-bold cursor-pointer transition ${tab === tb.id ? "bg-terra text-cream" : "bg-cream border border-gold/50 text-terra hover:bg-sand-dark"}`}
                  >
                    {tb.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {tab === "guide" && (
                <div className="space-y-5">
                  {touring ? (
                    <div className="bg-cream border-2 border-gold rounded-3xl p-5">
                      <div className="text-xs font-bold text-terra" dir="ltr">{tourStep + 1} / {tourSteps.length}</div>
                      <h4 className="font-display text-xl font-bold mt-1">{pick(tourSteps[tourStep], "title")}</h4>
                      <p className="text-ink-soft leading-relaxed mt-2">{pick(tourSteps[tourStep], "text")}</p>
                      <div className="flex gap-2 mt-4">
                        <button type="button" onClick={tourNext} className="flex-1 rounded-full bg-terra text-cream font-bold px-4 py-2.5 cursor-pointer hover:bg-terra-dark transition">
                          {tourStep === tourSteps.length - 1 ? t("guideTourFinish") : t("guideTourNext")}
                        </button>
                        <button type="button" onClick={endTour} className="rounded-full border-2 border-gold text-terra font-bold px-4 py-2.5 cursor-pointer hover:bg-sand transition">
                          {t("guideTourSkip")}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="bg-cream border-2 border-gold/60 rounded-3xl p-5">
                        <h4 className="font-display text-xl font-bold">{pick(guide, "title")}</h4>
                        <p className="text-ink-soft leading-relaxed mt-2">{pick(guide, "text")}</p>
                        {cartCount > 0 && pathname !== "/cart" && (
                          <p className="text-sm font-bold text-terra mt-3">{t("guideCartHint", cartCount)}</p>
                        )}
                        <div className="flex flex-wrap gap-2 mt-4">
                          {guide.next.map((n) => (
                            <button key={n.to + n.labelEn} type="button" onClick={() => goTo(n.to)} className="rounded-full bg-nile text-cream text-sm font-bold px-4 py-2 cursor-pointer hover:opacity-90 transition">
                              {pick(n, "label")}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button type="button" onClick={startTour} className="w-full rounded-full bg-terra text-cream font-bold px-4 py-3 cursor-pointer hover:bg-terra-dark transition">
                        {t("guideStartTour")}
                      </button>
                      <button type="button" onClick={() => setTab("ask")} className="w-full rounded-full border-2 border-gold text-terra font-bold px-4 py-3 cursor-pointer hover:bg-cream transition">
                        {t("guideAskMe")}
                      </button>
                      <button type="button" onClick={disableGuide} className="w-full text-ink-soft text-sm font-bold py-1 cursor-pointer hover:text-terra transition">
                        {t("guideHide")}
                      </button>
                    </>
                  )}
                </div>
              )}

              {tab === "ask" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {quickQuestions.map((q) => (
                      <button key={q.q} type="button" onClick={() => ask(isAr ? q.q : q.labelEn)} className="rounded-full bg-cream border border-gold/60 text-terra text-xs sm:text-sm font-bold px-3 py-1.5 cursor-pointer hover:bg-sand-dark transition">
                        {pick(q, "label")}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3 min-h-40">
                    {messages.length === 0 && (
                      <p className="text-ink-soft text-sm leading-relaxed">{t("guideAskHint")}</p>
                    )}
                    {messages.map((m, i) => (
                      <div key={i} className={m.from === "user" ? "flex justify-start" : "flex justify-end"}>
                        <div className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-relaxed ${m.from === "user" ? "bg-nile text-cream rounded-ss-md" : "bg-cream border border-gold/50 text-ink rounded-se-md"}`}>
                          <p>{m.text}</p>
                          {m.links && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {m.links.map((l) => (
                                <Link key={l.to + l.label} to={l.to} onClick={() => setOpen(false)} className="rounded-full bg-terra text-cream text-xs font-bold px-3 py-1 hover:bg-terra-dark transition">
                                  {l.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>

                  <form
                    onSubmit={(e) => { e.preventDefault(); ask(input); }}
                    className="flex gap-2 sticky bottom-0 bg-sand py-2"
                  >
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={t("guideInputPlaceholder")}
                      aria-label={t("guideInputPlaceholder")}
                      className="flex-1 rounded-full border-2 border-gold/60 bg-cream px-4 py-2.5 text-sm outline-none focus:border-terra"
                    />
                    <button type="submit" className="rounded-full bg-terra text-cream font-bold px-5 py-2.5 cursor-pointer hover:bg-terra-dark transition shrink-0">
                      {t("guideSend")}
                    </button>
                  </form>
                </div>
              )}

              {tab === "hiero" && <HieroglyphTool />}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
