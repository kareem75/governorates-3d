/*
  Reveal — simple wrapper around a section.
  Previously animated the section with GSAP on scroll;
  now a plain div to keep the code simple.
  Usage: <Reveal>content</Reveal>
*/
export default function Reveal({ children, className = "", as: Tag = "div" }) {
  return <Tag className={className}>{children}</Tag>;
}
