// Governorate stories — one story per governorate (phase 3)
const BASE = import.meta.env.BASE_URL;

export const stories = [
  {
    id: "alex-lighthouse",
    governorateId: "alex",
    title: "المنارة اللي كانت بتنوّر للدنيا كلها",
    titleEn: "The Lighthouse That Lit the Whole World",
    image: BASE + "assets/landmarks/alex-qaitbay.jpg",
    intro: "من أكتر من 2200 سنة، كانت في منارة على جزيرة فاروس بتنوّر للسفن من بعيد، واتعدّت من عجائب الدنيا السبع.",
    introEn: "More than 2,200 years ago, a lighthouse on Pharos Island guided ships from afar and was counted among the Seven Wonders of the World.",
    body: [
      "اتبنت منارة الإسكندرية في عهد بطليموس التاني حوالين سنة 280 ق.م، وكان ارتفاعها بيقرب من 100 متر، ونارها بتتشاف من على بعد أميال في البحر. فضلت شغالة أكتر من ألف سنة، لحد ما الزلازل وقّعتها حتة حتة.",
      "في سنة 1477م، السلطان قايتباي بنى قلعته الشهيرة على نفس مكانها بالظبط، واستخدم حجارة المنارة القديمة في أساساتها. فاللي يزور قلعة قايتباي النهاردة، واقف حرفياً على أرض واحدة من عجائب الدنيا.",
    ],
    bodyEn: [
      "The Lighthouse of Alexandria was built under Ptolemy II around 280 BC, rising nearly 100 meters, its fire visible for miles at sea. It worked for over a thousand years until earthquakes brought it down piece by piece.",
      "In 1477 AD, Sultan Qaitbay built his famous citadel on its exact site, reusing the lighthouse's stones in its foundations. Whoever visits Qaitbay Citadel today literally stands on the ground of a Wonder of the World.",
    ],
  },
  {
    id: "cairo-thousand-minarets",
    governorateId: "cairo",
    title: "مدينة الألف مئذنة",
    titleEn: "The City of a Thousand Minarets",
    image: BASE + "assets/landmarks/cairo-muizz.jpg",
    intro: "القاهرة اتسمّت مدينة الألف مئذنة لأن مآذنها كانت بتغطي السما، ولسه لحد النهاردة أكبر متحف مفتوح للعمارة الإسلامية في العالم.",
    introEn: "Cairo was called the City of a Thousand Minarets because its minarets filled the sky — still the world's largest open-air museum of Islamic architecture.",
    body: [
      "أسس جوهر الصقلي القاهرة سنة 969م عاصمة للفاطميين، ومن يومها وكل عصر بيضيف مئذنة ومسجد وقصر. شارع المعز لوحده فيه آثار من عصور الفاطميين والأيوبيين والمماليك والعثمانيين ماشية ورا بعض في شارع واحد.",
      "امشي في شارع المعز من باب الفتوح لباب زويلة وهتعدي على 600 سنة من التاريخ في كيلومتر واحد، وبعدين اختم في خان الخليلي بشاي على قهوة الفيشاوي اللي شغالة من أكتر من 200 سنة.",
    ],
    bodyEn: [
      "Jawhar al-Siqilli founded Cairo in 969 AD as the Fatimid capital, and every era since added a minaret, a mosque and a palace. Al-Muizz Street alone holds monuments from the Fatimid, Ayyubid, Mamluk and Ottoman eras in a single street.",
      "Walk Al-Muizz from Bab al-Futuh to Bab Zuweila and you cross 600 years of history in one kilometer, then end at Khan el-Khalili with tea at El Fishawy cafe, running for over 200 years.",
    ],
  },
  {
    id: "giza-pyramids-secret",
    governorateId: "giza",
    title: "سر بناء الأهرامات",
    titleEn: "The Secret of Building the Pyramids",
    image: BASE + "assets/landmarks/giza-pyramids.jpg",
    intro: "الهرم الأكبر فيه حوالي 2.3 مليون حجر، واتبنّى من أكتر من 4500 سنة من غير عجلات ولا حديد. إزاي؟",
    introEn: "The Great Pyramid holds about 2.3 million stones and was built over 4,500 years ago without wheels or iron. How?",
    body: [
      "العلماء اكتشفوا إن المصريين نقلوا الحجارة على مراكب في النيل وفروعه، وجرّوها على زحافات فوق رمل مبلول بالمية عشان تقل الاحتكاك. وجنب الأهرامات لقوا مدينة كاملة للعمال فيها مخابز ومصانع بيرة، يعني اللي بنوا الأهرامات كانوا عمال مصريين بياكلوا وبيشربوا وبيتدفنوا جنب شغلهم باحترام.",
      "الهرم الأكبر فضل أطول بناء صنعه الإنسان لأكتر من 3800 سنة، ولسه لحد النهاردة من عجائب الدنيا السبع الوحيدة اللي باقية واقفة.",
    ],
    bodyEn: [
      "Scientists discovered Egyptians moved the stones on boats along the Nile and its branches, then dragged them on sledges over wet sand to reduce friction. Beside the pyramids they found a whole workers' city with bakeries and breweries — the builders were Egyptian workers who ate, drank and were buried with respect beside their work.",
      "The Great Pyramid remained the tallest human-made structure for over 3,800 years, and is still the only Wonder of the Ancient World still standing.",
    ],
  },
  {
    id: "luxor-open-museum",
    governorateId: "luxor",
    title: "أكبر متحف مفتوح في العالم",
    titleEn: "The World's Largest Open-Air Museum",
    image: BASE + "assets/landmarks/luxor-karnak.jpg",
    intro: "الأقصر فيها حوالي تلت آثار العالم القديم، ومعبد الكرنك لوحده أكبر دار عبادة اتبنت في التاريخ.",
    introEn: "Luxor holds about a third of the ancient world's monuments, and Karnak Temple alone is the largest religious building ever built.",
    body: [
      "الكرنك اتبنى على مدار أكتر من 1500 سنة، كل فرعون ييجي يزود عليه. قاعة الأعمدة الكبرى فيها 134 عمود ضخم، ولسه ألوان النقوش باينة على بعضها لحد النهاردة.",
      "وعلى الضفة التانية من النيل، وادي الملوك فيه مقابر فرعونات زي توت عنخ آمون اللي اتلقت كنوزه كاملة سنة 1922. الأقصر مش مدينة فيها آثار، الأقصر أثر كبير عايشة جواه مدينة.",
    ],
    bodyEn: [
      "Karnak was built over more than 1,500 years, each pharaoh adding to it. Its Great Hypostyle Hall holds 134 massive columns, some still showing their painted colors today.",
      "Across the Nile, the Valley of the Kings holds tombs like Tutankhamun's, whose treasures were found intact in 1922. Luxor is not a city with monuments — it is a great monument with a city living inside it.",
    ],
  },
  {
    id: "sinai-mountain",
    governorateId: "sinai",
    title: "الجبل اللي كلم فيه ربنا سيدنا موسى",
    titleEn: "The Mountain Where God Spoke to Moses",
    image: BASE + "assets/landmarks/sinai-moses.jpg",
    intro: "جبل موسى في سانت كاترين من أقدس الأماكن في العالم، وطلوعه عند الفجر تجربة متتنسيش.",
    introEn: "Mount Moses in Saint Catherine is one of the holiest places on Earth, and climbing it at dawn is unforgettable.",
    body: [
      "بيطلع الزوار الجبل من نص الليل عشان يوصلوا القمة مع شروق الشمس، ويمشوا في طريق بيعدي على دير سانت كاترين اللي شغال من القرن السادس الميلادي ولسه رهبانه عايشين فيه لحد النهاردة.",
      "الدير فيه أقدم مكتبة شغالة في العالم ومخطوطات نادرة، وشجرة العليقة المقدسة اللي اتقال إن سيدنا موسى شاف عندها النار. سيناء كلها أرض مقدسة عند الديانات التلاتة.",
    ],
    bodyEn: [
      "Visitors climb from midnight to reach the summit at sunrise, passing Saint Catherine's Monastery, active since the 6th century AD with monks still living there today.",
      "The monastery holds the world's oldest working library and rare manuscripts, plus the Burning Bush where Moses is said to have seen the fire. All of Sinai is holy land to the three religions.",
    ],
  },
  {
    id: "fayoum-whales",
    governorateId: "fayoum",
    title: "الحيتان اللي عاشت في الصحرا",
    titleEn: "The Whales That Lived in the Desert",
    image: BASE + "assets/landmarks/fayoum-wadi-hitan.jpg",
    intro: "في وادي الحيتان بالفيوم، هتلاقي هياكل حيتان كاملة في قلب الصحرا، من زمن كانت المنطقة دي بحر من 40 مليون سنة.",
    introEn: "In Fayoum's Wadi El Hitan, complete whale skeletons lie in the heart of the desert, from when this land was a sea 40 million years ago.",
    body: [
      "الحيتان دي كانت عندها رجلين خلفية صغيرة، وده دليل علمي مهم على تطور الحيتان من حيوانات برية لحيوانات بحرية. المكان اتسجل تراث عالمي عند اليونسكو سنة 2005.",
      "والفيوم مش بس حيتان: فيها بحيرة قارون من أقدم البحيرات الطبيعية في العالم، وشلالات وادي الريان، وقرية تونس اللي فخارها وصل للعالمية. محافظة واحدة فيها تاريخ الأرض كله.",
    ],
    bodyEn: [
      "These whales had small hind legs — key scientific evidence of whales evolving from land animals to sea creatures. The site became a UNESCO World Heritage site in 2005.",
      "And Fayoum is not just whales: Lake Qarun is one of the world's oldest natural lakes, plus Wadi El Rayan waterfalls and Tunis Village whose pottery reached the world. One governorate holding all of Earth's history.",
    ],
  },
];

export const getStory = (id) => stories.find((s) => s.id === id);
