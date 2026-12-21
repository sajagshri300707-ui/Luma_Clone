export const HERO_CARD_PAIRS = Array.from({ length: 21 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return {
    id: num,
    cover: `https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=240,height=240/landing/c${num}.webp`,
    reveal: `https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=240,height=240/landing/e${num}.webp`,
  };
});

export const HEART_EMOJI_URL = "https://images.lumacdn.com/themes/emoji/heart.webp";

export const HERO_CARD_SLOTS = [
  { fx: -0.09, fy: 0.95, sizePx: 220, z: 1.2, clamp: "y" },
  { fx: 0.55, fy: 0.72, sizePx: 165, z: 0.4, clamp: "x", pad: 8 },
  { fx: -0.5, fy: 0.6, sizePx: 150, z: -0.6, clamp: "x", pad: 30 },
  {
    fx: -0.82,
    fy: 0.28,
    sizePx: 115,
    z: -1.4,
    clamp: "x",
    smallFx: -0.7,
    smallSizePx: 130,
  },
  { fx: -0.66, fy: -0.16, sizePx: 185, z: 0.9, clamp: "x", pad: 14 },
  { fx: 0.83, fy: 0.26, sizePx: 145, z: -1, clamp: "x", pad: 34 },
  { fx: 0.47, fy: -0.12, sizePx: 135, z: -1.6, clamp: "x", pad: 16, omitSmall: true },
  { fx: 0.68, fy: -0.5, sizePx: 160, z: 0.2, clamp: "x", pad: 34 },
  { fx: -0.38, fy: -0.75, sizePx: 165, z: -0.4, clamp: "y" },
  { fx: 0.28, fy: -0.95, sizePx: 230, z: 1.4, clamp: "y" },
  { fx: -0.97, fy: -0.75, sizePx: 200, z: 0.6, clamp: "x" },
  // 5 extra ultrawide slots (minWidth: 1600)
  { fx: 0.23, fy: 0.88, sizePx: 170, z: 0.8, clamp: "y", ultrawideOnly: true },
  { fx: -0.78, fy: 0.72, sizePx: 140, z: -1.2, clamp: "x", ultrawideOnly: true },
  { fx: 0.9, fy: -0.15, sizePx: 130, z: 0.5, clamp: "x", ultrawideOnly: true },
  { fx: -0.05, fy: -0.98, sizePx: 180, z: -0.2, clamp: "y", ultrawideOnly: true },
  { fx: -0.62, fy: -0.88, sizePx: 140, z: -0.9, clamp: "y", ultrawideOnly: true },
];

export const UPCOMING_MAJOR_EVENTS = [
  {
    slug: "neurips-paris",
    title: "NeurIPS Paris",
    dateRange: "09/12 - 13/12",
    city: "Paris",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=40,height=40/calendars/zq/a03239e4-68fa-4c3c-afed-546d18a64c8f.png",
    cardAccent: "#532373",
    glowStart: "#b278de",
    glowEnd: "#b876da",
    subscribers: "733 Subscribers",
    eventsCount: "1 Event",
    description:
      "Community workshops, research socials, and partner side events happening alongside NeurIPS Paris.",
  },
  {
    slug: "ces",
    title: "CES",
    dateRange: "06/01 - 09/01",
    city: "Las Vegas",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=40,height=40/calendars/29/89008e6c-50fe-4e29-98e2-3160c029f070.png",
    cardAccent: "#1f2354",
    glowStart: "#7988f3",
    glowEnd: "#7788f3",
    subscribers: "4.2k Subscribers",
    eventsCount: "18 Events",
    description:
      "Founder mixers, hardware demos, and private evening receptions across Las Vegas during CES.",
  },
  {
    slug: "nrf",
    title: "NRF",
    dateRange: "10/01 - 12/01",
    city: "New York",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=40,height=40/calendars/zg/866ced50-f160-4fb7-8739-d8885fb57a1d",
    cardAccent: "#131517",
    glowStart: "#d4d4d4",
    glowEnd: "#d4d4d4",
    subscribers: "1.9k Subscribers",
    eventsCount: "9 Events",
    description:
      "Retail innovation breakfasts, commerce founder dinners, and after-hours meetups during NRF in NYC.",
  },
  {
    slug: "jpm-healthcare-conference",
    title: "J.P. Morgan Healthcare Conference",
    dateRange: "11/01 - 14/01",
    city: "San Francisco",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=40,height=40/calendars/ym/8be51f91-8261-46e7-aeb7-590a735542ed",
    glowStart: "#d4d4d4",
    glowEnd: "#d4d4d4",
    subscribers: "3.1k Subscribers",
    eventsCount: "24 Events",
    description:
      "Biotech, digital health, and life sciences investor gatherings around Union Square in San Francisco.",
  },
];

export const GLOBAL_COMMUNITIES = [
  {
    slug: "readingrhythms-global",
    name: "Reading Rhythms Global",
    description:
      "Not a book club. A reading party. Read with friends to live music & curated playlists!",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=48,height=48/calendars/ni/4f930fb4-2ff5-4e98-8f46-7107a8c6b7cb",
    subscribers: "48k Subscribers",
    location: "Global",
    accentColor: "#D5AD37",
  },
  {
    slug: "buildercommunityanz",
    name: "Build Club",
    description:
      "The most collaborative AI community in the world (50+ Cities, 30K+ community)",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=48,height=48/calendars/xv/cd043d3e-0ce7-490f-9970-f27a79399858",
    subscribers: "30k Subscribers",
    location: "50+ Cities",
    accentColor: "#5773CF",
  },
  {
    slug: "southparkcommons-events",
    name: "South Park Commons",
    description:
      "SPC is a home for frontier technologists and founders pursuing their most ambitious work. To learn more or apply, visit southparkcommons.com.",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=48,height=48/calendars/zd/801eab25-f945-44b2-8d32-29a455bd485d",
    subscribers: "27k Subscribers",
    location: "SF · NYC · Bengaluru",
    accentColor: "#d4d4d4",
  },
  {
    slug: "design",
    name: "Design Buddies",
    description:
      "Events for all creatives across SF/LA, online, and the world! Hosted by Design Buddies, the world's largest design community (https://designbuddies.community). Founded by Grace Ling",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=48,height=48/calendars/pt/e584cc5b-7a57-4f13-ab7a-2abcb3a4c1a9",
    subscribers: "64k Subscribers",
    location: "SF · LA · Online",
    accentColor: "#fc8db4",
  },
  {
    slug: "spacexsi-community",
    name: "SpaceXSI Community",
    description: "SpaceXSI community events in 250+ cities",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=48,height=48/uploads/at/90b5bc7e-a384-4db6-bdd2-0fd2130ffca3.png",
    subscribers: "19k Subscribers",
    location: "250+ Cities",
    accentColor: "#d4d4d4",
  },
  {
    slug: "coffeeclubworldwide",
    name: "Creative Coffee Club",
    description:
      "Unique experiences for creatives and builders in... 📍 NYC · Philly · Seattle · Toronto · Chicago · LA · Austin · Boston · SF · Nashville · Houston · Phoenix · Miami",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=48,height=48/calendars/i2/63802dd5-e4ec-41e5-8559-35f64795e652.png",
    subscribers: "22k Subscribers",
    location: "North America",
    accentColor: "#eaad24",
  },
  {
    slug: "deepmind",
    name: "Google DeepMind",
    description: "Connect with the Google DeepMind Developer Experience Team",
    avatar:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=48,height=48/calendars/ph/5ee73ff7-6554-47d8-8505-4306f1091baa.jpg",
    subscribers: "41k Subscribers",
    location: "London · SF · Tokyo",
    accentColor: "#4493ff",
  },
];

export const CATEGORIES = [
  {
    slug: "family",
    name: "Family",
    eventCount: "454 Events",
    subscribers: "18k Subscribers",
    description:
      "Weekend workshops, kid-friendly markets, museum mornings, and neighborhood gatherings for families.",
    cardAccent: "#AE6BCF",
    glow: "#b975da",
    icon: "https://images.lumacdn.com/uploads/aq/f5fbdde4-46a9-4d9e-b730-7144b3c0e335.png",
    showcaseImage: HERO_CARD_PAIRS[8].reveal,
    keywords: ["KIDS", "WORKSHOPS", "PARKS", "COMMUNITY"],
  },
  {
    slug: "books",
    name: "Books",
    eventCount: "451 Events",
    subscribers: "34k Subscribers",
    description:
      "Reading parties, author talks, independent bookstore nights, and silent reading meetups.",
    cardAccent: "#D5AD37",
    glow: "#b08c19",
    icon: "https://images.lumacdn.com/uploads/3g/f33c0b3c-9090-40bb-b99c-875b534bcee4.png",
    showcaseImage: HERO_CARD_PAIRS[4].reveal,
    keywords: ["READING", "AUTHORS", "CLUBS", "ZINES"],
  },
  {
    slug: "games",
    name: "Games",
    eventCount: "366 Events",
    subscribers: "25k Subscribers",
    description:
      "Board game nights, indie playtests, chess clubs, and local tournament nights.",
    cardAccent: "#AF7A35",
    glow: "#c58324",
    icon: "https://images.lumacdn.com/uploads/mp/c65f64de-a537-4867-b7e6-7eedd3470c82.png",
    showcaseImage: HERO_CARD_PAIRS[11].reveal,
    keywords: ["BOARD GAMES", "CHESS", "POKER", "INDIE"],
  },
  {
    slug: "tech",
    name: "Tech",
    eventCount: "2k Events",
    subscribers: "164k Subscribers",
    description:
      "Developer meetups, demo nights, founder dinners, and hardware showcases around the world.",
    cardAccent: "#5773CF",
    glow: "#6b8bf5",
    icon: "https://images.lumacdn.com/uploads/v7/3f6baafa-d90d-4013-9853-0fa10331f796.png",
    showcaseImage: HERO_CARD_PAIRS[1].reveal,
    keywords: ["STARTUPS", "DEV", "DEMO DAY", "SYSTEMS"],
  },
  {
    slug: "food",
    name: "Food & Drink",
    eventCount: "345 Events",
    subscribers: "29k Subscribers",
    description:
      "Supper clubs, coffee tastings, natural wine nights, and pop-up chef dinners.",
    cardAccent: "#D58530",
    glow: "#cc7f2b",
    icon: "https://images.lumacdn.com/uploads/36/a77db635-cb3b-4720-9758-2bc9dae948e4.png",
    showcaseImage: HERO_CARD_PAIRS[9].reveal,
    keywords: ["DINNER", "COFFEE", "COCKTAILS", "SUPPER CLUB"],
  },
  {
    slug: "ai",
    name: "AI",
    eventCount: "2k Events",
    subscribers: "121k Subscribers",
    description:
      "Join a hackathon, learn about LLMs and prompt engineering, or connect with other AI practitioners.",
    cardAccent: "#D96D9B",
    glow: "#ea5f9e",
    icon: "https://images.lumacdn.com/uploads/0z/c1143c0e-a2ab-4434-b82b-80b0ba3ec2f0.png",
    showcaseImage: HERO_CARD_PAIRS[15].reveal,
    keywords: ["GPT", "LLM", "MACHINE LEARNING", "REASONING MODELS"],
  },
  {
    slug: "running",
    name: "Running",
    eventCount: "391 Events",
    subscribers: "42k Subscribers",
    description:
      "Social 5Ks, morning track sessions, coffee run clubs, and marathon shakeout runs.",
    cardAccent: "#87A747",
    glow: "#769d2c",
    icon: "https://images.lumacdn.com/uploads/9f/9a31599b-38be-49c8-9c46-dfa19becb9ad.png",
    showcaseImage: HERO_CARD_PAIRS[10].reveal,
    keywords: ["5K", "RUN CLUB", "TRACK", "MARATHON"],
  },
  {
    slug: "arts",
    name: "Arts & Culture",
    eventCount: "2k Events",
    subscribers: "87k Subscribers",
    description:
      "Gallery openings, live listening sessions, print workshops, and independent cinema nights.",
    cardAccent: "#AEA73C",
    glow: "#99941a",
    icon: "https://images.lumacdn.com/uploads/u8/5eeba5a4-d305-4bc1-9017-329937813f30.png",
    showcaseImage: HERO_CARD_PAIRS[3].reveal,
    keywords: ["GALLERY", "MUSIC", "DESIGN", "FILM"],
  },
  {
    slug: "climate",
    name: "Climate",
    eventCount: "285 Events",
    subscribers: "24k Subscribers",
    description:
      "Clean energy talks, urban gardening mornings, climate tech salons, and sustainability workshops.",
    cardAccent: "#60AD57",
    glow: "#4da346",
    icon: "https://images.lumacdn.com/uploads/on/19946552-9254-41de-b105-d086a2e4ac68.png",
    showcaseImage: HERO_CARD_PAIRS[7].reveal,
    keywords: ["CLEAN TECH", "ENERGY", "EARTH", "SUSTAINABILITY"],
  },
  {
    slug: "fitness",
    name: "Fitness",
    eventCount: "1k Events",
    subscribers: "54k Subscribers",
    description:
      "Group HIIT, pickleball socials, outdoor bootcamps, and climbing meetups.",
    cardAccent: "#5DA3C9",
    glow: "#00a1f1",
    icon: "https://images.lumacdn.com/uploads/7b/f3930d36-b2f2-4df3-8db6-798df9b0897f.png",
    showcaseImage: HERO_CARD_PAIRS[12].reveal,
    keywords: ["TRAINING", "PICKLEBALL", "CLIMBING", "CYCLING"],
  },
  {
    slug: "wellness",
    name: "Wellness",
    eventCount: "666 Events",
    subscribers: "38k Subscribers",
    description:
      "Breathwork gatherings, rooftop yoga, sound baths, and cold plunge mornings.",
    cardAccent: "#73AFBB",
    glow: "#00a8cf",
    icon: "https://images.lumacdn.com/uploads/y5/4f225f49-0c10-4bba-b1cb-77ae216268ac.png",
    showcaseImage: HERO_CARD_PAIRS[14].reveal,
    keywords: ["YOGA", "BREATHWORK", "MINDFULNESS", "SAUNA"],
  },
  {
    slug: "crypto",
    name: "Crypto",
    eventCount: "304 Events",
    subscribers: "51k Subscribers",
    description:
      "Protocol workshops, zero-knowledge study groups, ecosystem mixers, and builder hackathons.",
    cardAccent: "#806AD6",
    glow: "#9880ea",
    icon: "https://images.lumacdn.com/uploads/yl/096bc517-f9fc-49fe-befd-401e29cc4662.png",
    showcaseImage: HERO_CARD_PAIRS[16].reveal,
    keywords: ["ONCHAIN", "ZK", "SOLANA", "ETHEREUM"],
  },
];

export const CONTINENTS = [
  { id: "apac", label: "Asia & Pacific" },
  { id: "europe", label: "Europe" },
  { id: "africa", label: "Africa" },
  { id: "na", label: "North America" },
  { id: "sa", label: "South America" },
];

export const CITIES_BY_REGION = {
  apac: [
    { slug: "auckland", name: "Auckland", eventCount: "1 Event", color: "#af74c4", icon: "https://images.lumacdn.com/discovery/auckland-icon.png", region: "apac" },
    { slug: "bangkok", name: "Bangkok", eventCount: "12 Events", color: "#e39936", icon: "https://images.lumacdn.com/discovery/bangkok-icon.png", region: "apac" },
    { slug: "bengaluru", name: "Bengaluru", eventCount: "18 Events", color: "#a89925", icon: "https://images.lumacdn.com/discovery/bangalore-icon.png", region: "apac" },
    { slug: "bhopal", name: "Bhopal", eventCount: "11 Events", color: "#d97757", icon: "https://images.lumacdn.com/discovery/newdelhi-icon.png", region: "apac" },
    { slug: "brisbane", name: "Brisbane", eventCount: "0 Events", color: "#2d82e3", icon: "https://images.lumacdn.com/discovery/brisbane-icon.png", region: "apac" },
    { slug: "dubai", name: "Dubai", eventCount: "12 Events", color: "#ab52ab", icon: "https://images.lumacdn.com/discovery/dubai-icon.png", region: "apac" },
    { slug: "ho-chi-minh-city", name: "Ho Chi Minh City", eventCount: "7 Events", color: "#de674e", icon: "https://images.lumacdn.com/discovery/hcm-icon.png", region: "apac" },
    { slug: "hongkong", name: "Hong Kong", eventCount: "6 Events", color: "#4eaaba", icon: "https://images.lumacdn.com/discovery/hk-icon.png", region: "apac" },
    { slug: "honolulu", name: "Honolulu", eventCount: "1 Event", color: "#327cdb", icon: "https://images.lumacdn.com/discovery/hnl-icon.png", region: "apac" },
    { slug: "jakarta", name: "Jakarta", eventCount: "4 Events", color: "#c7a369", icon: "https://images.lumacdn.com/discovery/jakarta-icon.png", region: "apac" },
    { slug: "kuala-lumpur", name: "Kuala Lumpur", eventCount: "7 Events", color: "#9936a3", icon: "https://images.lumacdn.com/discovery/kl-icon.png", region: "apac" },
    { slug: "manila", name: "Manila", eventCount: "1 Event", color: "#7daca4", icon: "https://images.lumacdn.com/discovery/manila-icon.png", region: "apac" },
    { slug: "melbourne", name: "Melbourne", eventCount: "3 Events", color: "#afc263", icon: "https://images.lumacdn.com/discovery/mel-icon.png", region: "apac" },
    { slug: "mumbai", name: "Mumbai", eventCount: "6 Events", color: "#dc6e18", icon: "https://images.lumacdn.com/discovery/mumbai-icon.png", region: "apac" },
    { slug: "new-delhi", name: "New Delhi", eventCount: "6 Events", color: "#d6826b", icon: "https://images.lumacdn.com/discovery/newdelhi-icon.png", region: "apac" },
    { slug: "osaka", name: "Osaka", eventCount: "6 Events", color: "#d072d4", icon: "https://images.lumacdn.com/discovery/osaka-icon.png", region: "apac" },
    { slug: "seoul", name: "Seoul", eventCount: "8 Events", color: "#7fabeb", icon: "https://images.lumacdn.com/discovery/seoul-icon.png", region: "apac" },
    { slug: "singapore", name: "Singapore", eventCount: "27 Events", color: "#6f802b", icon: "https://images.lumacdn.com/discovery/sg-icon.png", region: "apac" },
    { slug: "sydney", name: "Sydney", eventCount: "10 Events", color: "#da9634", icon: "https://images.lumacdn.com/discovery/sydney-icon.png", region: "apac" },
    { slug: "taipei", name: "Taipei", eventCount: "13 Events", color: "#7173d1", icon: "https://images.lumacdn.com/discovery/taipei-icon.png", region: "apac" },
    { slug: "tel-aviv", name: "Tel Aviv-Yafo", eventCount: "15 Events", color: "#f39050", icon: "https://images.lumacdn.com/discovery/telaviv-icon.png", region: "apac" },
    { slug: "tokyo", name: "Tokyo", eventCount: "29 Events", color: "#e69f93", icon: "https://images.lumacdn.com/discovery/tokyo-icon.png", region: "apac" },
  ],
  europe: [
    { slug: "amsterdam", name: "Amsterdam", eventCount: "21 Events", color: "#de475e", icon: "https://images.lumacdn.com/discovery/ams-icon.png", region: "europe" },
    { slug: "barcelona", name: "Barcelona", eventCount: "27 Events", color: "#1e72be", icon: "https://images.lumacdn.com/discovery/bcn-icon.png", region: "europe" },
    { slug: "berlin", name: "Berlin", eventCount: "32 Events", color: "#47b4d6", icon: "https://images.lumacdn.com/discovery/berlin-icon.png", region: "europe" },
    { slug: "brussels", name: "Brussels", eventCount: "4 Events", color: "#2c7ac0", icon: "https://images.lumacdn.com/discovery/brussels-icon.png", region: "europe" },
    { slug: "budapest", name: "Budapest", eventCount: "0 Events", color: "#e49e57", icon: "https://images.lumacdn.com/discovery/budapest-icon.png", region: "europe" },
    { slug: "copenhagen", name: "Copenhagen", eventCount: "6 Events", color: "#d59469", icon: "https://images.lumacdn.com/discovery/cph-icon.png", region: "europe" },
    { slug: "dublin", name: "Dublin", eventCount: "4 Events", color: "#f5a55d", icon: "https://images.lumacdn.com/discovery/dublin-icon.png", region: "europe" },
    { slug: "frankfurt", name: "Frankfurt", eventCount: "5 Events", color: "#c94726", icon: "https://images.lumacdn.com/discovery/frankfurt-icon.png", region: "europe" },
    { slug: "geneva", name: "Geneva", eventCount: "5 Events", color: "#147cb8", icon: "https://images.lumacdn.com/discovery/geneva-icon.png", region: "europe" },
    { slug: "hamburg", name: "Hamburg", eventCount: "6 Events", color: "#3c78cb", icon: "https://images.lumacdn.com/discovery/hamburg-icon.png", region: "europe" },
    { slug: "helsinki", name: "Helsinki", eventCount: "10 Events", color: "#07a395", icon: "https://images.lumacdn.com/discovery/helsinki-icon.png", region: "europe" },
    { slug: "istanbul", name: "Istanbul", eventCount: "15 Events", color: "#fc6707", icon: "https://images.lumacdn.com/discovery/istanbul-icon.png", region: "europe" },
    { slug: "lausanne", name: "Lausanne", eventCount: "4 Events", color: "#8fb017", icon: "https://images.lumacdn.com/discovery/lausanne-icon.png", region: "europe" },
    { slug: "lisbon", name: "Lisbon", eventCount: "12 Events", color: "#df7440", icon: "https://images.lumacdn.com/discovery/lisbon-icon.png", region: "europe" },
    { slug: "london", name: "London", eventCount: "32 Events", color: "#e89800", icon: "https://images.lumacdn.com/discovery/london-icon.png", region: "europe" },
    { slug: "madrid", name: "Madrid", eventCount: "12 Events", color: "#c2bc4f", icon: "https://images.lumacdn.com/discovery/madrid-icon.png", region: "europe" },
    { slug: "milan", name: "Milan", eventCount: "9 Events", color: "#916a4a", icon: "https://images.lumacdn.com/discovery/milan-icon.png", region: "europe" },
    { slug: "munich", name: "Munich", eventCount: "15 Events", color: "#eaad3b", icon: "https://images.lumacdn.com/discovery/munich-icon.png", region: "europe" },
    { slug: "oslo", name: "Oslo", eventCount: "5 Events", color: "#e6a865", icon: "https://images.lumacdn.com/discovery/oslo-icon.png", region: "europe" },
    { slug: "paris", name: "Paris", eventCount: "19 Events", color: "#ce8f5c", icon: "https://images.lumacdn.com/discovery/paris-icon.png", region: "europe" },
    { slug: "prague", name: "Prague", eventCount: "6 Events", color: "#7a51f5", icon: "https://images.lumacdn.com/discovery/prague-icon.png", region: "europe" },
    { slug: "rome", name: "Rome", eventCount: "8 Events", color: "#e37a3f", icon: "https://images.lumacdn.com/discovery/rome-icon.png", region: "europe" },
    { slug: "stockholm", name: "Stockholm", eventCount: "11 Events", color: "#3e6bf0", icon: "https://images.lumacdn.com/discovery/stockholm-icon.png", region: "europe" },
    { slug: "vienna", name: "Vienna", eventCount: "5 Events", color: "#a54bbd", icon: "https://images.lumacdn.com/discovery/vienna-icon.png", region: "europe" },
    { slug: "warsaw", name: "Warsaw", eventCount: "8 Events", color: "#69a9db", icon: "https://images.lumacdn.com/discovery/warsaw-icon.png", region: "europe" },
    { slug: "zurich", name: "Zurich", eventCount: "15 Events", color: "#40c991", icon: "https://images.lumacdn.com/discovery/zurich-icon.png", region: "europe" },
  ],
  africa: [
    { slug: "capetown", name: "Cape Town", eventCount: "1 Event", color: "#57c9c9", icon: "https://images.lumacdn.com/discovery/capetown-icon.png", region: "africa" },
    { slug: "lagos", name: "Lagos", eventCount: "7 Events", color: "#757366", icon: "https://images.lumacdn.com/discovery/lagos-icon.png", region: "africa" },
    { slug: "nairobi", name: "Nairobi", eventCount: "4 Events", color: "#546d06", icon: "https://images.lumacdn.com/discovery/nairobi-icon.png", region: "africa" },
  ],
  na: [
    { slug: "atlanta", name: "Atlanta", eventCount: "8 Events", color: "#2f7ca9", icon: "https://images.lumacdn.com/discovery/atlanta-icon.png", region: "na" },
    { slug: "austin", name: "Austin", eventCount: "9 Events", color: "#f5b938", icon: "https://images.lumacdn.com/discovery/austin-icon.png", region: "na" },
    { slug: "boston", name: "Boston", eventCount: "16 Events", color: "#d77f30", icon: "https://images.lumacdn.com/discovery/boston-icon.png", region: "na" },
    { slug: "calgary", name: "Calgary", eventCount: "4 Events", color: "#18a2b5", icon: "https://images.lumacdn.com/discovery/calgary-icon.png", region: "na" },
    { slug: "chicago", name: "Chicago", eventCount: "20 Events", color: "#e66c9f", icon: "https://images.lumacdn.com/discovery/chicago-icon.png", region: "na" },
    { slug: "cincinnati", name: "Cincinnati", eventCount: "2 Events", color: "#db465d", icon: "https://images.lumacdn.com/discovery/cincinnati-icon.png", region: "na" },
    { slug: "dallas", name: "Dallas", eventCount: "4 Events", color: "#dbb58c", icon: "https://images.lumacdn.com/discovery/dallas-icon.png", region: "na" },
    { slug: "denver", name: "Denver", eventCount: "11 Events", color: "#e98406", icon: "https://images.lumacdn.com/discovery/denver-icon.png", region: "na" },
    { slug: "detroit", name: "Detroit", eventCount: "5 Events", color: "#cf29c4", icon: "https://images.lumacdn.com/discovery/detroit-icon.png", region: "na" },
    { slug: "edmonton", name: "Edmonton", eventCount: "4 Events", color: "#37b1b8", icon: "https://images.lumacdn.com/discovery/edmonton-icon.png", region: "na" },
    { slug: "houston", name: "Houston", eventCount: "5 Events", color: "#bc693b", icon: "https://images.lumacdn.com/discovery/houston-icon.png", region: "na" },
    { slug: "las-vegas", name: "Las Vegas", eventCount: "9 Events", color: "#e5ba47", icon: "https://images.lumacdn.com/discovery/vegas-icon.png", region: "na" },
    { slug: "la", name: "Los Angeles", eventCount: "24 Events", color: "#538f21", icon: "https://images.lumacdn.com/discovery/la-icon.png", region: "na" },
    { slug: "mexico-city", name: "Mexico City", eventCount: "5 Events", color: "#e09f5e", icon: "https://images.lumacdn.com/discovery/cdmx-icon.png", region: "na" },
    { slug: "miami", name: "Miami", eventCount: "14 Events", color: "#408dae", icon: "https://images.lumacdn.com/discovery/miami-icon.png", region: "na" },
    { slug: "minneapolis", name: "Minneapolis", eventCount: "11 Events", color: "#ba365c", icon: "https://images.lumacdn.com/discovery/minneapolis-icon.png", region: "na" },
    { slug: "montreal", name: "Montréal", eventCount: "9 Events", color: "#387eb1", icon: "https://images.lumacdn.com/discovery/montreal-icon.png", region: "na" },
    { slug: "nyc", name: "New York", eventCount: "43 Events", color: "#e08d55", icon: "https://images.lumacdn.com/discovery/nyc-icon.png", region: "na" },
    { slug: "philadelphia", name: "Philadelphia", eventCount: "17 Events", color: "#e7963f", icon: "https://images.lumacdn.com/discovery/philly-icon.png", region: "na" },
    { slug: "phoenix", name: "Phoenix", eventCount: "4 Events", color: "#d65c20", icon: "https://images.lumacdn.com/discovery/phx-icon.png", region: "na" },
    { slug: "pittsburgh", name: "Pittsburgh", eventCount: "2 Events", color: "#6e66ed", icon: "https://images.lumacdn.com/discovery/pittsburgh-icon.png", region: "na" },
    { slug: "portland", name: "Portland", eventCount: "6 Events", color: "#d7968a", icon: "https://images.lumacdn.com/discovery/portland-icon.png", region: "na" },
    { slug: "raleigh", name: "Raleigh", eventCount: "8 Events", color: "#70bf2a", icon: "https://images.lumacdn.com/discovery/raleigh-icon.png", region: "na" },
    { slug: "sacramento", name: "Sacramento", eventCount: "9 Events", color: "#34d1a7", icon: "https://images.lumacdn.com/discovery/sacramento-icon.png", region: "na" },
    { slug: "salt-lake-city", name: "Salt Lake City", eventCount: "9 Events", color: "#50afd9", icon: "https://images.lumacdn.com/discovery/slc-icon.png", region: "na" },
    { slug: "sd", name: "San Diego", eventCount: "7 Events", color: "#3ba4eb", icon: "https://images.lumacdn.com/discovery/sd-icon.png", region: "na" },
    { slug: "sf", name: "San Francisco", eventCount: "49 Events", color: "#ff6519", icon: "https://images.lumacdn.com/discovery/sf-icon.png", region: "na" },
    { slug: "seattle", name: "Seattle", eventCount: "10 Events", color: "#9198e6", icon: "https://images.lumacdn.com/discovery/seattle-icon.png", region: "na" },
    { slug: "toronto", name: "Toronto", eventCount: "20 Events", color: "#306ed1", icon: "https://images.lumacdn.com/discovery/toronto-icon.png", region: "na" },
    { slug: "vancouver", name: "Vancouver", eventCount: "9 Events", color: "#f5bd53", icon: "https://images.lumacdn.com/discovery/vancouver-icon.png", region: "na" },
    { slug: "dc", name: "Washington, DC", eventCount: "16 Events", color: "#bbb0a6", icon: "https://images.lumacdn.com/discovery/dc-icon.png", region: "na" },
    { slug: "waterloo_ca", name: "Waterloo", eventCount: "3 Events", color: "#959a65", icon: "https://images.lumacdn.com/discovery/waterloo-icon.png", region: "na" },
  ],
  sa: [
    { slug: "bogota", name: "Bogotá", eventCount: "3 Events", color: "#d28a4f", icon: "https://images.lumacdn.com/discovery/bogota-icon.png", region: "sa" },
    { slug: "buenos-aires", name: "Buenos Aires", eventCount: "8 Events", color: "#e57d6e", icon: "https://images.lumacdn.com/discovery/ba-icon.png", region: "sa" },
    { slug: "medellin", name: "Medellín", eventCount: "1 Event", color: "#4e98cf", icon: "https://images.lumacdn.com/discovery/medellin-icon.png", region: "sa" },
    { slug: "rio", name: "Rio de Janeiro", eventCount: "1 Event", color: "#5a8fc4", icon: "https://images.lumacdn.com/discovery/rio-icon.png", region: "sa" },
    { slug: "saopaulo", name: "São Paulo", eventCount: "5 Events", color: "#7f747a", icon: "https://images.lumacdn.com/discovery/sp-icon.png", region: "sa" },
  ],
};

export const ALL_CITIES = Object.values(CITIES_BY_REGION).flat();

export const HOST_PROFILES = {
  aniketsahu115: {
    handle: "aniketsahu115",
    name: "Aniket Sahu",
    avatarUrl: "https://images.lumacdn.com/uploads/gx/fd870148-ab00-4d3d-9967-ed07d6a4be0f.jpg",
    bio: "Claude Community Ambassador in India · AI & Web3 community builder and developer advocate. Supporting developers, students, founders and builders across India with Claude and Claude Code.",
    joinedAt: "March 2023",
    statsHosted: 132,
    statsAttended: 190,
    xUrl: "https://x.com/aniketsahu_115",
    linkedinUrl: "https://www.linkedin.com/in/aniketsahu115",
  },
  arun_edition: {
    handle: "arun_edition",
    name: "Arun Chandel",
    bio: "Filmmaker, Creative Director & Community Organizer at The Origin Guild in Bhopal.",
    joinedAt: "June 2024",
    statsHosted: 18,
    statsAttended: 42,
    xUrl: "https://x.com/arun_edition",
  },
  airtribe: {
    handle: "airtribe",
    name: "Airtribe",
    avatarUrl: "https://images.lumacdn.com/calendars/pt/e584cc5b-7a57-4f13-ab7a-2abcb3a4c1a9",
    bio: "Hands-on engineering workshops, AI builder summits, and developer meetups across India.",
    joinedAt: "January 2023",
    statsHosted: 94,
    statsAttended: 210,
  },
};

export const CLAUDE_COMMUNITY_CALENDAR = {
  slug: "claudecommunity",
  name: "Claude Community Events",
  avatar:
    "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=200,height=200/calendars/sb/13f86667-6d25-4717-9a58-0ccf66e330b2.jpg",
  avatarSmall:
    "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=48,height=48/calendars/sb/13f86667-6d25-4717-9a58-0ccf66e330b2.jpg",
  bannerCover:
    "https://images.lumacdn.com/calendar-cover-images/mm/66d73a89-28f0-4066-9414-e45c999ef863.png",
  bio: "Claude Community Events are supported by Anthropic and hosted globally by Claude Community Ambassadors. Meet others building with Claude and keep thinking. Learn more:",
  bioUrl: "https://claude.com/community",
  bioUrlLabel: "https://claude.com/community",
  subscribers: "60,984 Followers",
  upcomingCount: 69,
  category: "AI",
  categorySlug: "ai",
  brandColor: "#d97757",
  pageBg: "#151515",
  social: {
    instagram: "https://instagram.com/claudeai",
    x: "https://x.com/claudeai",
    youtube: "https://youtube.com/@anthropic-ai",
    linkedin: "https://linkedin.com/showcase/claude",
    website: "https://claude.ai/?utm_source=luma",
  },
  tags: [
    { label: "Build Day", count: 6 },
    { label: "Builders", count: 1 },
    { label: "Claude Code", count: 19 },
    { label: "Conversation", count: 1 },
    { label: "Developers", count: 11 },
    { label: "Everyone", count: 40 },
    { label: "Impact Lab", count: 4 },
    { label: "Industry Specific", count: 7 },
    { label: "Meetup", count: 32 },
    { label: "Workshop", count: 25 },
  ],
};

const CLAUDE_PRESENTED_BY = {
  name: CLAUDE_COMMUNITY_CALENDAR.name,
  slug: CLAUDE_COMMUNITY_CALENDAR.slug,
  avatar: CLAUDE_COMMUNITY_CALENDAR.avatarSmall,
  bio: CLAUDE_COMMUNITY_CALENDAR.bio,
  bioUrl: CLAUDE_COMMUNITY_CALENDAR.bioUrl,
  bioUrlLabel: CLAUDE_COMMUNITY_CALENDAR.bioUrlLabel,
  social: CLAUDE_COMMUNITY_CALENDAR.social,
};

const ANIKET_HOST = {
  name: "Aniket Sahu",
  handle: "aniketsahu115",
  avatar:
    "https://images.lumacdn.com/uploads/gx/fd870148-ab00-4d3d-9967-ed07d6a4be0f.jpg",
  hasX: true,
  xUrl: "https://x.com/aniketsahu_115",
};

const CLAUDE_BUILD_DAY_QUESTIONS = [
  {
    id: "exp",
    label: "What is your experience level with Claude Code?",
    type: "select",
    required: true,
    options: [
      "Daily user",
      "Regular user (multiple times per week)",
      "Occasional user",
      "New but highly interested",
    ],
  },
  {
    id: "interests",
    label:
      "What Claude Code features or capabilities are you most interested in discussing at this meetup?",
    type: "text",
    required: true,
    placeholder: "e.g. multi-agent workflows, hooks, MCP integrations...",
  },
  {
    id: "org",
    label: "Where do you work or study?",
    type: "text",
    required: true,
    placeholder: "Company, startup, or college name",
  },
  {
    id: "employees",
    label: "Number of employees at your company?",
    type: "select",
    required: true,
    options: ["1-500", "501-5000", "5000+", "n/a"],
  },
  {
    id: "github",
    label: "What is your GitHub username?",
    type: "text",
    required: true,
    placeholder: "e.g. @username",
  },
  {
    id: "role",
    label: "What is your role? (If Student, write Student)",
    type: "text",
    required: true,
    placeholder: "Student, Software Engineer, Founder...",
  },
  {
    id: "linkedin",
    label: "What is your LinkedIn profile?",
    type: "text",
    required: true,
    placeholder: "https://linkedin.com/in/...",
  },
  {
    id: "social_post",
    label:
      "Social post of the last Claude Community event you attended (preferably both X/Twitter and LinkedIn posts, to get approval fast)",
    type: "textarea",
    required: true,
    placeholder: "Paste links or write N/A if this is your first event",
  },
  {
    id: "terms",
    label: "I agree to the Claude Community Event Terms and Acknowledgments",
    type: "terms",
    required: true,
    termsUrl:
      "https://support.claude.com/en/articles/12933905-claude-community-event-terms-and-acknowledgments",
  },
  {
    id: "newsletter",
    label:
      "I would like to receive the Claude Developer Newsletter from Anthropic.",
    type: "checkbox",
    required: false,
  },
];

export const SAMPLE_EVENTS = {
  "claude-kfru": {
    slug: "claude-kfru",
    title: "Bhopal | Claude Code Build Day",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/t4/b0210282-3212-4c39-b658-e5091e373acf.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    linkColor: "#cc7458",
    dateMonth: "DEC",
    dateDay: "18",
    dateLabel: "Friday 18 December",
    timeLabel: "12:00 - 18:00",
    startIso: "2026-12-18T12:00:00+05:30",
    endIso: "2026-12-18T18:00:00+05:30",
    mockCountdown: "2d 22h",
    venue: "Location Shown Upon Approval",
    revealedVenue: "Bhopal AI Co-Working Hub · MP Nagar Zone II",
    revealedAddress: "Plot 42, Zone-II, Maharana Pratap Nagar, Bhopal, MP 462011",
    city: "Bhopal, Madhya Pradesh",
    lat: 23.260441303241873,
    lng: 77.41060207573152,
    calendarSlug: "claudecommunity",
    calendarTags: ["Build Day", "Claude Code", "Everyone"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [ANIKET_HOST],
    goingCount: 119,
    goingSummary: "Arjun, Riya and 117 others",
    hideGuestList: true,
    requirePhone: true,
    questions: CLAUDE_BUILD_DAY_QUESTIONS,
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutBlocks: [
      {
        type: "p",
        runs: [{ text: "Fable 5.2 and Mythos 5.2 is here. Let’s see what it can do." }],
      },
      {
        type: "p",
        runs: [
          { text: "Join us for the " },
          { text: "Claude Build Day", bold: true },
          { text: ", a hands-on evening by " },
          {
            text: "Claude Community Bhopal",
            href: "https://www.withclaude.in/?utm_source=luma",
          },
          {
            text: " for developers, builders, students and AI enthusiasts. Build Days happen in cities around the world right after Anthropic ships a new Claude model, so builders everywhere get to test it, push it and build with it the same week it launches.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "We will start with a look at what’s new, then it’s your turn to build. Pick one of three tracks:",
          },
        ],
      },
      {
        type: "ul",
        items: [
          [
            { text: "Delight:", bold: true },
            { text: " build something surprising, beautiful, or fun" },
          ],
          [
            { text: "Breakthrough:", bold: true },
            {
              text: " build something you couldn’t build before, using a problem the previous model couldn’t handle",
            },
          ],
          [
            { text: "Everyday:", bold: true },
            { text: " build something that solves a real problem in your life or workflow" },
          ],
        ],
      },
      {
        type: "p",
        runs: [{ text: "Work solo or in a team of two to four. Teams form on the spot." }],
      },
      {
        type: "p",
        runs: [{ text: "Agenda", bold: true }],
      },
      {
        type: "p",
        runs: [
          { text: "12:00 PM: Check-in, Welcome and team formation\n" },
          { text: "12:30 PM: Introduction, Fable 5.2 launch demo, and live demos\n" },
          { text: "01:15 PM: Tracks explained, then build sprint\n" },
          { text: "03:00 PM: Snacks and Drinks 😊\n" },
          { text: "05:00 PM: Submissions close\n" },
          { text: "05:10 PM: Community demos, two minutes each\n" },
          { text: "05:45 PM: Feedback, group photo, and wrap-up" },
        ],
      },
      {
        type: "p",
        runs: [{ text: "What to bring", bold: true }],
      },
      {
        type: "ul",
        items: [
          [{ text: "Your laptop and charger" }],
          [{ text: "An idea or problem you’d love to throw at the new model" }],
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "No long lectures. No passive sessions. Just a brand-new model, your ideas and an afternoon to build.",
          },
        ],
      },
      {
        type: "p",
        runs: [{ text: "Submit Your Build", bold: true }],
      },
      {
        type: "p",
        runs: [
          { text: "Built something you are proud of? " },
          { text: "Submit your project through the official Build ", bold: true },
          {
            text: "Submission",
            bold: true,
            href: "https://form.typeform.com/to/VIUAjxNi?typeform-source=www.google.com&utm_source=luma",
          },
          {
            text: " Form so it can potentially be featured as part of the global Fable 5.2 Build Day.",
            bold: true,
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Come build, experiment, collaborate and discover what’s possible with ",
          },
          { text: "Fable 5.2", bold: true },
          { text: " in Bhopal." },
        ],
      },
      {
        type: "p",
        runs: [{ text: "About Claude Community Bhopal 🧡", bold: true }],
      },
      {
        type: "p",
        runs: [
          { text: "Claude Community Bhopal is part of the global Claude Community program, supported by " },
          { text: "Anthropic", href: "https://www.anthropic.com/?utm_source=luma" },
          {
            text: " and run by local builders. Since March, we have hosted 27 Claude Community events, 24 of them in Bhopal. They have included Claude Code workshops, Claude Impact Labs with the Government of Madhya Pradesh, the Fable 5.1 Build Day, Agent & Learn, Claude Conversations and meetups for founders, businesses and college builders.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "The event is free and spots are limited, so register early. If your plans change, please cancel your registration so someone else can take your spot.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          { text: "Stay connected:", bold: true },
          { text: " Follow Claude Community Bhopal on " },
          {
            text: "LinkedIn",
            href: "https://linkedin.com/company/claudecommunitybhopal?utm_source=luma",
          },
          { text: " and " },
          {
            text: "Instagram",
            href: "https://www.instagram.com/claudecommunitybhopal?utm_source=luma",
          },
          { text: " for announcements, recaps and upcoming events." },
        ],
      },
      {
        type: "p",
        runs: [
          { text: "Hosted by Aniket Sahu,\nIndia's Claude Community Ambassador.\nX: " },
          { text: "aniketsahu_115", href: "https://x.com/aniketsahu_115?utm_source=luma" },
          { text: "\nLinkedIn: " },
          {
            text: "aniketsahu115",
            italic: true,
            href: "https://www.linkedin.com/in/aniketsahu115?utm_source=luma",
          },
        ],
      },
      {
        type: "p",
        runs: [
          { text: "Official Claude Community Build Day by " },
          { text: "Anthropic", href: "https://www.anthropic.com/?utm_source=luma" },
          { text: "." },
        ],
      },
      {
        type: "p",
        runs: [
          { text: "A bit about the Host:", bold: true, italic: true },
          {
            text: " Aniket Sahu is a Claude Community Ambassador in India, AI & Web3 community builder and developer advocate. He has organized workshops, hackathons and meetups across India helping builders get started with Web3, AI and emerging technologies. Through hands on sessions and community initiatives, he actively supports developers, professionals, students and enthusiasts in building practical AI applications with Claude and beyond.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Join the Claude community grp manage by our Contributors for future updates - ",
          },
          {
            text: "https://t.me/ClaudeCommunityIndia",
            href: "https://t.me/ClaudeCommunityIndia?utm_source=luma",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Note: Timings and agenda may change depending on venue availability. Any updates will be shared with registered attendees before the event.",
            italic: true,
          },
        ],
      },
    ],
    aboutParagraphs: [
      "Fable 5.2 and Mythos 5.2 is here. Let’s see what it can do.",
      "Join us for the Claude Build Day, a hands-on session by Claude Community Bhopal for developers, builders, students and AI enthusiasts.",
    ],
    locationNote: "Please register to see the exact location of this event.",
  },
  "claude-064n": {
    slug: "claude-064n",
    title: "Bhopal | Claude Code Workshop",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/xo/0cec4034-78c1-47ae-84e7-a5a35d5d3751.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    linkColor: "#cc7458",
    dateMonth: "DEC",
    dateDay: "16",
    dateLabel: "Wednesday 16 December",
    timeLabel: "17:00 - 20:00",
    startIso: "2026-12-16T17:00:00+05:30",
    endIso: "2026-12-16T20:00:00+05:30",
    venue: "Location Shown Upon Approval",
    revealedVenue: "Bhopal Tech Commons · Arera Colony",
    city: "Bhopal, Madhya Pradesh",
    lat: 23.25855669413698,
    lng: 77.41133174065159,
    categorySlug: "ai",
    categoryName: "AI",
    calendarSlug: "claudecommunity",
    calendarTags: ["Claude Code", "Developers", "Workshop"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [ANIKET_HOST],
    goingCount: 84,
    hideGuestList: true,
    requirePhone: true,
    questions: CLAUDE_BUILD_DAY_QUESTIONS.slice(0, 6),
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutBlocks: [
      {
        type: "p",
        runs: [
          {
            text: "Claude Code lets developers turn ideas into working projects faster than ever, right from the terminal. This workshop is your chance to try it hands-on.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "We are bringing together passionate developers from across Bhopal to explore terminal-native agentic coding workflows, custom slash commands, hooks, and live debugging with Claude Code.",
          },
        ],
      },
      {
        type: "p",
        runs: [{ text: "What we'll cover", bold: true }],
      },
      {
        type: "ul",
        items: [
          [{ text: "Setting up Claude Code in existing repositories with CLAUDE.md memory" }],
          [{ text: "Autonomous refactoring, test generation, and pull-request automation" }],
          [{ text: "Live build sprint and Q&A with Anthropic Community Ambassador Aniket Sahu" }],
        ],
      },
    ],
    aboutParagraphs: [
      "Claude Code lets developers turn ideas into working projects faster than ever, right from the terminal. This workshop is your chance to try it hands-on.",
      "We are bringing together passionate developers from across Bhopal to explore agentic coding workflows.",
    ],
    locationNote: "Please register to see the exact location of this event.",
  },
  "claude-dw2f": {
    slug: "claude-dw2f",
    title: "Claude AI for Creators and Filmmakers Bhopal | Claude Workshop",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/no/e38eb351-da18-4feb-aaff-e9c99a830bd9.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    linkColor: "#cc7458",
    dateMonth: "DEC",
    dateDay: "19",
    dateLabel: "Saturday 19 December",
    timeLabel: "15:00 - 17:30",
    startIso: "2026-12-19T15:00:00+05:30",
    endIso: "2026-12-19T17:30:00+05:30",
    venue: "Ravindra Bhawan and Minto Hall, Bhopal",
    address: "Ravindra Bhawan, Professor Colony, Bhopal, Madhya Pradesh",
    city: "Bhopal, Madhya Pradesh",
    lat: 23.2417,
    lng: 77.4025,
    categorySlug: "ai",
    categoryName: "AI",
    extraCategory: { slug: "arts", name: "Arts & Culture" },
    calendarSlug: "claudecommunity",
    calendarTags: ["Everyone", "Workshop"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [
      ANIKET_HOST,
      { name: "Arun Chandel", handle: "arun_edition", hasX: true },
    ],
    goingCount: 66,
    hideGuestList: true,
    requirePhone: true,
    questions: CLAUDE_BUILD_DAY_QUESTIONS.slice(0, 6),
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutBlocks: [
      {
        type: "p",
        runs: [
          {
            text: "A hands-on creative workshop held alongside PIFFI (People's International Film Festival of India) in Bhopal, helping filmmakers, writers, and digital creators take stories from initial logline to festival distribution using Claude.",
          },
        ],
      },
      {
        type: "p",
        runs: [{ text: "Key Takeaways", bold: true }],
      },
      {
        type: "ul",
        items: [
          [{ text: "Crafting concise loglines and festival pitch decks with Claude" }],
          [{ text: "Translating and localising scenes & subtitles between Hindi and English" }],
          [{ text: "Designing a 2-week trailer, captions, and launch distribution plan" }],
        ],
      },
      {
        type: "p",
        runs: [
          { text: "Hosted at Ravindra Bhawan and Minto Hall, Bhopal with " },
          { text: "Aniket Sahu", bold: true },
          { text: " and " },
          { text: "Arun Pratap Singh Chandel", bold: true },
          { text: "." },
        ],
      },
    ],
    aboutParagraphs: [
      "A hands-on creative workshop held alongside PIFFI in Bhopal helping creators and filmmakers take projects from concept to audience.",
    ],
    locationNote: "Venue: Ravindra Bhawan and Minto Hall Complex, Bhopal.",
  },
  "claude-21dec": {
    slug: "claude-21dec",
    title: "Bhopal | Claude Code Workshop",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/xo/0cec4034-78c1-47ae-84e7-a5a35d5d3751.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    linkColor: "#cc7458",
    dateMonth: "DEC",
    dateDay: "21",
    dateLabel: "Monday 21 December",
    timeLabel: "12:00 - 17:00",
    startIso: "2026-12-21T12:00:00+05:30",
    endIso: "2026-12-21T17:00:00+05:30",
    venue: "Ravindra Bhawan, Bhopal",
    address: "Ravindra Bhawan, Professor Colony, Bhopal, Madhya Pradesh",
    revealedVenue: "Ravindra Bhawan, Bhopal",
    revealedAddress: "Ravindra Bhawan, Professor Colony, Bhopal, Madhya Pradesh",
    city: "Bhopal, India",
    lat: 23.2417,
    lng: 77.4025,
    categorySlug: "ai",
    categoryName: "AI",
    calendarSlug: "claudecommunity",
    calendarTags: ["Build Day", "Claude Code", "Workshop", "Everyone"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [ANIKET_HOST],
    goingCount: 92,
    hideGuestList: true,
    requirePhone: true,
    questions: CLAUDE_BUILD_DAY_QUESTIONS,
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutBlocks: [
      {
        type: "h2",
        runs: [{ text: "Claude Community Build & Showcase - Bhopal" }],
      },
      {
        type: "p",
        runs: [{ text: "Less talking. More building.", bold: true }],
      },
      {
        type: "p",
        runs: [
          {
            text: "What have you been wanting to build with AI? Now is the time to bring that idea to life.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Join us for another Claude Community gathering in Bhopal, where developers, students, founders, creators and AI enthusiasts come together to experiment, build and share what they are working on.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "This time, we are keeping things open-ended. There is no fixed agenda, no prescribed project and no particular technology you need to use.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "The idea is simple: Come, build something and present what you have created.",
            bold: true,
          },
        ],
      },
      {
        type: "h3",
        runs: [{ text: "What can you build?" }],
      },
      {
        type: "p",
        runs: [{ text: "Anything you are excited about!" }],
      },
      {
        type: "ul",
        items: [
          [{ text: "Build an AI-powered application, tool or product." }],
          [{ text: "Experiment with Claude Code and build your next project." }],
          [{ text: "Explore AI agents, automations and workflows." }],
          [{ text: "Create websites, prototypes, dashboards or developer tools." }],
          [{ text: "Work on an idea you've been thinking about but haven't started yet." }],
          [{ text: "Experiment with something completely different and surprise us." }],
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "You can start from scratch, continue working on an existing project or simply explore an idea with Claude.",
          },
        ],
      },
      {
        type: "h3",
        runs: [{ text: "How will it work?" }],
      },
      {
        type: "p",
        runs: [{ text: "This is an open community building session." }],
      },
      {
        type: "p",
        runs: [
          {
            text: "Bring your laptop, choose what you want to work on and spend the session building at your own pace.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "You can work independently, collaborate with other participants, exchange ideas, ask questions and learn from fellow builders.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          { text: "We will also have an open " },
          { text: "Show & Tell", bold: true },
          {
            text: " towards the end, where participants can present what they have built, demonstrate their experiments, share their learnings and get feedback from the community.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "You don't need to have a finished product. Even a prototype, an interesting experiment or something you have learned along the way is worth sharing.",
          },
        ],
      },
      {
        type: "h3",
        runs: [{ text: "Who should join?" }],
      },
      {
        type: "ul",
        items: [
          [{ text: "Developers and software engineers" }],
          [{ text: "Students and aspiring builders" }],
          [{ text: "Founders and indie hackers" }],
          [{ text: "Designers and product enthusiasts" }],
          [{ text: "AI researchers and enthusiasts" }],
          [{ text: "Anyone curious about building with Claude" }],
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Whether you are a beginner exploring Claude for the first time or an experienced developer building AI-powered products, you are welcome.",
          },
        ],
      },
      {
        type: "h3",
        runs: [{ text: "What to bring" }],
      },
      {
        type: "ul",
        items: [
          [{ text: "Your laptop and charger" }],
          [{ text: "Your Claude account and any tools you prefer to work with" }],
          [{ text: "An idea, an existing project or simply the curiosity to experiment" }],
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "No fixed agenda. No limitations on what you build. Just a room full of curious people making things.",
            bold: true,
          },
        ],
      },
      {
        type: "h3",
        runs: [{ text: "About Claude Community Bhopal 🧡" }],
      },
      {
        type: "p",
        runs: [
          {
            text: "Claude Community Bhopal",
            href: "https://www.withclaude.in/?utm_source=luma",
          },
          {
            text: " is part of the global Claude Community program, supported by Anthropic and driven by local builders.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Over the past months, we have hosted 30+ Claude Community events in Bhopal, bringing together developers, students, founders, professionals and AI enthusiasts through hands-on workshops, build days, community meetups and collaborative initiatives.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "From introducing people to Claude and Claude Code to helping builders explore real-world AI applications, our goal has always been to create an environment where people don't just learn about AI but actually build with it.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          { text: "Stay connected:", bold: true },
          { text: " Follow Claude Community Bhopal on " },
          {
            text: "LinkedIn",
            href: "https://linkedin.com/company/claudecommunitybhopal?utm_source=luma",
          },
          { text: " and " },
          {
            text: "Instagram",
            href: "https://www.instagram.com/claudecommunitybhopal?utm_source=luma",
          },
          { text: " for announcements, recaps and upcoming events." },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "This is our next gathering, and we'd love to see what the community creates.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          { text: "📅 December 21, 2026\n", bold: true },
          { text: "📍 Bhopal, India", bold: true },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "The event is free and spots are limited. Please register early. If your plans change, kindly cancel your registration so someone else can take your spot.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Come with an idea. Leave with something built.",
            bold: true,
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Join the Claude Community India Telegram group for future updates: ",
          },
          {
            text: "https://t.me/ClaudeCommunityIndia",
            href: "https://t.me/ClaudeCommunityIndia?utm_source=luma",
          },
        ],
      },
      {
        type: "p",
        runs: [
          { text: "Hosted by " },
          { text: "Aniket Sahu", bold: true },
          { text: ", Claude Community Ambassador, India." },
        ],
      },
    ],
    aboutParagraphs: [
      "Claude Community Build & Showcase - Bhopal",
      "Less talking. More building. Join us for another Claude Community gathering in Bhopal, where developers, students, founders, creators and AI enthusiasts come together to experiment, build and share what they are working on.",
    ],
    locationNote: "Venue: Ravindra Bhawan, Professor Colony, Bhopal.",
  },
  "claude-qi89": {
    slug: "claude-qi89",
    title: "Bhopal | Claude Code Workshop",
    subtitle: "Claude Community Build & Showcase - Bhopal",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/xo/0cec4034-78c1-47ae-84e7-a5a35d5d3751.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    linkColor: "#cc7458",
    dateMonth: "DEC",
    dateDay: "23",
    dateLabel: "Wednesday 23 December",
    timeLabel: "18:00 - 20:00",
    startIso: "2026-12-23T18:00:00+05:30",
    endIso: "2026-12-23T20:00:00+05:30",
    venue: "Location Shown Upon Approval",
    revealedVenue: "Bhopal Builders Hub · MP Nagar Zone I",
    city: "Bhopal, MP",
    lat: 23.258862293243112,
    lng: 77.41401635016537,
    categorySlug: "ai",
    categoryName: "AI",
    calendarSlug: "claudecommunity",
    calendarTags: ["Everyone", "Workshop"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [ANIKET_HOST],
    goingCount: 92,
    hideGuestList: true,
    requirePhone: true,
    questions: CLAUDE_BUILD_DAY_QUESTIONS.slice(0, 5),
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutBlocks: [
      {
        type: "p",
        runs: [
          { text: "Claude Community Build & Showcase - Bhopal", bold: true },
          {
            text: " brings local developers, founders, and college builders together for an evening of rapid prototyping and live demos with Claude Code.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Bring your laptop and leave with a deployed prototype plus live feedback from Bhopal's AI builder community.",
          },
        ],
      },
    ],
    aboutParagraphs: [
      "Claude Community Build & Showcase - Bhopal: build and demo working projects with Claude Code.",
    ],
    locationNote: "Please register to see the exact location of this event.",
  },
  "claude-ybzi": {
    slug: "claude-ybzi",
    title: "Bhopal | Claude Code for Developers Workshop",
    subtitle: "Ship It",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/no/e38eb351-da18-4feb-aaff-e9c99a830bd9.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    linkColor: "#cc7458",
    dateMonth: "DEC",
    dateDay: "25",
    dateLabel: "Friday 25 December",
    timeLabel: "17:30 - 20:00",
    startIso: "2026-12-25T17:30:00+05:30",
    endIso: "2026-12-25T20:00:00+05:30",
    venue: "Location Shown Upon Approval",
    revealedVenue: "Developer Loft · DB City Side, Bhopal",
    city: "Bhopal, MP",
    lat: 23.261650825313534,
    lng: 77.41172275963575,
    categorySlug: "ai",
    categoryName: "AI",
    calendarSlug: "claudecommunity",
    calendarTags: ["Developers", "Workshop"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [ANIKET_HOST],
    goingCount: 144,
    hideGuestList: true,
    requirePhone: true,
    questions: CLAUDE_BUILD_DAY_QUESTIONS.slice(0, 6),
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutBlocks: [
      {
        type: "p",
        runs: [
          { text: "Ship It — Claude Code for Developers Workshop", bold: true },
          {
            text: ": A practical engineering evening focused on shipping production-ready full-stack apps, MCP servers, and automated test suites using Claude Code.",
          },
        ],
      },
    ],
    aboutParagraphs: [
      "Ship It — A developer-first workshop on shipping full-stack software with Claude Code in Bhopal.",
    ],
    locationNote: "Please register to see the exact location of this event.",
  },
  "claude-27q4": {
    slug: "claude-27q4",
    title: "Bhopal | Claude Code Workshop",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/mg/265ccc03-81c4-4834-afe2-625688fa99a9.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    linkColor: "#cc7458",
    dateMonth: "DEC",
    dateDay: "27",
    dateLabel: "Sunday 27 December",
    timeLabel: "17:30 - 19:30",
    startIso: "2026-12-27T17:30:00+05:30",
    endIso: "2026-12-27T19:30:00+05:30",
    venue: "Location Shown Upon Approval",
    revealedVenue: "Bhopal Sunday Code Lab · TT Nagar",
    city: "Bhopal, MP",
    lat: 23.26149953586678,
    lng: 77.41358110131846,
    categorySlug: "ai",
    categoryName: "AI",
    calendarSlug: "claudecommunity",
    calendarTags: ["Developers", "Workshop"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [ANIKET_HOST],
    goingCount: 44,
    hideGuestList: true,
    requirePhone: true,
    questions: CLAUDE_BUILD_DAY_QUESTIONS.slice(0, 5),
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutBlocks: [
      {
        type: "p",
        runs: [
          {
            text: "Weekend hands-on developer session exploring agentic coding, tool-use loops, and clean code generation with Claude Code in Bhopal.",
          },
        ],
      },
    ],
    aboutParagraphs: [
      "Weekend hands-on Claude Code session for engineers and students in Bhopal.",
    ],
    locationNote: "Please register to see the exact location of this event.",
  },
  "claude-y475": {
    slug: "claude-y475",
    title: "Claude Community Bhopal - Year End Meetup",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/c7/4caa9514-a1e4-4e6b-acc5-64b71af0b655.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    linkColor: "#cc7458",
    dateMonth: "DEC",
    dateDay: "30",
    dateLabel: "Wednesday 30 December",
    timeLabel: "18:30 - 20:30",
    startIso: "2026-12-30T18:30:00+05:30",
    endIso: "2026-12-30T20:30:00+05:30",
    venue: "Location Shown Upon Approval",
    revealedVenue: "Lakeview Roasters & Lounge · Shyamla Hills, Bhopal",
    city: "Bhopal, MP",
    lat: 23.26010938466674,
    lng: 77.41445414219326,
    categorySlug: "ai",
    categoryName: "AI",
    calendarSlug: "claudecommunity",
    calendarTags: ["Everyone", "Meetup"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [ANIKET_HOST],
    goingCount: 149,
    hideGuestList: true,
    requirePhone: true,
    questions: CLAUDE_BUILD_DAY_QUESTIONS.slice(0, 4),
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutBlocks: [
      {
        type: "p",
        runs: [
          {
            text: "Join us for the official ",
          },
          { text: "Claude Community Bhopal - Year End Meetup", bold: true },
          {
            text: " to celebrate 25+ community workshops, build days, and AI labs hosted across Bhopal this year.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "No laptops required — just great conversations, community shout-outs, interactive group prompts, and plans for 2027.",
          },
        ],
      },
    ],
    aboutParagraphs: [
      "Year-end celebration meetup bringing together Bhopal's builders, founders, students, and AI contributors.",
    ],
    locationNote: "Please register to see the exact location of this event.",
  },
  mg6upxt4: {
    slug: "mg6upxt4",
    title: "AI FOR CREATORS AND FILMMAKERS: ElevenCreative × Claude",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/uploads/01/c93bdad4-3523-49f0-93fe-1f597f548ce8.png",
    pageBg: "#1b1d28",
    brandColor: "#8b92f5",
    dateMonth: "DEC",
    dateDay: "19",
    dateLabel: "Saturday 19 December",
    timeLabel: "15:00 - 17:30",
    startIso: "2026-12-19T15:00:00+05:30",
    endIso: "2026-12-19T17:30:00+05:30",
    venue: "Ravindra Bhawan and Minto Hall, Bhopal",
    city: "Bhopal, Madhya Pradesh",
    lat: 23.2417,
    lng: 77.4025,
    categorySlug: "ai",
    categoryName: "AI",
    calendarSlug: "bhopal",
    calendarTags: ["Workshop", "Meetup"],
    hosts: [
      { name: "Arun Chandel", handle: "arun_edition", hasX: true },
      ANIKET_HOST,
    ],
    goingCount: 94,
    hideGuestList: true,
    questions: CLAUDE_BUILD_DAY_QUESTIONS.slice(0, 5),
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutBlocks: [
      {
        type: "p",
        runs: [
          {
            text: "A hands-on workshop hosted with the PIFFI team exploring ElevenCreative by ElevenLabs & Anthropic's Claude to take films and digital stories from initial logline to audience distribution.",
          },
        ],
      },
    ],
    aboutParagraphs: [
      "A hands-on workshop exploring ElevenCreative & Claude for creators and filmmakers in Bhopal.",
    ],
    locationNote: "Venue: Ravindra Bhawan and Minto Hall, Bhopal.",
  },
  e61p8f52: {
    slug: "e61p8f52",
    title: "Ship with Open-Weight Models - Bhopal Edition",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/uploads/uw/b1347d2a-6f61-4886-b9fb-392d8632bba0.png",
    pageBg: "#181d29",
    brandColor: "#5773cf",
    dateMonth: "DEC",
    dateDay: "19",
    dateLabel: "Saturday 19 December",
    timeLabel: "16:00 - 18:00",
    startIso: "2026-12-19T16:00:00+05:30",
    endIso: "2026-12-19T18:00:00+05:30",
    venue: "Location Shown Upon Approval",
    revealedVenue: "Bhopal Engineering Hub · MP Nagar",
    city: "Bhopal, Madhya Pradesh",
    lat: 23.2313,
    lng: 77.4326,
    categorySlug: "ai",
    categoryName: "AI",
    calendarSlug: "bhopal",
    calendarTags: ["Developers", "Workshop"],
    presentedBy: {
      name: "Airtribe",
      slug: "airtribe-live",
      avatar: "https://images.lumacdn.com/calendars/pt/e584cc5b-7a57-4f13-ab7a-2abcb3a4c1a9",
      bio: "Hands-on workshops and AI engineering meetups by Airtribe.",
    },
    hosts: [{ name: "Airtribe", handle: "airtribe" }],
    goingCount: 72,
    hideGuestList: true,
    questions: CLAUDE_BUILD_DAY_QUESTIONS.slice(0, 4),
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutBlocks: [
      {
        type: "p",
        runs: [
          {
            text: "Learn how to evaluate and deploy open-weight AI models through unified inference APIs without heavy local GPUs, and integrate them into working prototypes.",
          },
        ],
      },
    ],
    aboutParagraphs: [
      "Hands-on workshop by Airtribe on building and deploying apps with open-weight models in Bhopal.",
    ],
    locationNote: "Please register to see the exact location of this event.",
  },
  "claude-xspn": {
    slug: "claude-xspn",
    title: "New Delhi | Fable 5.2 Build Day",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/uploads/av/84a1cac9-4025-4adc-bf0e-04cb2a5c6f9d.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    linkColor: "#cc7458",
    badge: {
      label: "Featured in New Delhi",
      icon: "https://images.lumacdn.com/discovery/newdelhi-icon.png",
      href: "/new-delhi?k=p",
      kind: "featured",
      badgeBg: "#d6826b",
    },
    dateMonth: "DEC",
    dateDay: "15",
    dateLabel: "Tuesday 15 December",
    timeLabel: "10:00 - 16:00",
    venue: "Register to See Address",
    city: "Gurugram, Haryana",
    lat: 28.50325861166823,
    lng: 77.08698769110632,
    categorySlug: "ai",
    categoryName: "AI",
    calendarSlug: "claudecommunity",
    calendarTags: ["Build Day", "Claude Code", "Developers"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [],
    goingCount: 210,
    hideGuestList: true,
    registration: {
      mode: "closed",
      headerLabel: "Registration",
      statusTitle: "Event Full",
      statusDesc: "Join the waiting list to be notified if a spot opens.",
      buttonLabel: "Join Waiting List",
    },
    aboutParagraphs: [
      "Hands-on Fable 5.2 Build Day hosted by Claude Community Events in Delhi NCR.",
    ],
    locationNote: "Please register to see the exact location of this event.",
  },
  "claude-Bangalore": {
    slug: "claude-Bangalore",
    title: "Bangalore | Claude for Everyone",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/cf/998633f6-d482-4064-a4ca-19c81d2efb94.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    linkColor: "#cc7458",
    badge: {
      label: "Featured in Bengaluru",
      icon: "https://images.lumacdn.com/discovery/bangalore-icon.png",
      href: "/bengaluru?k=p",
      kind: "featured",
      badgeBg: "#a89925",
    },
    dateMonth: "DEC",
    dateDay: "19",
    dateLabel: "Saturday 19 December",
    timeLabel: "16:00 - 19:00",
    venue: "Location Shown Upon Approval",
    city: "Bengaluru, KA",
    lat: 12.8404480615056,
    lng: 77.66560825358525,
    categorySlug: "ai",
    categoryName: "AI",
    calendarSlug: "claudecommunity",
    calendarTags: ["Claude Code", "Developers", "Meetup"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [{ name: "Sumeet G Doshi", hasX: true }],
    goingCount: 180,
    hideGuestList: true,
    registration: {
      mode: "closed",
      headerLabel: "Registration",
      statusTitle: "Waiting List",
      statusDesc: "Spots are full — join the waitlist for releases.",
      buttonLabel: "Join Waiting List",
    },
    aboutParagraphs: [
      "Community meetup for builders, product managers, and engineers in Bengaluru exploring workflows with Claude.",
    ],
  },
  "claude-jb8y": {
    slug: "claude-jb8y",
    title: "Bhopal | Claude for Founders Meetup and Workshop",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/r8/6bbc6699-5c16-452e-a7a7-38730bc647bc.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    dateMonth: "DEC",
    dateDay: "13",
    dateLabel: "Sunday 13 December",
    timeLabel: "17:30 - 20:00",
    venue: "E-2, Bhopal",
    city: "Bhopal, Madhya Pradesh",
    lat: 23.223010683497193,
    lng: 77.43460002301448,
    isPast: true,
    calendarSlug: "claudecommunity",
    calendarTags: ["Workshop", "Meetup"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [ANIKET_HOST],
    goingCount: 68,
    registration: {
      mode: "closed",
      headerLabel: "Registration",
      statusTitle: "Past Event",
      statusDesc: "This event has ended.",
      buttonLabel: "Follow Calendar",
    },
    aboutParagraphs: [
      "Founders meetup and AI workflow workshop hosted by Claude Community Bhopal.",
    ],
  },
  "claude-4582": {
    slug: "claude-4582",
    title: "Bhopal | ElevenCreative × Claude Build Workshop",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/api-uploads/mg/265ccc03-81c4-4834-afe2-625688fa99a9.png",
    pageBg: "#492113",
    brandColor: "#d97757",
    dateMonth: "DEC",
    dateDay: "12",
    dateLabel: "Saturday 12 December",
    timeLabel: "15:00 - 17:30",
    venue: "Bhopal, Madhya Pradesh",
    city: "Bhopal, Madhya Pradesh",
    lat: 23.2599,
    lng: 77.4126,
    isPast: true,
    calendarSlug: "claudecommunity",
    calendarTags: ["Everyone", "Workshop"],
    presentedBy: CLAUDE_PRESENTED_BY,
    hosts: [ANIKET_HOST],
    goingCount: 54,
    registration: {
      mode: "closed",
      headerLabel: "Registration",
      statusTitle: "Past Event",
      statusDesc: "This event has ended.",
      buttonLabel: "Follow Calendar",
    },
    aboutParagraphs: [
      "Collaborative creative AI workshop powered by ElevenCreative and Claude in Bhopal.",
    ],
  },
  "1g9w56el": {
    slug: "1g9w56el",
    title: "Aqua Voice Meetup Tokyo | Lost Futures / Next Futures",
    cover:
      "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,background=white,quality=75,width=400,height=400/uploads/5q/49511891-e5ca-493f-be47-be2a39769be5.png",
    pageBg: "#252b49",
    brandColor: "#6372b7",
    badge: {
      label: "Featured in Tokyo",
      icon: "https://images.lumacdn.com/discovery/tokyo-icon.png",
      href: "/tokyo?k=p",
      kind: "featured",
    },
    dateMonth: "DEC",
    dateDay: "17",
    dateLabel: "Thursday 17 December",
    timeLabel: "18:30 - 21:00 GMT+9",
    venue: "Jre Jingumae Media Square Building",
    city: "Shibuya, Japan",
    address: "6-25-14 Jingumae, Shibuya City, Tokyo",
    categorySlug: "ai",
    categoryName: "AI",
    hosts: [
      { name: "Pablo Peniche", hasInstagram: true, hasX: true },
      { name: "Shintaro Hari", hasX: true },
      { name: "nabettu", hasX: true },
    ],
    goingCount: 30,
    goingSummary: "乃木坂美緒, 鶴谷裕二 and 28 others",
    registration: {
      mode: "approval",
      headerLabel: "Registration",
      statusTitle: "Approval Required",
      statusDesc: "Your registration is subject to host approval.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "Request to Join",
    },
    aboutParagraphs: [
      "English follows Japanese. Please note: this event will be held in Japanese.",
      "Aqua Voice ユーザーミートアップ in 東京 · 主催: Aqua Voice",
      "AI音声入力「Aqua Voice」のユーザーと、これから使ってみたい方が集まる交流イベントです。テーマは「Lost Futures / Next Futures」。開発チームや東京のビルダーと一緒に、音声インターフェースの未来を語り合いましょう。",
      "Join Aqua Voice builders, creators, and voice-first workflow enthusiasts in Harajuku for live demos, lightning talks, open bar refreshments, and casual networking.",
    ],
    locationNote: "3 min walk from Meiji-jingumae Station Exit 7.",
  },
  jlnifjub: {
    slug: "jlnifjub",
    title: "iiyon!! Run 200 People Meet Up",
    cover: HERO_CARD_PAIRS[10].cover,
    pageBg: "#212221",
    brandColor: "#87A747",
    badge: {
      label: "Featured in Tokyo",
      icon: "https://images.lumacdn.com/discovery/tokyo-icon.png",
      href: "/tokyo?k=p",
      kind: "featured",
    },
    dateMonth: "MAY",
    dateDay: "23",
    dateLabel: "Saturday 23 May",
    timeLabel: "9:00 - 11:30 GMT+9",
    venue: "DEUS EX MACHINA ASAKUSA",
    city: "Sumida City, Japan",
    address: "1-2-8 Mukojima, Sumida City, Tokyo",
    categorySlug: "running",
    categoryName: "Running",
    presentedBy: {
      name: "iiyon!! Run",
      slug: "running",
      avatar:
        "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=48,height=48/calendars/i2/63802dd5-e4ec-41e5-8559-35f64795e652.png",
      bio: 'Tokyo Based Run Club · "Find your Center, Accelerate your journey" · Run 5k · 6:30/km',
    },
    hosts: [
      { name: "iiyon!!", hasInstagram: true },
      { name: "じゃじゃ", hasInstagram: true },
      { name: "Akinobu", hasInstagram: true },
      { name: "Takumi", hasInstagram: true },
    ],
    goingCount: 200,
    goingSummary: "Kenji, Haruka and 198 others",
    registration: {
      mode: "tickets",
      headerLabel: "Get Tickets",
      statusTitle: "Past Event",
      statusDesc: "This event ended 206 days ago.",
      promptText: "Welcome! Please choose your desired ticket type:",
      buttonLabel: "Get Ticket",
      tickets: [
        { id: "coffee", label: "Ice Coffee", emoji: "☕", price: "JP¥1,500" },
        { id: "lemonade", label: "Ice Lemonade", emoji: "🍋", price: "JP¥1,500" },
      ],
    },
    aboutParagraphs: [
      "🌐 iiyon!! 200 People Meet Up | 5/23 (土) 🌐",
      "A relaxed 5K social morning run along the Sumida River starting and finishing at Deus Ex Machina Asakusa, followed by iced coffee, music, and good vibes.",
      "All pace groups welcome — from first-time 5K runners to regular Saturday club members.",
    ],
    locationNote: "Bag drop available inside the cafe patio from 8:40 AM.",
  },
  "5.5": {
    slug: "5.5",
    title: "GPT-5.5 on 5/5",
    cover: HERO_CARD_PAIRS[2].cover,
    pageBg: "#1b203a",
    brandColor: "#6372b7",
    badge: {
      label: "Private Event",
      kind: "private",
    },
    dateMonth: "MAY",
    dateDay: "5",
    dateLabel: "Tuesday 5 May",
    timeLabel: "17:55 - 20:55 GMT-7",
    venue: "Register to See Address",
    city: "San Francisco, CA",
    categorySlug: "ai",
    categoryName: "AI",
    presentedBy: {
      name: "OpenAI",
      slug: "ai",
      avatar:
        "https://images.lumacdn.com/cdn-cgi/image/format=auto,fit=cover,dpr=2,anim=false,background=white,quality=75,width=48,height=48/calendars/ph/5ee73ff7-6554-47d8-8505-4306f1091baa.jpg",
      bio: "Official OpenAI builder gatherings and product launches.",
    },
    hosts: [{ name: "OpenAI Events" }],
    goingCount: 185,
    goingSummary: "Maya, Liam and 183 others",
    registration: {
      mode: "closed",
      headerLabel: "Registration",
      statusTitle: "Registration Closed",
      statusDesc:
        "This event isn't accepting registrations. You can contact the host or follow the calendar for updates.",
      buttonLabel: "Join Waitlist",
    },
    aboutParagraphs: [
      "5/5 feels like the right day to celebrate GPT-5.5.",
      "We're bringing together a group of builders in San Francisco for a low-key meetup with Sam and the team behind GPT-5.5. Enjoy food, drinks, and connecting with the community - plus some fun giveaways and swag.",
      "Please note this is an invite-only event. We hope to see you there!",
    ],
    locationNote: "Please register to see the exact location of this event.",
  },
  "july4-brooklyn": {
    slug: "july4-brooklyn",
    title: "July 4th Fireworks · Brooklyn Viewing",
    cover: HERO_CARD_PAIRS[19].cover,
    pageBg: "#1a2234",
    brandColor: "#4493ff",
    badge: {
      label: "Featured in New York",
      icon: "https://images.lumacdn.com/discovery/nyc-icon.png",
      href: "/nyc?k=p",
      kind: "featured",
    },
    dateMonth: "JUL",
    dateDay: "4",
    dateLabel: "Saturday 4 July",
    timeLabel: "19:30 - 22:30 EDT",
    venue: "DUMBO Rooftop Terrace",
    city: "Brooklyn, New York",
    address: "55 Water St, Brooklyn, NY 11201",
    categorySlug: "arts",
    categoryName: "Arts & Culture",
    hosts: [
      { name: "Brooklyn Social", hasInstagram: true, hasX: true },
      { name: "Elena Vance", hasInstagram: true },
    ],
    goingCount: 142,
    goingSummary: "Julian, Chloe and 140 others",
    registration: {
      mode: "open",
      headerLabel: "Registration",
      statusTitle: "Open Registration",
      statusDesc: "Spots are available for instant confirmation.",
      promptText: "Welcome! To join the event, please register below.",
      buttonLabel: "One-Click RSVP",
    },
    aboutParagraphs: [
      "Celebrate Independence Day overlooking the East River skyline with panoramic views of the fireworks show.",
      "Doors open at 7:30 PM with live acoustic sets, chilled drinks, summer bites, and unobstructed rooftop seating before the fireworks begin at 9:25 PM.",
    ],
    locationNote: "Elevator access to the 12th floor terrace via Water Street lobby.",
  },
};

export const PRICING_FREE_FEATURES = [
  "Unlimited number of events",
  "Unlimited number of guests per event",
  "Blasts and automated reminders via email, SMS, push notification and WhatsApp",
  "Send up to 500 invitations or newsletters per week through Luma",
  "Check in guests to your events through Luma",
  "Accept all credit cards, Apple Pay & Google Pay",
  "Accept regional payment methods such as iDEAL, Konbini and PayNow",
  "Set up ticket types, group purchasing and vouchers",
  "5% platform fee for paid events",
  "Unlimited cohosts and event managers",
  "Up to 3 admins for your calendar",
  "Require approval or token gating for registration",
  "Import and export data via CSV",
  "Zoom integration with attendance tracking",
];

export const PRICING_PLUS_FEATURES = [
  "0% platform fee for paid events",
  "Send up to 5,000 invitations and newsletters per week through Luma",
  "Ability to collect taxes for ticket sales",
  "Check-in manager role for your events",
  "Custom URL for event pages",
  "Collect separate first and last names from guests",
  "5 calendar admins included, with more seats available for purchase",
  "Automate workflows with Zapier",
  "API access",
  "Priority support",
  "Early access to select features",
];

export const PRICING_ADDONS = [
  { sends: "5,000", price: "Included" },
  { sends: "10,000", price: "US$50/mo" },
  { sends: "25,000", price: "US$200/mo" },
  { sends: "50,000", price: "US$400/mo" },
  { sends: "75,000", price: "US$600/mo" },
  { sends: "100,000", price: "US$800/mo" },
];

export const ENTERPRISE_MARQUEE_ITEMS = [
  "Organisation Account",
  "Security Restrictions",
  "Community Events",
  "Single Sign On",
  "Advanced Integrations",
  "Additional APIs",
  "Custom-Built Features",
];
