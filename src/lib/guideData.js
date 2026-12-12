// Guide assistant — explainer, tour, and Q&A data
// All replies are built from the site's real data in data.js (no external API)

import { governorates, products, experiences, crafts, getGovernorate, productsByGovernorate } from "../data.js";

/* ---------- Page explainers ---------- */
// Each explainer: title + text + next steps (navigation buttons)
export function pageGuide(pathname, params = {}) {
  if (pathname === "/") {
    return {
      title: "أنت في الرئيسية",
      titleEn: "You're on the Home page",
      text: "دي بوابة الموقع. من هنا تقدر تروح للخريطة تستكشف المحافظات، أو للمتجر تشوف منتجات كل محافظة. انزل تحت هتلاقي المحافظات والمعالم المشهورة.",
      textEn: "This is the site's gateway. From here you can open the map to explore governorates, or the shop to see every governorate's products. Scroll down for governorates and famous landmarks.",
      next: [
        { label: "افتح الخريطة", labelEn: "Open the map", to: "/map" },
        { label: "روح المتجر", labelEn: "Go to shop", to: "/shop" },
        { label: "اعمل اسمك بالهيروغليفي", labelEn: "Your name in hieroglyphs", to: "/hieroglyph" },
      ],
    };
  }
  if (pathname === "/map") {
    return {
      title: "أنت في خريطة المحافظات",
      titleEn: "You're on the Governorates Map",
      text: "دوس على أي محافظة في الخريطة والجمل هيمشي لحدها، وهيظهرلك على اليمين حكايتها وحرفها ومنتجاتها ومعالمها. دوس «استكشف المحافظة» عشان تفتح صفحتها الكاملة.",
      textEn: "Tap any governorate on the map and the camel will walk to it; its story, crafts, products and landmarks appear on the side. Tap Explore to open its full page.",
      next: [
        { label: "الأقصر وأسوان", labelEn: "Luxor & Aswan", to: "/governorate/luxor" },
        { label: "الجيزة والأهرامات", labelEn: "Giza & Pyramids", to: "/governorate/giza" },
        { label: "المتجر العام", labelEn: "General shop", to: "/shop" },
      ],
    };
  }
  if (pathname === "/shop") {
    return {
      title: "أنت في المتجر العام",
      titleEn: "You're in the General Shop",
      text: "هنا كل منتجات المحافظات في مكان واحد. فلتر بالمحافظة أو نوع المنتج أو السعر، أو دور بالاسم. دوس على أي منتج تشوف تفاصيله وتضيفه للسلة.",
      textEn: "All governorates' products in one place. Filter by governorate, type or price, or search by name. Tap any product for details and add it to your cart.",
      next: [
        { label: "شوف سلتك", labelEn: "View cart", to: "/cart" },
        { label: "ارجع للخريطة", labelEn: "Back to map", to: "/map" },
      ],
    };
  }
  if (params.govId && params.landmarkId) {
    const gov = getGovernorate(params.govId);
    const lm = gov?.landmarks.find((l) => l.id === params.landmarkId);
    return {
      title: lm ? `أنت عند ${lm.name}` : "أنت في صفحة معلم",
      titleEn: lm ? `You're at ${lm.nameEn}` : "You're on a landmark page",
      text: lm
        ? `${lm.desc} انزل تحت هتلاقي حكاية المعلم كاملة ومعرض صوره ومنتجات من نفس المحافظة.`
        : "هنا هتلاقي حكاية المعلم وصوره ومنتجات من نفس المحافظة.",
      textEn: lm
        ? `${lm.descEn} Scroll down for the full story, photo gallery and products from the same governorate.`
        : "Here you'll find the landmark's story, photos and products from the same governorate.",
      next: [
        ...(gov ? [{ label: `كل معالم ${gov.name}`, labelEn: `All ${gov.nameEn} landmarks`, to: `/governorate/${gov.id}` }] : []),
        { label: "الخريطة", labelEn: "Map", to: "/map" },
        { label: "المتجر", labelEn: "Shop", to: "/shop" },
      ],
    };
  }
  if (pathname.startsWith("/governorate/")) {
    const gov = getGovernorate(params.id || params.govId);
    return {
      title: gov ? `أنت في ${gov.name}` : "أنت في صفحة محافظة",
      titleEn: gov ? `You're in ${gov.nameEn}` : "You're on a governorate page",
      text: gov
        ? `${gov.brief}. في الصفحة دي هتلاقي حكاية المحافظة، أشهر حرفها، معالمها اللي تستحق الزيارة، تجارب ورحلات، ومنتجاتها الأصلية.`
        : "هنا هتلاقي حكاية المحافظة وحرفها ومعالمها ومنتجاتها.",
      textEn: gov
        ? `${gov.briefEn}. This page has the governorate's story, famous crafts, must-visit landmarks, experiences and authentic products.`
        : "Here you'll find the governorate's story, crafts, landmarks and products.",
      next: [
        { label: "الخريطة", labelEn: "Map", to: "/map" },
        { label: "المتجر العام", labelEn: "General shop", to: "/shop" },
      ],
    };
  }
  if (pathname.startsWith("/product/")) {
    return {
      title: "أنت في صفحة منتج",
      titleEn: "You're on a product page",
      text: "هنا تفاصيل المنتج ومواصفاته وسعره. اختار الكمية ودوس «أضف للسلة»، وبعدين كمّل من السلة. وتحت هتلاقي منتجات تانية من نفس المحافظة.",
      textEn: "Product details, specs and price are here. Pick a quantity, add it to your cart, then check out from the cart. Below are more products from the same governorate.",
      next: [
        { label: "شوف سلتك", labelEn: "View cart", to: "/cart" },
        { label: "كمّل تسوق", labelEn: "Keep shopping", to: "/shop" },
      ],
    };
  }
  if (pathname === "/cart") {
    return {
      title: "أنت في سلة التسوق",
      titleEn: "You're in your cart",
      text: "راجع منتجاتك وعدّل الكميات، وبعدين املا بيانات التوصيل وكمل الطلب. الشحن مجاني للطلبات فوق 1500 جنيه.",
      textEn: "Review your items and quantities, then fill in delivery details to place the order. Shipping is free over EGP 1,500.",
      next: [{ label: "كمّل تسوق", labelEn: "Keep shopping", to: "/shop" }],
    };
  }
  if (pathname === "/hieroglyph") {
    return {
      title: "اسمك بالهيروغليفي",
      titleEn: "Your Name in Hieroglyphs",
      text: "اكتب اسمك بالعربي أو الإنجليزي وهيتحول لرموز هيروغليفية حقيقية في خرطوش على بردي. تقدر تنزّله صورة أو تطلبه بردي حقيقي يوصلك.",
      textEn: "Type your name in Arabic or English and it becomes real hieroglyphs in a cartouche on papyrus. Download it as an image or order a real papyrus.",
      next: [
        { label: "الخريطة", labelEn: "Map", to: "/map" },
        { label: "المتجر", labelEn: "Shop", to: "/shop" },
      ],
    };
  }
  if (pathname === "/crafts") {
    return {
      title: "أنت في الحرف التراثية",
      titleEn: "You're in Heritage Crafts",
      text: "هنا كل حرف المحافظات في مكان واحد. فلتر بالمحافظة أو دور بالاسم، ودوس على أي حرفة توديك لصفحة محافظتها.",
      textEn: "All governorates' crafts in one place. Filter by governorate or search by name, and tap any craft to visit its governorate.",
      next: [{ label: "الحرفيون", labelEn: "Artisans", to: "/artisans" }, { label: "المتجر", labelEn: "Shop", to: "/shop" }],
    };
  }
  if (pathname === "/experiences") {
    return {
      title: "أنت في التجارب والرحلات",
      titleEn: "You're in Experiences & Trips",
      text: "أحلى التجارب في كل محافظة مرتبة بالتقييم. فلتر بالمحافظة واختار تجربتك الجاية.",
      textEn: "The best experiences in every governorate, sorted by rating. Filter by governorate and pick your next trip.",
      next: [{ label: "الخريطة", labelEn: "Map", to: "/map" }],
    };
  }
  if (pathname === "/artisans" || pathname.startsWith("/artisan/")) {
    return {
      title: "أنت عند الحرفيين",
      titleEn: "You're with the Artisans",
      text: "دول الناس اللي بيصنعوا المنتجات بإيديهم. دوس على أي حرفي تقرا حكايته وتشوف منتجاته.",
      textEn: "These are the people who make the products by hand. Tap any artisan to read their story and see their products.",
      next: [{ label: "الحرف التراثية", labelEn: "Heritage crafts", to: "/crafts" }, { label: "المتجر", labelEn: "Shop", to: "/shop" }],
    };
  }
  if (pathname === "/favorites") {
    return {
      title: "دي المفضلة بتاعتك",
      titleEn: "These are your favorites",
      text: "كل منتج أو معلم دوست على قلبه بيتحفظ هنا. لو فاضية، روح المتجر أو الخريطة واحفظ اللي يعجبك.",
      textEn: "Every product or landmark you hearted is saved here. If it's empty, head to the shop or map and save what you like.",
      next: [{ label: "المتجر", labelEn: "Shop", to: "/shop" }, { label: "الخريطة", labelEn: "Map", to: "/map" }],
    };
  }
  if (pathname === "/stories" || pathname.startsWith("/stories/")) {
    return {
      title: "أنت في الحكايات",
      titleEn: "You're in Stories",
      text: "حكاية من كل محافظة — من منارة الإسكندرية لحيتان الفيوم. اختار حكاية واقراها.",
      textEn: "A story from every governorate — from Alexandria's lighthouse to Fayoum's whales. Pick a story and read it.",
      next: [{ label: "الخريطة", labelEn: "Map", to: "/map" }],
    };
  }
  if (pathname === "/order-confirmation") {
    return {
      title: "طلبك اتسجل",
      titleEn: "Order placed",
      text: "دي صفحة تأكيد الطلب. احتفظ برقم الطلب، ولو عايز تكمل لف في الموقع ارجع للخريطة أو المتجر.",
      textEn: "This is your order confirmation. Keep your order number, and head back to the map or shop to keep exploring.",
      next: [
        { label: "الخريطة", labelEn: "Map", to: "/map" },
        { label: "المتجر", labelEn: "Shop", to: "/shop" },
      ],
    };
  }
  return {
    title: "أهلاً بيك في «من كل محافظة حكاية»",
    titleEn: "Welcome to Every Governorate Has a Story",
    text: "أنا مرشدك في الموقع. اسألني عن أي محافظة أو معلم أو منتج، أو قولي عايز تروح فين وأنا أوديك.",
    textEn: "I'm your guide on this site. Ask me about any governorate, landmark or product, or tell me where you want to go.",
    next: [
      { label: "افتح الخريطة", labelEn: "Open the map", to: "/map" },
      { label: "روح المتجر", labelEn: "Go to shop", to: "/shop" },
    ],
  };
}

/* ---------- Guided tour ---------- */
export const tourSteps = [
  {
    to: "/",
    title: "أهلاً بيك! أنا مرشدك",
    titleEn: "Welcome! I'm your guide",
    text: "هلف بيك في الموقع في 5 خطوات سريعة عشان تعرف كل حتة فيها إيه. دي الرئيسية — بوابة الموقع.",
    textEn: "I'll walk you through the site in 5 quick steps. This is the home page — the site's gateway.",
  },
  {
    to: "/map",
    title: "الخريطة هي قلب الموقع",
    titleEn: "The map is the heart",
    text: "دوس على أي محافظة والجمل هيمشي لحدها ويوريك حكايتها وحرفها ومنتجاتها ومعالمها.",
    textEn: "Tap any governorate and the camel walks to it, showing its story, crafts, products and landmarks.",
  },
  {
    to: "/governorate/luxor",
    title: "كل محافظة ليها صفحة كاملة",
    titleEn: "Every governorate has a full page",
    text: "زي الأقصر وأسوان دي: حكاية، حرف تراثية، معالم بصفحات لوحدها، تجارب، ومنتجات أصلية من أهلها.",
    textEn: "Like Luxor & Aswan here: story, heritage crafts, landmarks with their own pages, experiences and authentic local products.",
  },
  {
    to: "/shop",
    title: "والمتجر بيجمع الكل",
    titleEn: "And the shop brings it all together",
    text: "كل منتجات المحافظات في مكان واحد بفلاتر وبحث. اختار منتج، ضيفه للسلة، وكمل طلبك.",
    textEn: "All products in one place with filters and search. Pick a product, add it to your cart, and check out.",
  },
  {
    to: "/hieroglyph",
    title: "وآخر حتة: اسمك بالهيروغليفي",
    titleEn: "Last stop: your name in hieroglyphs",
    text: "اكتب اسمك وهيبقى خرطوش فرعوني على بردي. وأنا هفضل معاك تحت في أي صفحة — دوس عليّا لو احتجت أي حاجة.",
    textEn: "Type your name and it becomes a Pharaonic cartouche on papyrus. I'll stay with you at the bottom of every page — tap me anytime.",
  },
];

/* ---------- Quick questions ---------- */
export const quickQuestions = [
  { label: "الموقع ده فيه إيه؟", labelEn: "What's on this site?", q: "الموقع فيه إيه" },
  { label: "وديني الخريطة", labelEn: "Take me to the map", q: "وديني الخريطة" },
  { label: "إيه أشهر حرفة في أسوان؟", labelEn: "Famous craft in Aswan?", q: "أشهر حرفة في أسوان" },
  { label: "وريني منتجات الفيوم", labelEn: "Show Fayoum products", q: "منتجات الفيوم" },
  { label: "إزاي أطلب؟", labelEn: "How do I order?", q: "إزاي أطلب" },
  { label: "اعمل اسمي بالهيروغليفي", labelEn: "My name in hieroglyphs", q: "هيروغليفي" },
];

/* ---------- Local answer engine ---------- */
const norm = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();

const GOV_ALIASES = [
  { id: "alex", words: ["اسكندريه", "الاسكندريه", "مطروح", "سيوه", "alexandria", "matrouh", "siwa", "alex"] },
  { id: "cairo", words: ["قاهره", "القاهره", "خان الخليلي", "cairo", "khan"] },
  { id: "giza", words: ["جيزه", "الجيزه", "اهرامات", "هرم", "ابو الهول", "giza", "pyramid", "sphinx"] },
  { id: "luxor", words: ["اقصر", "الاقصر", "اسوان", "نوبه", "نوبي", "luxor", "aswan", "nubian", "karnak", "كرنك", "فيله", "philae"] },
  { id: "sinai", words: ["سيناء", "شرم", "دهب", "كاترين", "sinai", "sharm", "dahab"] },
  { id: "fayoum", words: ["فيوم", "الفيوم", "قارون", "حيتان", "تونس", "fayoum", "qarun"] },
  { id: "minya", words: ["منيا", "المنيا", "عمارنه", "اخناتون", "بني حسن", "minya", "amarna", "akhenaten"] },
  { id: "qena", words: ["قنا", "دندره", "جراجوس", "qena", "dendera", "garagos"] },
];

function findGov(q) {
  const hit = GOV_ALIASES.find((a) => a.words.some((w) => q.includes(norm(w))));
  return hit ? getGovernorate(hit.id) : null;
}

function findLandmark(q) {
  for (const gov of governorates) {
    for (const lm of gov.landmarks) {
      if (q.includes(norm(lm.name)) || q.includes(norm(lm.nameEn))) return { gov, lm };
    }
  }
  return null;
}

export function answerQuestion(raw, { pick, formatPrice, isAr }) {
  const q = norm(raw);
  const L = (ar, en) => (isAr ? ar : en);

  // Direct navigation
  if (/(خريط|map)/.test(q)) return { text: L("تمام، يلا بينا على الخريطة — دوس على أي محافظة والجمل هيوصلك.", "Let's go to the map — tap any governorate and the camel will take you there."), to: "/map" };
  if (/(متجر|تسوق|shop|اشتري)/.test(q) && !findGov(q)) return { text: L("يلا على المتجر العام — كل المنتجات هناك بفلاتر وبحث.", "Off to the general shop — all products there with filters and search."), to: "/shop" };
  if (/(هيروغليف|hieroglyph|بردي)/.test(q)) return { text: L("دي أحلى حتة! اكتب اسمك وهيتحول لخرطوش فرعوني على بردي.", "My favorite part! Type your name and it becomes a Pharaonic cartouche on papyrus."), to: "/hieroglyph" };
  if (/(سله|cart|طلباتي)/.test(q)) return { text: L("دي سلتك — راجع منتجاتك وكمل الطلب من هنا.", "Here's your cart — review your items and check out."), to: "/cart" };
  if (/(رئيسيه|home|البدايه)/.test(q)) return { text: L("راجعين للرئيسية.", "Back to the home page."), to: "/" };

  // What the site offers
  if (/(الموقع|site|فيه ايه|what)/.test(q)) {
    return {
      text: L(
        "الموقع بيعرّفك بمحافظات مصر وحكاياتها وحرفها ومنتجاتها: خريطة تفاعلية بـ 6 محافظات و32 معلم، متجر عام، وصفحة لكل محافظة ومعلم، واسمك بالهيروغليفي. تحب تبدأ منين؟",
        "The site introduces Egypt's governorates, their stories, crafts and products: an interactive map with 6 governorates and 32 landmarks, a general shop, a page for every governorate and landmark, and your name in hieroglyphs. Where shall we start?"
      ),
      links: [
        { label: L("الخريطة", "Map"), to: "/map" },
        { label: L("المتجر", "Shop"), to: "/shop" },
      ],
    };
  }

  // How to order
  if (/(اطلب|طلب|دفع|شحن|order|buy|pay)/.test(q)) {
    return {
      text: L(
        "سهلة: اختار منتج من المتجر، دوس «أضف للسلة»، وبعدين روح السلة واملا بيانات التوصيل وكمل الطلب. الشحن مجاني فوق 1500 جنيه.",
        "Easy: pick a product from the shop, tap Add to Cart, then go to your cart, fill in delivery details and place the order. Free shipping over EGP 1,500."
      ),
      links: [
        { label: L("المتجر", "Shop"), to: "/shop" },
        { label: L("السلة", "Cart"), to: "/cart" },
      ],
    };
  }

  // Landmark by name
  const found = findLandmark(q);
  if (found) {
    return {
      text: `${pick(found.lm, "name")} — ${pick(found.lm, "desc")}`,
      links: [{ label: L("افتح صفحة المعلم", "Open landmark page"), to: `/governorate/${found.gov.id}/landmark/${found.lm.id}` }],
    };
  }

  const gov = findGov(q);

  // Governorate crafts
  if (gov && /(حرف|صناع|craft)/.test(q)) {
    const list = crafts[gov.id] || [];
    return {
      text: L(`أشهر حرف ${gov.name}: ${list.map((c) => c.name).join("، ")}.`, `Famous crafts of ${gov.nameEn}: ${list.map((c) => c.nameEn).join(", ")}.`),
      links: [{ label: L(`صفحة ${gov.name}`, `${gov.nameEn} page`), to: `/governorate/${gov.id}` }],
    };
  }

  // Governorate products / gift
  if (gov && /(منتج|هدي|اشتري|سعر|product|gift|price)/.test(q)) {
    const list = productsByGovernorate(gov.id).slice(0, 3);
    return {
      text: L(
        `من منتجات ${gov.name}: ${list.map((p) => `${p.name} (${formatPrice(p.price)})`).join("، ")}.`,
        `From ${gov.nameEn}: ${list.map((p) => `${p.nameEn} (${formatPrice(p.price)})`).join(", ")}.`
      ),
      links: list.map((p) => ({ label: pick(p, "name"), to: `/product/${p.id}` })),
    };
  }

  // Experiences / trips
  if (/(تجرب|رحل|زيار|experience|tour|visit)/.test(q)) {
    const list = gov ? experiences.filter((e) => e.governorateId === gov.id) : experiences.slice(0, 3);
    return {
      text: L(
        `${gov ? `تجارب في ${gov.name}` : "من أحلى التجارب"}: ${list.map((e) => e.name).join("، ")}.`,
        `${gov ? `Experiences in ${gov.nameEn}` : "Top experiences"}: ${list.map((e) => e.nameEn).join(", ")}.`
      ),
      links: gov ? [{ label: L(`صفحة ${gov.name}`, `${gov.nameEn} page`), to: `/governorate/${gov.id}` }] : [{ label: L("الخريطة", "Map"), to: "/map" }],
    };
  }

  // Governorate (general)
  if (gov) {
    return {
      text: `${pick(gov, "name")} — ${pick(gov, "brief")}. ${L("معالمها", "Landmarks")}: ${gov.landmarks.map((l) => pick(l, "name")).join(isAr ? "، " : ", ")}.`,
      links: [
        { label: L(`افتح ${gov.name}`, `Open ${gov.nameEn}`), to: `/governorate/${gov.id}` },
        { label: L("شوفها على الخريطة", "See on map"), to: "/map" },
      ],
    };
  }

  // Cheapest products
  if (/(ارخص|رخيص|cheapest|cheap)/.test(q)) {
    const list = [...products].sort((a, b) => a.price - b.price).slice(0, 3);
    return {
      text: L(
        `أرخص منتجات عندنا: ${list.map((p) => `${p.name} (${formatPrice(p.price)})`).join("، ")}.`,
        `Our most affordable: ${list.map((p) => `${p.nameEn} (${formatPrice(p.price)})`).join(", ")}.`
      ),
      links: list.map((p) => ({ label: pick(p, "name"), to: `/product/${p.id}` })),
    };
  }

  // Greetings
  if (/(سلام|اهلا|مرحبا|hi|hello)/.test(q)) {
    return { text: L("أهلاً بيك! أنا مرشدك هنا. اسألني عن أي محافظة أو معلم أو منتج، أو قولي عايز تروح فين.", "Hello! I'm your guide here. Ask me about any governorate, landmark or product, or tell me where you want to go.") };
  }

  return {
    text: L(
      "لسه بتعلم أجاوب على دي. جرب تسألني عن محافظة (زي الفيوم أو أسوان)، أو معلم، أو منتجات، أو قولي «وديني الخريطة».",
      "I'm still learning that one. Try asking about a governorate (like Fayoum or Aswan), a landmark, products, or say 'take me to the map'."
    ),
  };
}
