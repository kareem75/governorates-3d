// Convert names (Arabic / Latin) to hieroglyphic signs — each sign with its original sound value
// Signs from the Unicode Egyptian Hieroglyphs block (Gardiner numbers verified)

const G1 = "\u{1313F}"; // 𓄿 Egyptian vulture — a
const D58 = "\u{130C0}"; // 𓃀 leg — b
const V31 = "\u{133A1}"; // 𓎡 basket with handle — k
const D46 = "\u{130A7}"; // 𓂧 hand — d
const M17 = "\u{131CB}"; // 𓇋 reed leaf — i
const I9 = "\u{13191}"; // 𓆑 horned viper — f
const W11 = "\u{133BC}"; // 𓎼 jar stand — g
const O4 = "\u{13254}"; // 𓉔 reed shelter — h
const I10 = "\u{13193}"; // 𓆓 cobra — dj
const E23 = "\u{130ED}"; // 𓃭 recumbent lion — l
const G17 = "\u{13153}"; // 𓅓 owl — m
const N35 = "\u{13216}"; // 𓈖 water ripple — n
const G43 = "\u{13171}"; // 𓅱 quail chick — w
const Q3 = "\u{132AA}"; // 𓊪 stool — p
const D21 = "\u{1308B}"; // 𓂋 mouth — r
const S29 = "\u{132F4}"; // 𓋴 folded cloth — s
const X1 = "\u{133CF}"; // 𓏏 bread loaf — t
const O34 = "\u{13283}"; // 𓊃 door bolt — z
const AA1 = "\u{1340D}"; // 𓐍 placenta — kh
const N37 = "\u{13219}"; // 𓈙 garden pool — sh
const D36 = "\u{1309D}"; // 𓂝 forearm — ꜥ

export const latinMap = {
  a: G1, b: D58, c: V31, d: D46, e: M17, f: I9, g: W11, h: O4,
  i: M17, j: I10, k: V31, l: E23, m: G17, n: N35, o: G43, p: Q3,
  q: V31, r: D21, s: S29, t: X1, u: G43, v: I9, w: G43, x: V31 + S29,
  y: M17, z: O34,
};

export const arabicMap = {
  "ا": G1, "أ": G1, "إ": G1, "آ": G1,
  "ب": D58,
  "ت": X1, "ط": X1, "ة": X1,
  "ث": S29, "س": S29, "ص": S29,
  "ج": I10,
  "ح": O4, "ه": O4,
  "خ": AA1,
  "د": D46, "ذ": D46, "ض": D46,
  "ر": D21,
  "ز": O34, "ظ": O34,
  "ش": N37,
  "ع": D36,
  "غ": W11,
  "ف": I9,
  "ق": V31, "ك": V31,
  "ل": E23,
  "م": G17,
  "ن": N35,
  "و": G43, "ؤ": G43,
  "ي": M17, "ى": M17, "ئ": M17,
};

// Convert a name to a list of signs: [{ char, sign }] — skips spaces and unknown letters
export function nameToSigns(name) {
  const signs = [];
  for (const raw of String(name ?? "")) {
    if (/\s/.test(raw)) continue;
    const sign = arabicMap[raw] ?? latinMap[raw.toLowerCase()];
    if (sign) signs.push({ char: raw, sign });
  }
  return signs;
}

export const signsToString = (signs) => signs.map((s) => s.sign).join("");
