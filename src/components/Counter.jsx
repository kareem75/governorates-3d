/*
  Counter — renders the value as-is.
  (Previously a GSAP animated counter; simplified to a direct render.)
  Usage: <Counter value={40} />
*/
export default function Counter({ value, className = "" }) {
  return <span className={className}>{value}</span>;
}
