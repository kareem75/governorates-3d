import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap.js";

/* عنوان بيطلع كلمة كلمة (حركة الريفرنس) — تقسيم بالكلمات عشان الحروف العربية متتفكش */
export default function WordReveal({ text, className = "", as: Tag = "h2", delay = 0 }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !ref.current) return undefined;
    const words = ref.current.querySelectorAll(".wr-word");
    const tween = gsap.fromTo(words, { yPercent: 115 }, {
      yPercent: 0, duration: 0.85, stagger: 0.09, delay, ease: "power4.out",
      scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
    });
    return () => tween.kill();
  }, [text, delay]);
  return (
    <Tag ref={ref} className={className}>
      {String(text).split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <span className="wr-word inline-block will-change-transform">{w}{i < String(text).split(" ").length - 1 ? "\u00A0" : ""}</span>
        </span>
      ))}
    </Tag>
  );
}
