/*
  TiltCard — plain card that lifts slightly on hover.
  Tailwind-only motion (hover:-translate-y-1), no libraries.
  Usage: <TiltCard className="...">card content</TiltCard>
*/
export default function TiltCard({ children, className = "" }) {
  return (
    <div className={`transition duration-300 hover:-translate-y-1 ${className}`}>
      {children}
    </div>
  );
}
