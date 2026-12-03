import { useRef } from "react";

/* كارت يميل ثلاثي الأبعاد مع حركة المؤشر + لمعة */
export default function TiltCard({ children, className = "", max = 11 }) {
  const ref = useRef(null);
  const shineRef = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * max * 2}deg) rotateX(${(0.5 - py) * max * 2}deg) translateY(-4px)`;
    if (shineRef.current) {
      shineRef.current.style.background = `radial-gradient(520px circle at ${px * 100}% ${py * 100}%, rgb(255 255 255 / 0.16), transparent 55%)`;
    }
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    if (shineRef.current) shineRef.current.style.background = "transparent";
  };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`tilt-card relative ${className}`} style={{ transition: "transform .25s ease-out, box-shadow .35s ease" }}>
      <div ref={shineRef} className="absolute inset-0 rounded-[inherit] pointer-events-none z-20" aria-hidden="true" />
      {children}
    </div>
  );
}
