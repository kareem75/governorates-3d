/*
  WordReveal — plain heading (h1, h2, ...).
  Previously revealed words one by one with GSAP; now a simple heading.
  Usage: <WordReveal text="Title" className="..." />
*/
export default function WordReveal({ text, className = "", as: Tag = "h2" }) {
  return <Tag className={className}>{text}</Tag>;
}
