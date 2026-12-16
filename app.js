const PLACES = [
  {
    id: "wilson-hills",
    name: "Wilson Hills",
    area: "Dharampur Taluka, Valsad",
    distance: "27 km from Dharampur",
    timing: "Open 24 hrs (Sunrise–Sunset best)",
    fee: "Free",
    duration: "3–4 hrs",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "oneday"],
    badge: "Hill Station",
    images: ["images/hilltop.jpg", "images/hero-hills.jpg"],
    desc: "Perched at ~750 m (~2,500 ft) in the forested Sahyadri range, Wilson Hills is one of the rare hill stations in India where you can glimpse the distant Arabian Sea on a clear day.",
    highlights: [
      "Marble Chhatri Point — iconic marble dome monument",
      "Sunrise, Sunset, Ozone Valley & Steep Valley viewpoints",
      "Thick monsoon fog and lush green valleys"
    ],
    mapQuery: "Wilson Hills Dharampur Valsad Gujarat"
  },
  {
    id: "lady-wilson-museum",
    name: "Lady Wilson Museum",
    area: "Dharampur Town, Valsad",
    distance: "In Dharampur Town",
    timing: "10:30 AM – 5:00 PM",
    fee: "₹1 – ₹10 approx.",
    duration: "1.5–2 hrs",
    season: "All Year",
    categories: ["heritage", "oneday"],
    badge: "Est. 1928",
    images: ["images/heritage.jpg"],
    desc: "Established in January 1928 by Maharana Vijayadevji, this historic museum preserves South Gujarat tribal culture, royal collectibles, and natural history specimens.",
    highlights: [
      "Massive 42-foot-long Blue Whale skeleton exhibit",
      "Tribal & Adivasi ornaments, tools, and crafts",
      "Coins, arms & armor, carvings & Shrimad Rajchandraji gallery"
    ],
    mapQuery: "Lady Wilson Museum Dharampur Valsad Gujarat"
  },
  {
    id: "shrimad-rajchandra-ashram",
    name: "Shrimad Rajchandra Ashram",
    area: "Shrimad Rajchandra Marg, Dharampur",
    distance: "3 km from Dharampur",
    timing: "Daytime (Check Ashram schedule)",
    fee: "Free",
    duration: "2–3 hrs",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Spiritual Landmark",
    images: ["images/real-raj-sabhagruh.jpg", "images/real-srmd-ashram.jpg", "images/spiritual.jpg"],
    desc: "International headquarters of SRMD set across a lush green hillock, famous for tranquil meditation spaces, architectural grandeur, and humanitarian service.",
    highlights: [
      "Raj Sabhagruh — 40-meter architectural landmark & meditation hall",
      "Peaceful hillside campus overlooking green valleys",
      "Yoga, satsangs & quiet reflection zones"
    ],
    mapQuery: "Shrimad Rajchandra Ashram Dharampur Valsad Gujarat"
  },
  {
    id: "tithal-beach",
    name: "Tithal Beach & Seaside Temples",
    area: "Valsad Coast, Gujarat",
    distance: "5 km from Valsad • 33 km from Dharampur",
    timing: "Open 24 hrs (Evenings best)",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Oct – Jun",
    categories: ["beaches", "spiritual", "oneday"],
    badge: "Black-Sand Coast",
    images: ["images/real-tithal.jpg", "images/real-tithal-sunset.jpg", "images/beaches.jpg"],
    desc: "Valsad's signature golden-black sand beach along the Arabian Sea, loved for breezy sunsets, coastal street food, and two peaceful seaside temples.",
    highlights: [
      "Intricately carved Swaminarayan Temple overlooking the sea",
      "Nearby Sai Baba Temple & coastal promenade",
      "Famous evening street snacks, camel & horse rides"
    ],
    mapQuery: "Tithal Beach Valsad Gujarat"
  },
  {
    id: "bilpudi-waterfalls",
    name: "Bilpudi Twin Waterfalls (Mavli Mata)",
    area: "Bilpudi, Dharampur",
    distance: "10–12 km from Dharampur",
    timing: "7:00 AM – 6:00 PM",
    fee: "Free",
    duration: "1.5–2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "oneday", "hidden"],
    badge: "Twin Waterfall",
    images: ["images/waterfalls.jpg", "images/ghat-stream.jpg"],
    desc: "Twin cascading streams dropping into a rocky forest gorge near the local Mavli Mata shrine, offering raw monsoon beauty just outside Dharampur town.",
    highlights: [
      "Twin streams (also called Jhari / Jodiya Waterfall)",
      "Surrounded by dense green Sahyadri hills",
      "Easy half-day detour on the way to hills"
    ],
    mapQuery: "Bilpudi Waterfall Dharampur Valsad Gujarat"
  },
  {
    id: "parnera-hills",
    name: "Parnera Hill & Fort",
    area: "Parnera, near Valsad",
    distance: "8 km from Valsad",
    timing: "6:00 AM – 7:00 PM",
    fee: "Free",
    duration: "2–3 hrs",
    season: "All Year",
    categories: ["hills", "spiritual", "oneday"],
    badge: "Hill Fort & Trek",
    images: ["images/real-parnera-fort.jpg", "images/real-parnera-view.jpg"],
    desc: "A historic hilltop fort near Valsad offering a pleasant stone-step trek, ancient fortifications, revered temples, and sweeping views across Valsad city.",
    highlights: [
      "Family-friendly hilltop climb with scenic vistas",
      "Historic fort walls and hilltop shrines",
      "Panoramic view of Valsad and distant coastline"
    ],
    mapQuery: "Parnera Hill Valsad Gujarat"
  },
  {
    id: "district-science-centre",
    name: "District Science Centre",
    area: "Garden Road, Dharampur",
    distance: "In Dharampur (next to Museum)",
    timing: "10:00 AM – 5:30 PM",
    fee: "Nominal ticket (shows extra)",
    duration: "1.5–2 hrs",
    season: "All Year",
    categories: ["heritage", "oneday"],
    badge: "Est. 1984",
    images: ["images/science-centre.jpg"],
    desc: "Operating under the National Council of Science Museums (NCSM), featuring interactive galleries, a planetarium, 3D shows, and an outdoor Science Park.",
    highlights: [
      "Dedicated planetarium astronomy & 3D science shows",
      "Interactive popular science & perception galleries",
      "Lush outdoor Science Park with working models"
    ],
    mapQuery: "District Science Centre Dharampur Valsad Gujarat"
  },
  {
    id: "shankar-waterfall",
    name: "Shankar Waterfall (Shankar Dhod)",
    area: "Dharampur Ghat Belt",
    distance: "~20 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1–2 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden", "oneday"],
    badge: "Forest Cascade",
    images: ["images/ghat-stream.jpg", "images/waterfalls.jpg"],
    desc: "A scenic forest waterfall tucked along the winding tracks toward Wilson Hills that comes alive with roaring cascades during the rainy season.",
    highlights: [
      "Peaceful jungle trail and natural rock streams",
      "Easily combined with Wilson Hills ghat drive",
      "Quiet and uncommercialized nature spot"
    ],
    mapQuery: "Shankar Waterfall Dharampur Valsad Gujarat"
  },
  {
    id: "barumal-temple",
    name: "Barumal Mahadev Temple",
    area: "Dharampur – Wilson Hills Route",
    distance: "~14 km from Dharampur",
    timing: "6:00 AM – 8:00 PM",
    fee: "Free",
    duration: "45–60 mins",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Ancient Temple",
    images: ["images/shiva-temple.jpg"],
    desc: "A revered Lord Shiva temple nestled amid serene rural foothills along the route connecting Dharampur to Wilson Hills.",
    highlights: [
      "Calm spiritual stopover on the hill road",
      "Clean temple complex and walkthrough gallery",
      "Peaceful green surroundings"
    ],
    mapQuery: "Barumal Mahadev Temple Dharampur Valsad Gujarat"
  },
  {
    id: "pangarbari-vansda",
    name: "Vansda National Park & Pangarbari Forest",
    area: "Dharampur Foothills & Dang Border",
    distance: "~25–45 km from Dharampur",
    timing: "8:00 AM – 5:00 PM (Vansda)",
    fee: "Forest permit at gate",
    duration: "3–4 hrs",
    season: "Oct – Feb",
    categories: ["heritage", "hidden", "monsoon"],
    badge: "Wildlife & Forest",
    images: ["images/real-vansda.jpg", "images/real-vansda-2.jpg"],
    desc: "Protected Sahyadri forest corridors spanning Pangarbari near Wilson Hills, Vansda National Park, and Purna Sanctuary—rich in bamboo groves and birdlife.",
    highlights: [
      "Dense teak & bamboo forest drives",
      "Rich Western Ghats flora, fauna & birdwatching",
      "Tinasmal Three-States Viewpoint lies further south"
    ],
    mapQuery: "Vansda National Park Gujarat"
  },
  {
    id: "kaprada-waterfalls",
    name: "Kaprada Interior Waterfalls",
    area: "Kaprada Taluka, Valsad",
    distance: "~28–40 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "Half Day",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Cherrapunji of Gujarat",
    images: ["images/ghat-stream.jpg", "images/hero-hills.jpg"],
    desc: "Often called the Cherrapunji of Gujarat for heavy rainfall, Kaprada's deep forest pockets hide multi-tiered waterfalls and misty canopy roads.",
    highlights: [
      "Dense Sahyadri forest drives & stream crossings",
      "Untouched natural cascades for road-trippers",
      "Vibrant tribal countryside during rains"
    ],
    mapQuery: "Kaprada Valsad Gujarat"
  },
  {
    id: "chichozar-cascades",
    name: "Chichozar, Panch Pavli & Ghat Cascades",
    area: "Wilson Hills Ghat Roads, Dharampur",
    distance: "20–35 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Jul – Oct",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Hidden Cascades",
    images: ["images/waterfalls.jpg"],
    desc: "Lesser-known seasonal waterfalls — including Chichozar, Panch Pavli, Khanda, Hanmatmal, Ganesh, and Khoba — tucked along the hill roads.",
    highlights: [
      "Favorite route for monsoon bike & car trips",
      "Raw offbeat scenery away from crowds",
      "Carry offline maps and drinking water"
    ],
    mapQuery: "Chichozar Waterfall Dharampur Valsad Gujarat"
  },
  {
    id: "nargol-beach",
    name: "Nargol Beach",
    area: "South Valsad Coast",
    distance: "~58 km from Valsad",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Oct – May",
    categories: ["beaches", "hidden"],
    badge: "Quiet Beach",
    images: ["images/beaches.jpg", "images/real-tithal-sunset.jpg"],
    desc: "A peaceful, uncrowded coastal village beach lined with dense Casuarina groves and swaying palm trees—ideal for quiet seaside walks.",
    highlights: [
      "Calm shoreline away from city crowds",
      "Shaded Casuarina and palm tree belt",
      "Pairs well with Udvada heritage visit"
    ],
    mapQuery: "Nargol Beach Valsad Gujarat"
  },
  {
    id: "udvada",
    name: "Udvada Atash Behram",
    area: "Udvada, Valsad District",
    distance: "~22 km south of Valsad",
    timing: "Daytime (Town open all day)",
    fee: "Free (Inner sanctum Parsis only)",
    duration: "1.5–2 hrs",
    season: "All Year",
    categories: ["spiritual", "heritage"],
    badge: "Global Heritage",
    images: ["images/heritage.jpg"],
    desc: "Spiritual capital of the Zoroastrian (Parsi) community, home to the world's oldest continually burning sacred fire and charming heritage lanes.",
    highlights: [
      "Historic Parsi colonial-era bungalows & quiet lanes",
      "Renowned for traditional Parsi cuisine & bakeries",
      "Note: Inner fire temple entry is restricted to Parsis"
    ],
    mapQuery: "Udvada Atash Behram Valsad Gujarat"
  },
  {
    id: "tadkeshwar-temple",
    name: "Tadkeshwar Mahadev Temple",
    area: "Valsad Town",
    distance: "In Valsad • 32 km from Dharampur",
    timing: "6:00 AM – 8:30 PM",
    fee: "Free",
    duration: "45 mins",
    season: "All Year",
    categories: ["spiritual", "oneday"],
    badge: "Historic Temple",
    images: ["images/shiva-temple.jpg", "images/spiritual.jpg"],
    desc: "One of Valsad's oldest and most revered Lord Shiva temples, admired for its open-sky architectural heritage and peaceful devotion.",
    highlights: [
      "Prominent spiritual landmark in Valsad city",
      "Easy to combine with Tithal Beach & Parnera Hill"
    ],
    mapQuery: "Tadkeshwar Mahadev Temple Valsad Gujarat"
  },
  {
    id: "don-hill-station",
    name: "Don Hill Station",
    area: "Dang District (Beyond Dharampur/Ahwa)",
    distance: "~75 km from Dharampur",
    timing: "Open 24 hrs",
    fee: "Free",
    duration: "Half / Full Day",
    season: "Jul – Feb",
    categories: ["hills", "monsoon", "hidden"],
    badge: "Offbeat Plateau",
    images: ["images/don-plateau.jpg", "images/hero-hills.jpg"],
    desc: "A remote, uncommercialized tableland hill station higher in the Dang forests—offering rugged valleys, cool mountain winds, and deep tranquility.",
    highlights: [
      "Sweeping valley viewpoints & plateau terrain",
      "Nearby Anjani / Pandava Caves",
      "Authentic tribal forest atmosphere"
    ],
    mapQuery: "Don Hill Station Dang Gujarat"
  },
  {
    id: "girmal-gira-falls",
    name: "Girmal & Gira Waterfalls",
    area: "Dang Forest Belt",
    distance: "~50–85 km from Dharampur",
    timing: "7:00 AM – 6:00 PM",
    fee: "Free",
    duration: "2–3 hrs",
    season: "Jul – Nov",
    categories: ["waterfalls", "monsoon"],
    badge: "Mega Falls",
    images: ["images/waterfalls.jpg"],
    desc: "Two of South Gujarat's grandest waterfalls—Gira Falls near Waghai and the taller, less-crowded Girmal Waterfall plunging into a deep canyon.",
    highlights: [
      "Thunderous monsoon flow & misty cliffs",
      "Girmal offers a dramatic, quieter canyon view",
      "Great pairing with Vansda National Park"
    ],
    mapQuery: "Girmal Waterfall Dang Gujarat"
  },
  {
    id: "velvach-balram-dams",
    name: "Velvach & Balram Dams",
    area: "Dharampur – Valsad Countryside",
    distance: "~15–25 km from Dharampur",
    timing: "Daylight hours",
    fee: "Free",
    duration: "1–2 hrs",
    season: "Aug – Jan",
    categories: ["waterfalls", "monsoon", "hidden"],
    badge: "Scenic Reservoir",
    images: ["images/dam-lake.jpg"],
    desc: "Calm countryside water reservoirs surrounded by rolling green Sahyadri hills—ideal for peaceful picnics and post-monsoon photography.",
    highlights: [
      "Serene lakeside views & cool breeze",
      "Scenic rural roads right after the rains"
    ],
    mapQuery: "Velvach Dam Valsad Gujarat"
  }
];

const VISUAL_CATS = [
  { id: "all", img: "images/hero-hills.jpg", en: "All Places", gu: "બધા સ્થળો", hi: "सभी स्थान" },
  { id: "hills", img: "images/hilltop.jpg", en: "Hill Stations", gu: "હિલ સ્ટેશન", hi: "हिल स्टेशन" },
  { id: "waterfalls", img: "images/waterfalls.jpg", en: "Waterfalls & Dams", gu: "ધોધ અને ડેમ", hi: "झरने और डैम" },
  { id: "beaches", img: "images/real-tithal.jpg", en: "Beaches", gu: "દરિયાકિનારા", hi: "समुद्र तट" },
  { id: "spiritual", img: "images/real-raj-sabhagruh.jpg", en: "Temples & Ashrams", gu: "મંદિરો અને આશ્રમ", hi: "मंदिर और आश्रम" },
  { id: "heritage", img: "images/heritage.jpg", en: "Museums & Wildlife", gu: "મ્યુઝિયમ અને જંગલ", hi: "म्यूज़ियम और जंगल" }
];

const FILTERS = [
  { id: "all", en: "All Places", gu: "બધા સ્થળો", hi: "सभी स्थान" },
  { id: "hills", en: "Hills & Views", gu: "હિલ સ્ટેશન", hi: "पहाड़ और व्यू" },
  { id: "waterfalls", en: "Waterfalls & Dams", gu: "ધોધ અને ડેમ", hi: "झरने और डैम" },
  { id: "beaches", en: "Beaches", gu: "દરિયાકિનારા", hi: "समुद्र तट" },
  { id: "spiritual", en: "Temples & Spiritual", gu: "મંદિરો અને આધ્યાત્મિક", hi: "मंदिर और आध्यात्मिक" },
  { id: "heritage", en: "Heritage & Wildlife", gu: "વારસો અને વન્યજીવન", hi: "विरासत और वन्यजीव" },
  { id: "monsoon", en: "Monsoon Special", gu: "ચોમાસા સ્પેશિયલ", hi: "मानसून स्पेशल" },
  { id: "oneday", en: "1-Day Trip", gu: "૧ દિવસની ટ્રિપ", hi: "1-दिन की ट्रिप" },
  { id: "hidden", en: "Hidden Gems", gu: "ઓફબીટ સ્થળો", hi: "ऑफबीट जगहें" }
];

const GALLERY_SHOWCASE = [
  { placeId: "tithal-beach", img: "images/real-tithal.jpg", caption: "Tithal Beach, Valsad" },
  { placeId: "shrimad-rajchandra-ashram", img: "images/real-raj-sabhagruh.jpg", caption: "Raj Sabhagruh, Dharampur" },
  { placeId: "parnera-hills", img: "images/real-parnera-fort.jpg", caption: "Parnera Hill Fort, Valsad" },
  { placeId: "wilson-hills", img: "images/hilltop.jpg", caption: "Wilson Hills Chhatri" },
  { placeId: "bilpudi-waterfalls", img: "images/waterfalls.jpg", caption: "Monsoon Waterfalls, Dharampur" },
  { placeId: "pangarbari-vansda", img: "images/real-vansda.jpg", caption: "Vansda Forest Reserve" },
  { placeId: "district-science-centre", img: "images/science-centre.jpg", caption: "District Science Centre" },
  { placeId: "tithal-beach", img: "images/real-tithal-sunset.jpg", caption: "Sunset at Tithal Coast" }
];

const I18N = {
  en: {
    navExplore: "Categories",
    navPlaces: "Top Places",
    navDharampurPage: "Dharampur Story",
    navGallery: "Photo Gallery",
    navItineraries: "Trip Plans",
    myTrip: "Saved Trip",
    eyebrow: "South Gujarat • Sahyadri Hills & Arabian Coast",
    heroTitle: "Explore the Best Places in Dharampur & Valsad",
    heroDesc: "Misty Wilson Hills, cascading monsoon waterfalls in Bilpudi & Kaprada, black-sand sunsets at Tithal Beach, royal heritage at Lady Wilson Museum, and tranquil temples — complete with photos, timings, distances & travel plans.",
    ctaExplore: "Browse 18 Places",
    statHills: "Wilson Hills Altitude",
    statDist: "Valsad to Dharampur",
    statPlaces: "Hills, Falls, Beaches & Temples",
    statSeason: "Monsoon & Winter Best",
    catTitle: "Explore by Experience",
    catSub: "Pick a travel vibe to filter destinations below.",
    placesTitle: "Top Tourist Places Around Dharampur & Valsad",
    placesSub: "Real photos, visiting hours, entry fees, and distances at a glance.",
    galleryTitle: "Photo Showcase — Dharampur & Valsad",
    gallerySub: "Click any photo to view full size and place details.",
    sortFeatured: "Sort: Must-Visit First",
    sortMonsoon: "Sort: Monsoon Special",
    sortOneDay: "Sort: Quick 1-Day Trip",
    searchPlaceholder: "Search Wilson Hills, Tithal Beach, Waterfall, Museum...",
    emptyState: 'No matching places found. Try clearing your search or choosing "All Places".',
    itinTitle: "Curated 1-Day & Weekend Itineraries",
    itinSub: "Time-tested routes starting from Valsad or Dharampur.",
    itin1Title: "Wilson Hills, Waterfalls & Town Heritage",
    itin1Body: "7:30 AM drive to Wilson Hills (Marble Chhatri & viewpoints) → Monsoon stop at Bilpudi or Shankar Waterfall → Barumal Mahadev Temple → Afternoon visit to Lady Wilson Museum (10:30 AM–5 PM), District Science Centre & Shrimad Rajchandra Ashram.",
    itin2Title: "Hills + Coastal Valsad & Udvada",
    itin2Body: "Day 1: Lady Wilson Museum, Shrimad Rajchandra Ashram, waterfalls & Wilson Hills sunset. Day 2: Morning trek at Parnera Hill Fort, afternoon at Tadkeshwar Temple & Tithal Beach sunset, or coastal drive to Udvada & Nargol Beach.",
    itin3Title: "Kaprada, Vansda & Dang Falls Trail",
    itin3Body: 'Explore Kaprada’s lush forest canopy ("Cherrapunji of Gujarat"), hidden ghat cascades (Chichozar & Panch Pavli), Vansda National Park forest drive, and continue to Don Hill Station or Gira / Girmal Waterfalls.',
    guideTitle: "Distance Matrix & Essential Travel Info",
    guideSub: "Verified distances, connectivity, and seasonal tips.",
    tip1Title: "How to Reach",
    tip1Body: "Valsad Railway Station (Western Railway Mumbai–Ahmedabad route) is the main railhead. From Valsad, frequent buses, shared jeeps, and taxis connect to Dharampur (~45 min). For Wilson Hills and interior waterfalls, a car or two-wheeler is best.",
    tip2Title: "Best Season to Visit",
    tip2Body: "Monsoon (July–October) transforms Wilson Hills, Bilpudi, Kaprada, and Dang into misty green valleys with flowing waterfalls. Winter (November–February) offers clear skies for viewpoints, Parnera trek, museums, and beaches.",
    tip3Title: "Smart Travel Tips",
    tip3Body: "Carry cash and drinking water when entering Kaprada or Dang forest roads where mobile network drops. Check Lady Wilson Museum timings (10:30 AM–5 PM) before visiting, wear grip footwear at waterfalls, and respect local tribal & temple etiquette.",
    footerText: "Dharampur & Valsad Travel Guide — dharampur.work.gd",
    highlightsHeading: "Top Things to See & Do",
    drawerTitle: "Saved Trip Planner",
    copyTrip: "Copy Trip Plan",
    copiedTrip: "Copied!",
    clearTrip: "Clear",
    emptyTrip: "No places saved yet. Click \"+ Save\" on any place card to build your custom trip.",
    exploreBtn: "View Photos & Guide",
    saveBtn: "+ Save",
    savedBtn: "✓ Saved",
    openGoogleMaps: "Get Directions on Google Maps",
    lblTiming: "Timings",
    lblFee: "Entry Fee",
    lblDuration: "Duration",
    lblDistance: "Distance",
    bestSeason: "Best:",
    showing: (n) => `Showing ${n} place${n === 1 ? "" : "s"}`,
    countLabel: (n) => `${n} places`,
    photosLabel: (n) => `${n} photo${n > 1 ? "s" : ""}`,
    tripCountText: (n) => `${n} place${n === 1 ? "" : "s"} in your trip`
  },
  gu: {
    navExplore: "કેટેગરી",
    navPlaces: "ટોચના સ્થળો",
    navDharampurPage: "ધરમપુર પરિચય",
    navGallery: "ફોટો ગેલેરી",
    navItineraries: "ટ્રિપ પ્લાન",
    myTrip: "સેવ કરેલ ટ્રિપ",
    eyebrow: "દક્ષિણ ગુજરાત • સહ્યાદ્રિ પર્વતો અને અરબી સમુદ્ર",
    heroTitle: "ધરમપુર અને વલસાડના શ્રેષ્ઠ પ્રવાસન સ્થળો",
    heroDesc: "વિલ્સન હિલ્સની ધુમ્મસભરી ખીણો, બિલપુડી અને કપરાડાના ધોધ, તિથલ બીચનો સૂર્યાસ્ત, લેડી વિલ્સન મ્યુઝિયમ અને શાંત મંદિરો — ફોટા, સમય, ફી અને અંતરની સંપૂર્ણ માહિતી સાથે.",
    ctaExplore: "૧૮ સ્થળો જુઓ",
    statHills: "વિલ્સન હિલ્સ ઊંચાઈ",
    statDist: "વલસાડથી ધરમપુર",
    statPlaces: "હિલ્સ, ધોધ, બીચ અને મંદિરો",
    statSeason: "ચોમાસું અને શિયાળો શ્રેષ્ઠ",
    catTitle: "અનુભવ મુજબ શોધો",
    catSub: "નીચેથી તમારી પસંદગીની કેટેગરી પસંદ કરો.",
    placesTitle: "ધરમપુર અને વલસાડના મુખ્ય પ્રવાસન સ્થળો",
    placesSub: "વાસ્તવિક ફોટા, સમય, એન્ટ્રી ફી અને અંતરની માહિતી એક નજરે.",
    galleryTitle: "ફોટો ગેલેરી — ધરમપુર અને વલસાડ",
    gallerySub: "ફોટો મોટો જોવા અને સ્થળની વિગત માટે ક્લિક કરો.",
    sortFeatured: "ક્રમ: મુખ્ય સ્થળો",
    sortMonsoon: "ક્રમ: ચોમાસા સ્પેશિયલ",
    sortOneDay: "ક્રમ: ૧ દિવસની ટ્રિપ",
    searchPlaceholder: "વિલ્સન હિલ્સ, તિથલ બીચ, ધોધ, મ્યુઝિયમ શોધો...",
    emptyState: "કોઈ સ્થળ મળ્યું નથી. શોધ બદલો અથવા 'બધા સ્થળો' પસંદ કરો.",
    itinTitle: "૧ દિવસ અને વીકએન્ડ ટ્રિપ પ્લાન",
    itinSub: "વલસાડ અથવા ધરમપુરથી સરળ પ્રવાસ રૂટ.",
    itin1Title: "વિલ્સન હિલ્સ, ધોધ અને હેરિટેજ (૧ દિવસ)",
    itin1Body: "સવારે વિલ્સન હિલ્સ → બિલપુડી અથવા શંકર ધોધ → બરુમાળ મહાદેવ મંદિર → બપોરે લેડી વિલ્સન મ્યુઝિયમ (૧૦:૩૦–૫), સાયન્સ સેન્ટર અને શ્રીમદ રાજચંદ્ર આશ્રમ.",
    itin2Title: "હિલ્સ + વલસાડ બીચ અને ઉદવાડા (૨ દિવસ)",
    itin2Body: "દિવસ ૧: ધરમપુર મ્યુઝિયમ, આશ્રમ, ધોધ અને વિલ્સન હિલ્સ સનસેટ. દિવસ ૨: પારનેરા હિલ કિલ્લો, તડકેશ્વર મંદિર, તિથલ બીચ અથવા ઉદવાડા અને નારગોલ બીચ.",
    itin3Title: "કપરાડા, વાંસદા અને ડાંગ ફોરેસ્ટ ટ્રેઇલ",
    itin3Body: "ગુજરાતનું ચેરાપૂંજી કપરાડા, ચિચોઝર અને પાંચ પાવલી ધોધ, વાંસદા નેશનલ પાર્ક અને ડોન હિલ સ્ટેશન અથવા ગિરમાળ/ગીરા ધોધ.",
    guideTitle: "અંતર અને જરૂરી ટ્રાવેલ માહિતી",
    guideSub: "મુખ્ય શહેરોથી અંતર અને ઉપયોગી ટિપ્સ.",
    tip1Title: "કેવી રીતે પહોંચવું",
    tip1Body: "વલસાડ રેલવે સ્ટેશન મુખ્ય જંકશન છે. અહીંથી ધરમપુર (~૪૫ મિનિટ) માટે બસ અને ટેક્સી મળે છે; અંદરના ધોધ જોવા પોતાનું વાહન વધુ સારું રહે છે.",
    tip2Title: "ફરવાનો શ્રેષ્ઠ સમય",
    tip2Body: "ચોમાસામાં (જુલાઈ–ઓક્ટોબર) હરિયાળી અને ધોધ ખીલી ઉઠે છે. શિયાળામાં (નવેમ્બર–ફેબ્રુઆરી) સાફ આકાશ અને સુખદ વાતાવરણ રહે છે.",
    tip3Title: "ઉપયોગી ટિપ્સ",
    tip3Body: "કપરાડા કે ડાંગના જંગલમાં નેટવર્ક ન હોવાથી રોકડ અને પાણી સાથે રાખો. મ્યુઝિયમનો સમય (૧૦:૩૦–૫) ચેક કરીને જાઓ.",
    footerText: "ધરમપુર અને વલસાડ ટ્રાવેલ ગાઈડ — dharampur.work.gd",
    highlightsHeading: "જોવા અને કરવા જેવું",
    drawerTitle: "સેવ કરેલ ટ્રિપ પ્લાનર",
    copyTrip: "ટ્રિપ પ્લાન કોપી કરો",
    copiedTrip: "કોપી થઈ ગયું!",
    clearTrip: "સાફ કરો",
    emptyTrip: "હજુ કોઈ સ્થળ સેવ કર્યું નથી. કોઈપણ કાર્ડ પર '+ સેવ' દબાવો.",
    exploreBtn: "ફોટા અને વિગતો જુઓ",
    saveBtn: "+ સેવ",
    savedBtn: "✓ સેવ",
    openGoogleMaps: "Google Maps માં રસ્તો જુઓ",
    lblTiming: "સમય",
    lblFee: "એન્ટ્રી ફી",
    lblDuration: "સમયગાળો",
    lblDistance: "અંતર",
    bestSeason: "શ્રેષ્ઠ:",
    showing: (n) => `${n} સ્થળો બતાવે છે`,
    countLabel: (n) => `${n} સ્થળો`,
    photosLabel: (n) => `${n} ફોટા`,
    tripCountText: (n) => `${n} સ્થળો પસંદ કર્યા`
  },
  hi: {
    navExplore: "कैटेगरी",
    navPlaces: "प्रमुख स्थान",
    navDharampurPage: "धरमपुर परिचय",
    navGallery: "फोटो गैलरी",
    navItineraries: "ट्रिप प्लान",
    myTrip: "सेव की गई ट्रिप",
    eyebrow: "दक्षिण गुजरात • सह्याद्रि पहाड़ियाँ और अरब सागर तट",
    heroTitle: "धरमपुर और वलसाड की बेहतरीन घूमने की जगहें",
    heroDesc: "विल्सन हिल्स की धुंध भरी पहाड़ियाँ, बिलपुडी और कपराडा के झरने, तीथल बीच का सनसेट, लेडी विल्सन म्यूज़ियम और शांत मंदिर — फोटो, समय, एंट्री फीस और दूरी की पूरी जानकारी के साथ।",
    ctaExplore: "18 जगहें देखें",
    statHills: "विल्सन हिल्स ऊँचाई",
    statDist: "वलसाड से धरमपुर",
    statPlaces: "हिल्स, झरने, बीच और मंदिर",
    statSeason: "मानसून और सर्दी बेस्ट",
    catTitle: "एक्सपीरियंस के हिसाब से चुनें",
    catSub: "नीचे अपनी पसंद की कैटेगरी पर क्लिक करें।",
    placesTitle: "धरमपुर और वलसाड के प्रमुख पर्यटन स्थल",
    placesSub: "असली फोटो, खुलने का समय, एंट्री फीस और दूरी एक नज़र में।",
    galleryTitle: "फोटो शोकेस — धरमपुर और वलसाड",
    gallerySub: "फोटो बड़ा देखने और पूरी जानकारी के लिए क्लिक करें।",
    sortFeatured: "क्रम: प्रमुख स्थान",
    sortMonsoon: "क्रम: मानसून स्पेशल",
    sortOneDay: "क्रम: 1-दिन की ट्रिप",
    searchPlaceholder: "विल्सन हिल्स, तीथल बीच, झरना, म्यूज़ियम खोजें...",
    emptyState: 'कोई जगह नहीं मिली। सर्च साफ़ करें या "सभी स्थान" चुनें।',
    itinTitle: "1-दिन और वीकेंड ट्रिप प्लान",
    itinSub: "वलसाड या धरमपुर से शुरू होने वाले आसान रूट।",
    itin1Title: "विल्सन हिल्स, झरने और हेरिटेज (1 दिन)",
    itin1Body: "सुबह विल्सन हिल्स → बिलपुडी या शंकर झरना → बरुमाल महादेव मंदिर → दोपहर में लेडी विल्सन म्यूज़ियम (10:30 AM–5 PM), साइंस सेंटर और श्रीमद राजचंद्र आश्रम।",
    itin2Title: "हिल्स + वलसाड बीच और उदवाड़ा (2 दिन)",
    itin2Body: "दिन 1: लेडी विल्सन म्यूज़ियम, आश्रम, झरने और विल्सन हिल्स सनसेट। दिन 2: पारनेरा हिल किला, तड़केश्वर मंदिर, तीथल बीच या उदवाड़ा और नारगोल बीच।",
    itin3Title: "कपराडा, वांसदा और डांग फॉल्स ट्रेल",
    itin3Body: "गुजरात का चेरापूंजी कपराडा, चिचोज़र और पांच पावली झरने, वांसदा नेशनल पार्क और डॉन हिल स्टेशन या गिरमाल/गीरा झरना।",
    guideTitle: "दूरी और ज़रूरी ट्रैवल जानकारी",
    guideSub: "प्रमुख शहरों से दूरी, ट्रांसपोर्ट और मौसम की जानकारी।",
    tip1Title: "कैसे पहुँचें",
    tip1Body: "वलसाड रेलवे स्टेशन मुख्य रेल जंक्शन है। यहाँ से धरमपुर (~45 मिनट) के लिए बस व टैक्सी आसानी से मिलती हैं; अंदरूनी झरनों के लिए अपनी गाड़ी बेहतर रहती है।",
    tip2Title: "घूमने का सबसे अच्छा समय",
    tip2Body: "मानसून (जुलाई–अक्टूबर) में हरियाली और झरने अपने चरम पर होते हैं। सर्दी (नवंबर–फरवरी) में मौसम सुहावना और नज़ारे बिल्कुल साफ़ रहते हैं।",
    tip3Title: "स्मार्ट ट्रैवल टिप्स",
    tip3Body: "कपराडा या डांग के जंगल में नेटवर्क कम रहता है, इसलिए कैश और पानी साथ रखें। म्यूज़ियम का समय (10:30 AM–5 PM) देखकर निकलें।",
    footerText: "धरमपुर और वलसाड ट्रैवल गाइड — dharampur.work.gd",
    highlightsHeading: "देखने और करने लायक खास बातें",
    drawerTitle: "सेव की गई ट्रिप प्लानर",
    copyTrip: "ट्रिप प्लान कॉपी करें",
    copiedTrip: "कॉपी हो गया!",
    clearTrip: "साफ़ करें",
    emptyTrip: "अभी कोई जगह सेव नहीं की गई। किसी भी कार्ड पर '+ सेव' दबाएं।",
    exploreBtn: "फोटो और गाइड देखें",
    saveBtn: "+ सेव",
    savedBtn: "✓ सेव",
    openGoogleMaps: "Google Maps पर रास्ता देखें",
    lblTiming: "समय",
    lblFee: "एंट्री फीस",
    lblDuration: "अवधि",
    lblDistance: "दूरी",
    bestSeason: "बेस्ट:",
    showing: (n) => `${n} जगहें दिख रही हैं`,
    countLabel: (n) => `${n} जगहें`,
    photosLabel: (n) => `${n} फोटो`,
    tripCountText: (n) => `${n} जगहें आपकी ट्रिप में हैं`
  }
};

let currentLang = "en";
let activeFilter = "all";
let searchQuery = "";
let sortMode = "featured";
let savedIds = JSON.parse(localStorage.getItem("dharampur_trip_ids") || "[]");
let activeModalPlace = null;

const visualCatsEl = document.getElementById("visualCats");
const filterBar = document.getElementById("filterBar");
const placesGrid = document.getElementById("placesGrid");
const photoGalleryEl = document.getElementById("photoGallery");
const heroSearchInput = document.getElementById("heroSearchInput");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

const placeModal = document.getElementById("placeModal");
const tripDrawer = document.getElementById("tripDrawer");
const tripCountBadge = document.getElementById("tripCountBadge");
const tripList = document.getElementById("tripList");
const drawerSub = document.getElementById("drawerSub");
const copyTripBtn = document.getElementById("copyTripBtn");

function mapUrlFor(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`;
}

function saveTripStorage() {
  localStorage.setItem("dharampur_trip_ids", JSON.stringify(savedIds));
  tripCountBadge.textContent = String(savedIds.length);
  renderTripDrawer();
}

function toggleTripId(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((x) => x !== id);
  } else {
    savedIds.push(id);
  }
  saveTripStorage();
  renderCards();
  if (activeModalPlace && activeModalPlace.id === id) {
    updateModalTripButton(activeModalPlace);
  }
}

function getFilteredPlaces() {
  const q = searchQuery.trim().toLowerCase();
  const list = PLACES.filter((p) => {
    const matchesFilter = activeFilter === "all" || p.categories.includes(activeFilter);
    if (!matchesFilter) return false;
    if (!q) return true;
    const blob = `${p.name} ${p.area} ${p.badge} ${p.desc} ${p.highlights.join(" ")}`.toLowerCase();
    return blob.includes(q);
  });

  if (sortMode === "monsoon") {
    return [...list].sort((a, b) => Number(b.categories.includes("monsoon")) - Number(a.categories.includes("monsoon")));
  }
  if (sortMode === "oneday") {
    return [...list].sort((a, b) => Number(b.categories.includes("oneday")) - Number(a.categories.includes("oneday")));
  }
  return list;
}

function renderVisualCats() {
  const dict = I18N[currentLang];
  visualCatsEl.innerHTML = "";
  VISUAL_CATS.forEach((vc) => {
    const count = vc.id === "all" ? PLACES.length : PLACES.filter((p) => p.categories.includes(vc.id)).length;
    const card = document.createElement("div");
    card.className = `vcat${activeFilter === vc.id ? " active" : ""}`;
    card.innerHTML = `
      <img src="${vc.img}" alt="${vc[currentLang]}" loading="lazy" />
      <div class="vcat-overlay">
        <strong>${vc[currentLang]}</strong>
        <span>${dict.countLabel(count)}</span>
      </div>
    `;
    card.addEventListener("click", () => {
      activeFilter = vc.id;
      renderVisualCats();
      renderFilters();
      renderCards();
      document.getElementById("places").scrollIntoView({ behavior: "smooth" });
    });
    visualCatsEl.appendChild(card);
  });
}

function renderFilters() {
  filterBar.innerHTML = "";
  FILTERS.forEach((f) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn${f.id === activeFilter ? " active" : ""}`;
    btn.textContent = f[currentLang];
    btn.addEventListener("click", () => {
      activeFilter = f.id;
      renderVisualCats();
      renderFilters();
      renderCards();
    });
    filterBar.appendChild(btn);
  });
}

function renderCards() {
  const dict = I18N[currentLang];
  const filtered = getFilteredPlaces();
  placesGrid.innerHTML = "";

  filtered.forEach((p) => {
    const isSaved = savedIds.includes(p.id);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-media" data-open-modal="${p.id}">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy" />
        <div class="card-media-badges">
          <span class="tag">${p.badge}</span>
          <span class="tag warm">${dict.bestSeason} ${p.season}</span>
        </div>
        ${p.images.length > 1 ? `<span class="photo-count">${dict.photosLabel(p.images.length)}</span>` : ""}
      </div>
      <div class="card-content">
        <div>
          <h3 data-open-modal="${p.id}">${p.name}</h3>
          <div class="card-area">${p.area}</div>
        </div>
        <p>${p.desc}</p>
        <div class="card-meta-grid">
          <div class="meta-cell"><small>${dict.lblDistance}</small><strong>${p.distance}</strong></div>
          <div class="meta-cell"><small>${dict.lblTiming}</small><strong>${p.timing}</strong></div>
          <div class="meta-cell"><small>${dict.lblFee}</small><strong>${p.fee}</strong></div>
          <div class="meta-cell"><small>${dict.lblDuration}</small><strong>${p.duration}</strong></div>
        </div>
        <ul class="highlights">
          ${p.highlights.slice(0, 2).map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="card-foot">
          <button class="explore-btn" type="button" data-open-modal="${p.id}">${dict.exploreBtn} &rarr;</button>
          <button class="save-btn${isSaved ? " saved" : ""}" type="button" data-toggle-trip="${p.id}">
            ${isSaved ? dict.savedBtn : dict.saveBtn}
          </button>
        </div>
      </div>
    `;

    card.querySelectorAll("[data-open-modal]").forEach((el) => {
      el.addEventListener("click", () => openModal(p));
    });
    card.querySelector("[data-toggle-trip]").addEventListener("click", () => toggleTripId(p.id));
    placesGrid.appendChild(card);
  });

  resultCount.textContent = dict.showing(filtered.length);
  emptyState.classList.toggle("hidden", filtered.length > 0);
}

function renderGalleryShowcase() {
  photoGalleryEl.innerHTML = "";
  GALLERY_SHOWCASE.forEach((item) => {
    const place = PLACES.find((p) => p.id === item.placeId);
    const tile = document.createElement("div");
    tile.className = "gallery-tile";
    tile.innerHTML = `
      <img src="${item.img}" alt="${item.caption}" loading="lazy" />
      <div class="gallery-cap">
        <strong>${item.caption}</strong>
        <span>${place ? place.area : "Dharampur & Valsad"}</span>
      </div>
    `;
    tile.addEventListener("click", () => {
      if (place) openModal(place, item.img);
    });
    photoGalleryEl.appendChild(tile);
  });
}

function updateModalTripButton(place) {
  const dict = I18N[currentLang];
  const btn = document.getElementById("modalTripBtn");
  const isSaved = savedIds.includes(place.id);
  btn.textContent = isSaved ? dict.savedBtn : dict.saveBtn;
  btn.classList.toggle("saved", isSaved);
}

function openModal(place, initialImg) {
  activeModalPlace = place;
  const dict = I18N[currentLang];
  const modalImg = document.getElementById("modalImg");
  const thumbsEl = document.getElementById("modalThumbs");
  const activeSrc = initialImg || place.images[0];

  modalImg.src = activeSrc;
  modalImg.alt = place.name;

  thumbsEl.innerHTML = "";
  if (place.images.length > 1) {
    place.images.forEach((src) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `modal-thumb${src === activeSrc ? " active" : ""}`;
      btn.innerHTML = `<img src="${src}" alt="${place.name}" />`;
      btn.addEventListener("click", () => {
        modalImg.src = src;
        thumbsEl.querySelectorAll(".modal-thumb").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
      thumbsEl.appendChild(btn);
    });
  }

  document.getElementById("modalBadge").textContent = place.badge;
  document.getElementById("modalSeason").textContent = `${dict.bestSeason} ${place.season}`;
  document.getElementById("modalTitle").textContent = place.name;
  document.getElementById("modalArea").textContent = place.area;
  document.getElementById("modalTiming").textContent = place.timing;
  document.getElementById("modalFee").textContent = place.fee;
  document.getElementById("modalDuration").textContent = place.duration;
  document.getElementById("modalDistance").textContent = place.distance;
  document.getElementById("modalDesc").textContent = place.desc;
  document.getElementById("modalHighlights").innerHTML = place.highlights.map((h) => `<li>${h}</li>`).join("");

  const mapLink = document.getElementById("modalMapLink");
  mapLink.href = mapUrlFor(place);
  mapLink.textContent = `${dict.openGoogleMaps} ↗`;
  updateModalTripButton(place);
  placeModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  activeModalPlace = null;
  placeModal.classList.add("hidden");
  document.body.style.overflow = "";
}

function renderTripDrawer() {
  const dict = I18N[currentLang];
  const selected = PLACES.filter((p) => savedIds.includes(p.id));
  drawerSub.textContent = dict.tripCountText(selected.length);
  if (!selected.length) {
    tripList.innerHTML = `<p class="empty-state">${dict.emptyTrip}</p>`;
    return;
  }
  tripList.innerHTML = "";
  selected.forEach((p, idx) => {
    const item = document.createElement("div");
    item.className = "trip-item";
    item.innerHTML = `
      <img src="${p.images[0]}" alt="${p.name}" />
      <div class="trip-item-info">
        <strong>${idx + 1}. ${p.name}</strong>
        <span>${p.distance} • ${p.duration}</span>
      </div>
      <button class="trip-remove" type="button" aria-label="Remove">&times;</button>
    `;
    item.querySelector(".trip-remove").addEventListener("click", () => toggleTripId(p.id));
    tripList.appendChild(item);
  });
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  heroSearchInput.placeholder = dict.searchPlaceholder;
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  renderVisualCats();
  renderFilters();
  renderCards();
  renderTripDrawer();
  if (activeModalPlace) openModal(activeModalPlace);
}

heroSearchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCards();
});

sortSelect.addEventListener("change", (e) => {
  sortMode = e.target.value;
  renderCards();
});

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.getElementById("modalTripBtn").addEventListener("click", () => {
  if (activeModalPlace) toggleTripId(activeModalPlace.id);
});

document.getElementById("tripToggleBtn").addEventListener("click", () => {
  tripDrawer.classList.remove("hidden");
  renderTripDrawer();
});

document.querySelectorAll("[data-close-drawer]").forEach((el) => {
  el.addEventListener("click", () => tripDrawer.classList.add("hidden"));
});

document.getElementById("clearTripBtn").addEventListener("click", () => {
  savedIds = [];
  saveTripStorage();
  renderCards();
});

copyTripBtn.addEventListener("click", async () => {
  const selected = PLACES.filter((p) => savedIds.includes(p.id));
  if (!selected.length) return;
  const text = selected
    .map((p, i) => `${i + 1}. ${p.name} (${p.distance}, ${p.timing}) - ${mapUrlFor(p)}`)
    .join("\n");
  try {
    await navigator.clipboard.writeText(`My Dharampur & Valsad Trip:\n${text}`);
    copyTripBtn.textContent = I18N[currentLang].copiedTrip;
    setTimeout(() => { copyTripBtn.textContent = I18N[currentLang].copyTrip; }, 1600);
  } catch (_) {}
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    tripDrawer.classList.add("hidden");
  }
});

saveTripStorage();
renderGalleryShowcase();
applyLanguage("en");
