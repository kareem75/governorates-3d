import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap.js";

/* كشف ثلاثي الأبعاد عند التمرير */
export default function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !ref.current) {
      if (ref.current) ref.current.classList.remove("reveal-3d");
      return undefined;
    }
    const tween = gsap.to(ref.current, {
      opacity: 1, y: 0, rotateX: 0, duration: 0.9, delay: delay / 1000, ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 88%" },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [delay]);
  return <Tag ref={ref} className={`reveal-3d ${className}`}>{children}</Tag>;
}
