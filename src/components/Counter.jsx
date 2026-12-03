import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap.js";

/* عدّاد أرقام متحرك (حركة الريفرنس) */
export default function Counter({ value, className = "" }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (!ref.current) return undefined;
    if (prefersReducedMotion()) { ref.current.textContent = value; return undefined; }
    const tween = gsap.fromTo(ref.current, { innerText: 0 }, {
      innerText: value, duration: 1.5, ease: "power2.out", snap: { innerText: 1 },
      scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
    });
    return () => tween.kill();
  }, [value]);
  return <span ref={ref} className={className}>0</span>;
}
