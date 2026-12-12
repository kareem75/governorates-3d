// Landmark visit guide — "Visit it yourself" (phase 3)
// Per-governorate defaults + overrides for well-known landmarks

const BY_GOV = {
  alex: {
    bestTime: "من أكتوبر لمايو — الجو معتدل والبحر هادي، وتجنب زحمة الصيف",
    bestTimeEn: "October to May — mild weather and a calm sea; avoid summer crowds",
    ticket: "أغلب المعالم بتذاكر رمزية للمصريين، والمكتبة ليها تذاكر زيارة ومتاحف منفصلة",
    ticketEn: "Most landmarks have modest tickets for Egyptians; the Library has separate visit and museum tickets",
    transport: "الترام الأزرق والأصفر بيعدي على أغلب المعالم على الكورنيش، أو تاكسي/أوبر من محطة مصر",
    transportEn: "The blue and yellow trams pass most Corniche landmarks, or taxi/Uber from Misr Station",
  },
  cairo: {
    bestTime: "من نوفمبر لمارس — جو لطيف للف في الشوارع التاريخية",
    bestTimeEn: "November to March — pleasant weather for walking historic streets",
    ticket: "الأسواق والشوارع مفتوحة مجاناً، والقلعة والمتاحف بتذاكر دخول",
    ticketEn: "Bazaars and streets are free; the Citadel and museums have entry tickets",
    transport: "المترو (الخط التاني والتالت) بيقربك من أغلب المعالم، وشارع المعز وخان الخليلي قريبين من محطة العتبة",
    transportEn: "The metro (lines 2 & 3) gets you close to most landmarks; Al-Muizz and Khan el-Khalili are near Attaba station",
  },
  giza: {
    bestTime: "من أكتوبر لأبريل، وروح بدري الصبح قبل الزحمة والحر",
    bestTimeEn: "October to April; go early in the morning before crowds and heat",
    ticket: "تذكرة دخول لمنطقة الأهرامات، ودخول الهرم من جوه بتذكرة منفصلة — الأسعار بتتحدث من وزارة الآثار",
    ticketEn: "Entry ticket for the Pyramids area; entering a pyramid is a separate ticket — prices are updated by the Ministry of Antiquities",
    transport: "من ميدان الرماية (آخر شارع الهرم) تاكسي أو ميكروباص لبوابة الأهرامات، والمتحف الكبير جنبها",
    transportEn: "From Remaya Square (end of Pyramids Road), a taxi or microbus to the Pyramids gate; the Grand Museum is next door",
  },
  luxor: {
    bestTime: "من نوفمبر لفبراير — الصعيد حر جداً في الصيف، والشتا مثالي",
    bestTimeEn: "November to February — Upper Egypt is very hot in summer; winter is ideal",
    ticket: "كل معبد ومقبرة بتذكرة منفصلة، وفيه كارت زيارة مجمع لمعالم الأقصر وأسوان",
    ticketEn: "Each temple and tomb has its own ticket; there is a combined pass for Luxor & Aswan landmarks",
    transport: "القطار من القاهرة (9-10 ساعات) أو طيران داخلي ساعة، وجوه المدينة الكورنيش والفلوكة أسهل وسيلة",
    transportEn: "Train from Cairo (9–10 hrs) or a 1-hour domestic flight; inside the city, the Corniche and feluccas are easiest",
  },
  sinai: {
    bestTime: "من أكتوبر لأبريل للجبال، والصيف للبحر والغطس في شرم ودهب",
    bestTimeEn: "October to April for the mountains; summer for the sea and diving in Sharm and Dahab",
    ticket: "الجبال والدير زيارة منظمة مع مرشد بدوي، والمحميات ليها رسوم دخول بسيطة",
    ticketEn: "Mountain and monastery visits are organized with a Bedouin guide; reserves have small entry fees",
    transport: "أتوبيسات من القاهرة لشرم ودهب وسانت كاترين، أو طيران لشرم الشيخ",
    transportEn: "Buses from Cairo to Sharm, Dahab and Saint Catherine, or flights to Sharm El-Sheikh",
  },
  fayoum: {
    bestTime: "من أكتوبر لأبريل — الشلالات والبحيرات أحلى في الشتا والربيع",
    bestTimeEn: "October to April — waterfalls and lakes are best in winter and spring",
    ticket: "وادي الحيتان ومحمية وادي الريان برسوم دخول، وقرية تونس مفتوحة مجاناً",
    ticketEn: "Wadi El Hitan and Wadi El Rayan reserve have entry fees; Tunis Village is free",
    transport: "الفيوم على بعد حوالي 90 كم من القاهرة — عربية أو ميكروباص من ميدان الرماية، وجوه المحافظة الأفضل عربية خاصة أو رحلة منظمة",
    transportEn: "Fayoum is about 90 km from Cairo — car or microbus from Remaya Square; inside, a private car or organized trip works best",
  },
  minya: {
    bestTime: "من نوفمبر لمارس — جو الصعيد المعتدل في الشتا",
    bestTimeEn: "November to March — mild Upper Egypt winter weather",
    ticket: "المناطق الأثرية (تل العمارنة، بني حسن، تونة الجبل) بتذاكر دخول",
    ticketEn: "Archaeological sites (Amarna, Beni Hassan, Tuna el-Gebel) have entry tickets",
    transport: "قطار من القاهرة للمنيا (حوالي 3 ساعات)، والمواقع الأثرية محتاجة عربية أو رحلة منظمة",
    transportEn: "Train from Cairo to Minya (about 3 hours); archaeological sites need a car or organized trip",
  },
  qena: {
    bestTime: "من نوفمبر لفبراير — زي الأقصر، الشتا مثالي",
    bestTimeEn: "November to February — like Luxor, winter is ideal",
    ticket: "معبد دندرة بتذكرة دخول، والفخار في قرية الجراجوس زيارة مفتوحة",
    ticketEn: "Dendera Temple has an entry ticket; the pottery village of Garagos is open to visit",
    transport: "قطار من القاهرة أو الأقصر لقنا، ودندرة على بعد حوالي 5 كم من المدينة",
    transportEn: "Train from Cairo or Luxor to Qena; Dendera is about 5 km from the city",
  },
};

const OVERRIDES = {
  pyramids: {
    bestTime: "روح على 8 الصبح أول ما البوابة تفتح — نور حلو وصور أحلى وزحمة أقل",
    bestTimeEn: "Go at 8 AM when the gate opens — beautiful light, better photos, fewer crowds",
  },
  moses: {
    bestTime: "الطلوع بيبدأ نص الليل عشان توصل القمة مع الشروق — خد هدوم تقيلة، القمة باردة جداً",
    bestTimeEn: "The climb starts at midnight to reach the summit at sunrise — bring warm clothes, the summit is very cold",
  },
  whales: {
    bestTime: "الشتا والربيع بس — الصيف حر جداً في الوادي المفتوح",
    bestTimeEn: "Winter and spring only — summer is extremely hot in the open valley",
  },
  khan: {
    bestTime: "بالليل بعد المغرب — السوق بينوّر والجو بيبقى ألطف، وفاصل في الأسعار",
    bestTimeEn: "At night after sunset — the bazaar lights up and the weather is nicer; haggle on prices",
  },
};

export function getVisitGuide(govId, landmarkId) {
  const base = BY_GOV[govId] || BY_GOV.cairo;
  const over = OVERRIDES[landmarkId] || {};
  return { ...base, ...over };
}
