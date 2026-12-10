export type CitySlug = "kolkata" | "jhargram" | "kharagpur" | "medinipur" | "bankura";
export type PageLang = "en" | "bn";

export interface SpaceTile {
  id: "home" | "showroom" | "factory" | "hospitality";
  label: { en: string; bn: string };
  localUseCase: { en: string; bn: string };
  recommendedSystem: string;
  thickness: string;
  priceRange: string;
}

export interface FloorSystemOption {
  id: string;
  name: { en: string; bn: string };
  thickness: string;
  pricePerSqFt: string;
  warranty: string;
  bestForSpaces: Array<SpaceTile["id"]>;
  plainGlossary: { en: string; bn: string };
  localExample: { en: string; bn: string };
  summary: { en: string; bn: string };
}

export interface TraditionalComparisonRow {
  criterion: { en: string; bn: string };
  tiles: { en: string; bn: string };
  cement: { en: string; bn: string };
  cheapPaint: { en: string; bn: string };
  bengalEpoxy: { en: string; bn: string };
}

export interface ClimateStressCard {
  metric: string;
  title: { en: string; bn: string };
  problem: { en: string; bn: string };
  solution: { en: string; bn: string };
}

export interface ExecutionStepCity {
  step: string;
  title: { en: string; bn: string };
  technicalSpec: string;
  localDetail: { en: string; bn: string };
}

export interface AeoQuestionItem {
  q: { en: string; bn: string };
  /** 40-60 word direct, self-contained answer designed for Google AI Overviews, Gemini, ChatGPT & Perplexity */
  directAnswer: { en: string; bn: string };
  detail: { en: string; bn: string };
}

export interface CityLocationData {
  slug: CitySlug;
  name: string;
  alternateNames: string[];
  bengaliName: string;
  isHeadquarters?: boolean;
  coordinates: { lat: number; lng: number; mapX: number; mapY: number };
  driveFromHq: { en: string; bn: string };
  ogImage: string;
  ogImageAlt: string;
  seo: {
    en: { title: string; description: string };
    bn: { title: string; description: string };
  };
  heritageTag: {
    en: string;
    bn: string;
    motifCaption: { en: string; bn: string };
  };
  hero: {
    h1: { en: string; bn: string };
    subLine: { en: string; bn: string };
    promise: { en: string; bn: string };
    climateBadge: { en: string; bn: string };
    thicknessBadge: string;
    whatsappPrefill: { en: string; bn: string };
  };
  whatIsEpoxy: {
    heading: { en: string; bn: string };
    directAnswer: { en: string; bn: string };
    glossaryTerms: Array<{ term: string; bnMeaning: string; enMeaning: string }>;
  };
  whyNotTraditional: {
    heading: { en: string; bn: string };
    directAnswer: { en: string; bn: string };
    localPainPoint: { en: string; bn: string };
  };
  climateProfile: {
    heading: { en: string; bn: string };
    directAnswer: { en: string; bn: string };
    stressCards: ClimateStressCard[];
  };
  executionProtocol: {
    heading: { en: string; bn: string };
    directAnswer: { en: string; bn: string };
    siteLogisticsNote: { en: string; bn: string };
    durationSummary: { en: string; bn: string };
    steps: ExecutionStepCity[];
  };
  whyBengalEpoxy: {
    heading: { en: string; bn: string };
    directAnswer: { en: string; bn: string };
    pillars: Array<{ title: { en: string; bn: string }; body: { en: string; bn: string } }>;
  };
  spaceTiles: SpaceTile[];
  localZones: string[];
  aeoQuestions: AeoQuestionItem[];
  /** Intentionally empty until verified city-specific reviews & customer-approved job photos are supplied. */
  reviews: Array<{ author: string; area: string; floorType: string; quote: string }>;
}

export const FLOOR_SYSTEMS: FloorSystemOption[] = [
  {
    id: "monocolor-3mm",
    name: { en: "3mm Seamless Monocolor", bn: "৩ মিমি সিমলেস মনোকলার" },
    thickness: "3.0 mm",
    pricePerSqFt: "₹75 – ₹120",
    warranty: "1–3 Year Written Guarantee",
    bestForSpaces: ["home", "showroom", "hospitality"],
    plainGlossary: {
      en: "Seamless = zero tile joints or grout lines where dirt and damp hide.",
      bn: "জোড়হীন = টাইলসের মতো কোনো ফাঁক বা গ্রাউট লাইন নেই, তাই ময়লা বা শ্যাওলা জমে না।",
    },
    localExample: {
      en: "Modern flats, clinics, classrooms, and clean retail showrooms.",
      bn: "আধুনিক ফ্ল্যাট, ক্লিনিক, স্কুল ও পরিচ্ছন্ন শোরুম।",
    },
    summary: {
      en: "Self-levelling single-hue resin with an anti-yellowing top shield for calm, spotless interiors.",
      bn: "এক রঙের মসৃণ সেল্ফ-লেভেলিং রেজিন ফ্লোর ও ইউভি প্রটেকশন কোট।",
    },
  },
  {
    id: "sandtone-3mm",
    name: { en: "3mm Sandtone Anti-Slip", bn: "৩ মিমি স্যান্ডটোন অ্যান্টি-স্লিপ" },
    thickness: "3.0 mm",
    pricePerSqFt: "₹105 – ₹170",
    warranty: "1–5 Year Written Guarantee",
    bestForSpaces: ["home", "hospitality"],
    plainGlossary: {
      en: "Micro-textured grip = subtle matte traction so wet feet do not slip.",
      bn: "অ্যান্টি-স্লিপ গ্রিপ = হালকা দানাদার বুনন যাতে ভেজা পায়েও মেঝে পিচ্ছিল না হয়।",
    },
    localExample: {
      en: "Kitchens, foyers, resort verandas, and senior-friendly homes.",
      bn: "রান্নাঘর, বারান্দা, রিসর্ট ও বয়স্কদের বসবাসের ঘর।",
    },
    summary: {
      en: "Warm natural sand-tone floor engineered for wet thresholds, bathrooms, and monsoon entryways.",
      bn: "ভেজা প্রবেশপথ, বাথরুম ও বারান্দার জন্য নিরাপদ স্যান্ডটোন টেক্সচার।",
    },
  },
  {
    id: "granular-3mm",
    name: { en: "3mm Granular Terrazzo-Flake", bn: "৩ মিমি গ্রানুলার ও ফ্লেক" },
    thickness: "3.0 mm",
    pricePerSqFt: "₹125 – ₹200",
    warranty: "1–5 Year Written Guarantee",
    bestForSpaces: ["home", "showroom", "hospitality"],
    plainGlossary: {
      en: "Broadcast quartz/flake = multi-tone chips locked inside clear resin to hide dust.",
      bn: "গ্রানুলার চিপস = রঙিন কণার স্তর যা ধুলো-বালি চোখে পড়তে দেয় না ও ঘর্ষণ সহ্য করে।",
    },
    localExample: {
      en: "Garages, staircases, hotel lobbies, and high-footfall shops.",
      bn: "গ্যারেজ, সিঁড়ি, হোটেল লবি ও ব্যস্ত দোকান।",
    },
    summary: {
      en: "Terrazzo-inspired multi-chip finish combining decorative warmth with heavy daily foot-traffic durability.",
      bn: "টেরাজো ধাঁচের মজবুত ফ্লোর যা বেশি লোক চলাচলের জন্য আদর্শ।",
    },
  },
  {
    id: "metallic-5mm",
    name: { en: "5mm Metallic Flow", bn: "৫ মিমি মেটালিক ফ্লো" },
    thickness: "5.0 mm",
    pricePerSqFt: "₹145 – ₹240",
    warranty: "1–5 Year Written Guarantee",
    bestForSpaces: ["home", "showroom", "hospitality"],
    plainGlossary: {
      en: "5mm depth build = thick multi-layer resin swirl that resists impact better than thin coats.",
      bn: "৫ মিমি গভীরতা = পুরু রেজিন স্তর যা পাতলা রঙের তুলনায় অনেক বেশি আঘাত সহ্য করে।",
    },
    localExample: {
      en: "Living rooms, boutique cafés, reception lounges, and designer villas.",
      bn: "লিভিং রুম, বুটিক ক্যাফে, রিসেপশন ও ভিলা।",
    },
    summary: {
      en: "Hand-swirled metallic pigments locked under high-build clear resin for marble-like 3D movement.",
      bn: "হাতে ঢালা মেটালিক পিগমেন্ট ও কাঁচের মতো স্বচ্ছ চকচকে ফিনিশ।",
    },
  },
  {
    id: "3d-optical-5mm",
    name: { en: "3mm–5mm 3D Optical & Marble-Look", bn: "৩–৫ মিমি থ্রি-ডি ও মার্বেল লুক" },
    thickness: "3.0 – 5.0 mm",
    pricePerSqFt: "₹205 – ₹360",
    warranty: "1–5 Year Written Guarantee",
    bestForSpaces: ["home", "showroom", "hospitality"],
    plainGlossary: {
      en: "UV-encapsulated print = high-resolution artwork sealed beneath crystal-clear resin.",
      bn: "ইউভি-সিলড প্রিন্ট = স্বচ্ছ রেজিনের নিচে স্থায়ী থ্রি-ডি বা মার্বেল নকশা।",
    },
    localExample: {
      en: "Statement foyers, themed dining rooms, and boutique hospitality suites.",
      bn: "ডাইনিং হল, ফয়ার ও প্রিমিয়াম গেস্ট সুইট।",
    },
    summary: {
      en: "Seamless marble-vein or custom 3D optical surface capped with a UV Polyurethane wear coat.",
      bn: "আসল মার্বেলের চেয়েও জোড়হীন চকচকে লুক ও ইউভি পলিউরেথেন শিল্ড।",
    },
  },
  {
    id: "industrial-6mm",
    name: { en: "5mm–6mm Heavy Industrial & ESD", bn: "৫–৬ মিমি ইন্ডাস্ট্রিয়াল ও ইএসডি" },
    thickness: "5.0 – 6.0 mm",
    pricePerSqFt: "₹95 – ₹155",
    warranty: "1–5 Year Industrial Guarantee",
    bestForSpaces: ["factory", "showroom"],
    plainGlossary: {
      en: "ESD anti-static = safely grounds static electricity in labs, clinics, and electronics units.",
      bn: "ইএসডি অ্যান্টি-স্ট্যাটিক = কারখানা বা ল্যাবের স্ট্যাটিক চার্জ নিরাপদে মাটিতে পাঠায়।",
    },
    localExample: {
      en: "Factories, godowns, workshops, diagnostic labs, and chemical bays.",
      bn: "কারখানা, গুদাম, ওয়ার্কশপ ও ডায়াগনস্টিক ল্যাব।",
    },
    summary: {
      en: "High-compressive epoxy screed built for pallet jacks, oil/chemical splashes, and zero concrete dusting.",
      bn: "ফর্কলিফট, তেল-রাসায়নিক ও ভারী যন্ত্রের জন্য তৈরি পুরু ইন্ডাস্ট্রিয়াল মেঝে।",
    },
  },
];

export const TRADITIONAL_COMPARISON_ROWS: TraditionalComparisonRow[] = [
  {
    criterion: { en: "Thickness & Real Build", bn: "পুরুত্ব ও স্তর" },
    tiles: { en: "6–10 mm brittle ceramic + open mortar", bn: "ভঙ্গুর টাইলস + ফাঁকা সিমেন্ট" },
    cement: { en: "Porous concrete slab (dusts over time)", bn: "ছিদ্রযুক্ত কংক্রিট (ধুলো ওঠে)" },
    cheapPaint: { en: "0.3–0.7 mm thin roll paint (peels fast)", bn: "০.৭ মিমি পাতলা রং (দ্রুত উঠে যায়)" },
    bengalEpoxy: { en: "3.0 mm to 6.0 mm calibrated multi-layer resin", bn: "৩.০ থেকে ৬.০ মিমি পুরু বহু-স্তরীয় রেজিন" },
  },
  {
    criterion: { en: "Monsoon Damp & Grout Mold", bn: "বর্ষার ড্যাম্প ও ফাঙ্গাস" },
    tiles: { en: "Grout lines turn black and trap moisture", bn: "জোড়ে কালো দাগ ও ড্যাম্প জমে" },
    cement: { en: "Absorbs ground damp and salts (nona)", bn: "নিচ থেকে ড্যাম্প ও নোনা ধরে" },
    cheapPaint: { en: "Bubbles and blisters under trapped vapor", bn: "বাষ্পে ফোসকা পড়ে উঠে আসে" },
    bengalEpoxy: { en: "100% solids anti-damp primer (<4% RH check)", bn: "<৪% আর্দ্রতা পরীক্ষা ও অ্যান্টি-ড্যাম্প প্রাইমার" },
  },
  {
    criterion: { en: "Overlay Without Demolition", bn: "পুরনো মেঝে না ভেঙে কাজ" },
    tiles: { en: "Requires noisy chisel breaking & debris", bn: "পুরনো মেঝে ভাঙতে প্রচুর ধুলো ও খরচ" },
    cement: { en: "Needs thick screed raising door heights", bn: "উঁচু ঢালাই করলে দরজা কাটতে হয়" },
    cheapPaint: { en: "Cannot level tile joints or undulations", bn: "টাইলসের ফাঁক সমান করতে পারে না" },
    bengalEpoxy: { en: "Grinds & bonds directly over sound old tiles", bn: "পুরনো টাইলস না ভেঙেই গ্রাইন্ডিং করে বসে" },
  },
  {
    criterion: { en: "Slip & Chemical Safety", bn: "পিচ্ছিলতা ও রাসায়নিক সুরক্ষা" },
    tiles: { en: "Glossy tiles turn hazardous when wet", bn: "ভেজা অবস্থায় খুব পিচ্ছিল হয়ে যায়" },
    cement: { en: "Stains permanently from oil & red soil", bn: "তেল বা লাল মাটির দাগ ওঠে না" },
    cheapPaint: { en: "Dissolves under solvents & hot tires", bn: "রাসায়নিক বা গরমে নষ্ট হয়ে যায়" },
    bengalEpoxy: { en: "Custom anti-slip grip + chemical PU shield", bn: "অ্যান্টি-স্লিপ গ্রিপ ও রাসায়নিক-রোধী শিল্ড" },
  },
];

export const QUOTE_INCLUDES_CHECKLIST = {
  en: [
    "Pre-quote pinless digital slab moisture audit (<4% RH check)",
    "Industrial HEPA dust-free diamond floor grinding (CSP-2/CSP-3)",
    "V-groove crack stitching and tile-joint epoxy putty filling",
    "100% solids deep-penetrating anti-damp primer coat",
    "Calibrated 3mm / 5mm / 6mm self-levelling epoxy build + UV PU topcoat",
    "Written workmanship warranty certificate (1, 3, or 5 years by tier)",
  ],
  bn: [
    "কাজের আগে ডিজিটাল ময়েশ্চার মিটারে (<৪% RH) মেঝের আর্দ্রতা পরীক্ষা",
    "HEPA ভ্যাকুয়াম যুক্ত ডায়মন্ড গ্রাইন্ডিং (প্রায় ধুলোহীন প্রস্তুতি)",
    "ফাটল ও পুরনো টাইলসের জোড় V-গ্রুভ করে এপক্সি মর্টার দিয়ে ভরাট",
    "১০০% সলিডস ডিপ-পেনিট্রেটিং অ্যান্টি-ড্যাম্প প্রাইমার কোট",
    "নির্ধারিত ৩ মিমি / ৫ মিমি / ৬ মিমি এপক্সি ঢালাই ও ইউভি পিইউ শিল্ড",
    "কাজ শেষে ১, ৩ বা ৫ বছরের লিখিত ওয়ারেন্টি সার্টিফিকেট",
  ],
};

function buildProtocolSteps(cityOverrides: Record<string, { en: string; bn: string }>): ExecutionStepCity[] {
  return [
    {
      step: "01",
      title: { en: "Digital Slab Moisture Audit", bn: "ডিজিটাল আর্দ্রতা পরীক্ষা" },
      technicalSpec: "<4% RH pinless reading",
      localDetail: cityOverrides["01"],
    },
    {
      step: "02",
      title: { en: "HEPA Diamond Grinding", bn: "ধুলোহীন ডায়মন্ড গ্রাইন্ডিং" },
      technicalSpec: "CSP-2 / CSP-3 profile",
      localDetail: cityOverrides["02"],
    },
    {
      step: "03",
      title: { en: "V-Groove Crack & Joint Stitching", bn: "ফাটল ও জোড় মেরামত" },
      technicalSpec: "Thixotropic epoxy mortar",
      localDetail: cityOverrides["03"],
    },
    {
      step: "04",
      title: { en: "Anti-Damp Capillary Primer", bn: "অ্যান্টি-ড্যাম্প প্রাইমার" },
      technicalSpec: "100% solids deep bond",
      localDetail: cityOverrides["04"],
    },
    {
      step: "05",
      title: { en: "Self-Levelling Screed", bn: "সেল্ফ-লেভেলিং স্কিড" },
      technicalSpec: "Laser-flat spike-rolled base",
      localDetail: cityOverrides["05"],
    },
    {
      step: "06",
      title: { en: "Calibrated Resin Pour", bn: "৩–৬ মিমি রেজিন ঢালাই" },
      technicalSpec: "3.0 / 5.0 / 6.0 mm depth",
      localDetail: cityOverrides["06"],
    },
    {
      step: "07",
      title: { en: "UV PU Shield & Warranty", bn: "ইউভি শিল্ড ও ওয়ারেন্টি" },
      technicalSpec: "1–5 Yr written certificate",
      localDetail: cityOverrides["07"],
    },
  ];
}

export const CITY_ORDER: CitySlug[] = ["kolkata", "jhargram", "kharagpur", "medinipur", "bankura"];

export const LOCATIONS_DATA: Record<CitySlug, CityLocationData> = {
  kolkata: {
    slug: "kolkata",
    name: "Kolkata",
    alternateNames: ["Calcutta", "Salt Lake", "New Town", "Ballygunge", "Behala"],
    bengaliName: "কলকাতা",
    coordinates: { lat: 22.5726, lng: 88.3639, mapX: 78, mapY: 64 },
    driveFromHq: { en: "Full Kolkata & Greater Metro coverage", bn: "কলকাতা ও পার্শ্ববর্তী অঞ্চলে পূর্ণ পরিষেবা" },
    ogImage: "/og/metallic-epoxy-floor-kolkata.webp",
    ogImageAlt: "5mm ocean metallic seamless epoxy flooring installed for Kolkata homes by Bengal Epoxy",
    seo: {
      en: {
        title: "Epoxy Flooring in Kolkata – Metallic & 3D | Bengal Epoxy",
        description:
          "3mm monocolor, 5mm metallic flow, 3D & industrial epoxy floors in Kolkata by Bengal Epoxy. Free moisture audit, low-noise tile overlay, ₹75–₹360/sq ft.",
      },
      bn: {
        title: "কলকাতায় এপক্সি ফ্লোরিং – মেটালিক ও ৩ডি | Bengal Epoxy",
        description:
          "কলকাতার আর্দ্র আবহাওয়ায় টেকসই ৩–৬ মিমি এপক্সি মেঝে। পুরনো টাইলস না ভেঙে ড্যাম্প-প্রুফ ইনস্টলেশন ও লিখিত ওয়ারেন্টি।",
      },
    },
    heritageTag: {
      en: "Kolkata Architectural Craft",
      bn: "কলকাতার স্থাপত্য ও আলপনা ঐতিহ্য",
      motifCaption: {
        en: "Inspired by North Kolkata khor-khori shutters, bridge trusses & festive Alpona",
        bn: "উত্তর কলকাতার খড়খড়ি, সেতুর জ্যামিতি ও আলপনার অনুপ্রেরণায়",
      },
    },
    hero: {
      h1: {
        en: "Epoxy Flooring in Kolkata",
        bn: "কলকাতায় প্রিমিয়াম এপক্সি ফ্লোরিং",
      },
      subLine: {
        en: "কলকাতার আবহাওয়ায় টেকসই, জোড়হীন epoxy মেঝে",
        bn: "কলকাতার আবহাওয়ায় টেকসই, জোড়হীন epoxy মেঝে",
      },
      promise: {
        en: "Seamless 3mm–6mm floors engineered for 80%+ monsoon humidity, older apartment dampness, and quiet housing-society installation.",
        bn: "বর্ষার ৮০%+ আর্দ্রতা ও ফ্ল্যাটের ড্যাম্প মোকাবিলায় তৈরি ৩–৬ মিমি জোড়হীন এপক্সি মেঝে—টাইলস না ভেঙেই পরিচ্ছন্ন কাজ।",
      },
      climateBadge: { en: "80%+ Monsoon RH Engineered", bn: "৮০%+ বর্ষা আর্দ্রতা প্রতিরোধী" },
      thicknessBadge: "3mm · 5mm · 6mm",
      whatsappPrefill: {
        en: "Hello Bengal Epoxy, I am writing from Kolkata. I want an estimate for ___ sq ft epoxy flooring.",
        bn: "নমস্কার, আমি কলকাতা থেকে লিখছি। আমার ___ sq ft জায়গায় epoxy floor নিয়ে জানতে চাই।",
      },
    },
    whatIsEpoxy: {
      heading: {
        en: "What is epoxy flooring and which types work best in Kolkata?",
        bn: "এপক্সি ফ্লোরিং কী এবং কলকাতার জন্য কোন ধরন সবচেয়ে ভালো?",
      },
      directAnswer: {
        en: "Epoxy flooring is a two-part thermosetting resin and hardener poured 3mm to 6mm thick that chemically bonds to concrete or ground tiles into one joint-free slab. In Kolkata, Bengal Epoxy installs 3mm monocolor and Sandtone anti-slip systems for flats, 5mm metallic flow for living rooms and cafés, and 5–6mm industrial screeds.",
        bn: "এপক্সি ফ্লোরিং হলো দুই-উপাদানের রেজিন ও হার্ডেনারের রাসায়নিক মিশ্রণ, যা ৩ থেকে ৬ মিমি পুরু স্তরে ঢেলে মেঝেকে সম্পূর্ণ জোড়হীন করে তোলে। কলকাতায় ফ্ল্যাটের জন্য ৩ মিমি মনোকলার ও স্যান্ডটোন অ্যান্টি-স্লিপ, বসার ঘর বা ক্যাফের জন্য ৫ মিমি মেটালিক এবং গুদামের জন্য ৫–৬ মিমি ইন্ডাস্ট্রিয়াল সিস্টেম সবচেয়ে উপযোগী।",
      },
      glossaryTerms: [
        { term: "Seamless", bnMeaning: "জোড়হীন — টাইলসের মতো কোনো ফাঁক নেই", enMeaning: "One continuous slab with zero grout lines" },
        { term: "Moisture-Cure Primer", bnMeaning: "ড্যাম্প-রোধী প্রাইমার স্তর", enMeaning: "100% solids barrier blocking sub-slab vapor" },
        { term: "UV Polyurethane (PU)", bnMeaning: "রোদে হলুদ না হওয়ার স্বচ্ছ আবরণ", enMeaning: "Clear topcoat preventing sun fade & scratches" },
      ],
    },
    whyNotTraditional: {
      heading: {
        en: "Why choose epoxy over marble or vitrified tiles in Kolkata?",
        bn: "কলকাতায় মার্বেল বা টাইলসের বদলে এপক্সি কেন বেছে নেবেন?",
      },
      directAnswer: {
        en: "Unlike vitrified tiles or marble, epoxy has zero open grout joints where Kolkata monsoon dampness breeds black mold and musty odors. Bengal Epoxy grinds existing sound tiles and bonds directly over them—saving weeks of noisy demolition, lift-debris penalties, and floor-height elevation while costing ₹75–₹360 per sq ft.",
        bn: "টাইলস বা মার্বেলের ফাঁকে বর্ষার জল জমে কালো ছোপ ও দুর্গন্ধ হয়, কিন্তু এপক্সি সম্পূর্ণ জোড়হীন। তাছাড়া পুরনো টাইলস না ভেঙে কেবল ডায়মন্ড গ্রাইন্ডিং করেই তার উপর Bengal Epoxy-র মেঝে বসানো যায়—ফলে ফ্ল্যাট ভাঙাভাঙির শব্দ, আবর্জনা ও লিফটের ঝামেলা এড়ানো সম্ভব।",
      },
      localPainPoint: {
        en: "Older South & North Kolkata apartments face strict housing-society rules on chisel noise, debris disposal, and service-lift hours.",
        bn: "সল্টলেক, নিউ টাউন বা পুরনো কলকাতার হাউজিং সোসাইটিতে মেঝে ভাঙার শব্দ ও আবর্জনা নামানোর ওপর কড়া নিষেধাজ্ঞা থাকে।",
      },
    },
    climateProfile: {
      heading: {
        en: "How does Bengal Epoxy handle Kolkata humidity, dampness, and society rules?",
        bn: "কলকাতার বর্ষা, ড্যাম্প এবং সোসাইটির নিয়মের সাথে কীভাবে মানিয়ে কাজ হয়?",
      },
      directAnswer: {
        en: "Kolkata’s Gangetic delta air crosses 80% relative humidity during monsoon, causing cheap ₹36/sq ft 0.7mm coatings to bubble and peel. Bengal Epoxy tests every Kolkata slab with a non-destructive pinless moisture meter (<4% RH limit), uses HEPA vacuum grinders for low-dust work, and applies an anti-damp primer before any decorative pour.",
        bn: "বর্ষায় কলকাতার বাতাসে ৮০%-এর বেশি আর্দ্রতা থাকায় সস্তার ০.৭ মিমি রং দ্রুত ফোসকা পড়ে উঠে যায়। Bengal Epoxy প্রতিটি সাইটে পিনলেস ময়েশ্চার মিটারে (<৪% RH) আর্দ্রতা মেপে HEPA ভ্যাকুয়াম গ্রাইন্ডিং ও অ্যান্টি-ড্যাম্প প্রাইমার ব্যবহার করে, যাতে ড্যাম্প থেকেও মেঝে অটুট থাকে।",
      },
      stressCards: [
        {
          metric: "80%+ RH",
          title: { en: "Gangetic Monsoon Humidity", bn: "গঙ্গা-বদ্বীপের ভ্যাপসা বর্ষা" },
          problem: {
            en: "Trapped vapor beneath non-tested slabs causes thin coatings to blister within 3–6 months.",
            bn: "আর্দ্রতা না মেপে কাজ করলে ৩–৬ মাসের মধ্যে সস্তা কোটিং ফুলে ওঠে।",
          },
          solution: {
            en: "Pinless <4% RH slab audit + 100% solids deep-penetrating anti-damp epoxy primer.",
            bn: "<৪% RH ডিজিটাল পরীক্ষা ও ১০০% সলিডস ডিপ-পেনিট্রেটিং অ্যান্টি-ড্যাম্প প্রাইমার।",
          },
        },
        {
          metric: "Zero Demolition",
          title: { en: "Housing Society Restrictions", bn: "আবাসন সোসাইটির নিয়ম" },
          problem: {
            en: "Breaking old mosaic or tiles violates society work hours, clogs service lifts, and creates rubble.",
            bn: "পুরনো মোজাইক বা টাইলস ভাঙলে প্রচুর ধুলো ও সোসাইটির কাজের সময়ের বাধা তৈরি হয়।",
          },
          solution: {
            en: "Direct diamond-ground overlay over sound tiles using HEPA dust extractors within daytime windows.",
            bn: "দিনের নির্ধারিত সময়ে HEPA ডাস্ট-ফ্রি গ্রাইন্ডিং করে পুরনো টাইলসের উপরেই সরাসরি ইনস্টলেশন।",
          },
        },
        {
          metric: "Saline & Kitchen Air",
          title: { en: "Seepage & Wet-Area Slip", bn: "নোনা ড্যাম্প ও ভেজা মেঝে" },
          problem: {
            en: "Ground-floor seepage and wet balcony tiles stay slippery through July–October.",
            bn: "নিচতলার ড্যাম্প ও বর্ষায় ভিজে থাকা বারান্দার টাইলস পিচ্ছিল বিপদ ডেকে আনে।",
          },
          solution: {
            en: "Micro-textured Sandtone 3mm grip finish + non-porous waterproof epoxy seal.",
            bn: "ভেজা জায়গার জন্য স্যান্ডটোন অ্যান্টি-স্লিপ টেক্সচার ও জলেরোধী এপক্সি সিল।",
          },
        },
      ],
    },
    executionProtocol: {
      heading: {
        en: "How we execute a bubble-free floor in Kolkata’s climate",
        bn: "কলকাতার আবহাওয়ায় নিখুঁত এপক্সি মেঝে তৈরির ৭ ধাপ",
      },
      directAnswer: {
        en: "A Kolkata installation takes 3 to 5 days depending on area and floor system, with light foot traffic allowed 24 hours after the final UV Polyurethane shield. Every step is timed around Kolkata housing-society daytime slots (10 AM–6 PM) and indoor humidity control.",
        bn: "কলকাতায় ফ্ল্যাটের আয়তন অনুযায়ী কাজ শেষ হতে ৩ থেকে ৫ দিন সময় লাগে এবং শেষ ইউভি শিল্ডের ২৪ ঘণ্টা পর থেকেই হালকা হাঁটাচলা করা যায়। প্রতিটি ধাপ সোসাইটির কাজের সময় ও ঘরের আর্দ্রতা নিয়ন্ত্রণে রেখে সম্পন্ন হয়।",
      },
      siteLogisticsNote: {
        en: "Coordinated for Kolkata apartment service lifts, quiet daytime grinding slots, and ventilated curing.",
        bn: "কলকাতার ফ্ল্যাটের সার্ভিস লিফট ও সোসাইটির দিনের কাজের সময়ের সাথে সমন্বয় করে কাজ করা হয়।",
      },
      durationSummary: {
        en: "3–5 days finish · Light walk after 24 hrs · Full cure 72 hrs",
        bn: "৩–৫ দিনে সম্পন্ন · ২৪ ঘণ্টায় হালকা ব্যবহার · ৭২ ঘণ্টায় পূর্ণ সেট",
      },
      steps: buildProtocolSteps({
        "01": {
          en: "Check ground-floor seepage and bathroom-adjacent walls in Kolkata flats before quoting.",
          bn: "কলকাতার নিচতলা ও বাথরুম-সংলগ্ন মেঝের আর্দ্রতা পিনলেস মিটারে পরীক্ষা।",
        },
        "02": {
          en: "HEPA vacuum-assisted planetary grinding removes tile glaze cleanly without filling corridors with dust.",
          bn: "HEPA ভ্যাকুয়াম যুক্ত গ্রাইন্ডারে টাইলসের ওপরের পালিশ তুলে ফেলা হয় ধুলো না ছড়িয়েই।",
        },
        "03": {
          en: "Every tile grout grid is V-grooved and filled flat so joint shadows never telegraph through metallic resin.",
          bn: "পুরনো টাইলসের প্রতিটি জোড় সমানভাবে ভরাট করা হয় যাতে মেটালিক নকশায় দাগ না আসে।",
        },
        "04": {
          en: "Two-part moisture-tolerant epoxy primer locks dampness inside older Kolkata concrete slabs.",
          bn: "পুরনো কলকাতার ছাদ বা মেঝের নোনা বাষ্প আটকাতে ড্যাম্প-প্রুফ প্রাইমার প্রয়োগ।",
        },
        "05": {
          en: "Self-levelling polymer screed creates mirror flatness across undulating older flat floors.",
          bn: "পুরনো ফ্ল্যাটের উঁচু-নিচু ঢাল সমান করতে সেল্ফ-লেভেলিং স্কিড স্তর।",
        },
        "06": {
          en: "Calibrated 3mm monocolor or 5mm metallic flow poured with spike-rolling in controlled evening/morning windows.",
          bn: "তাপমাত্রা বুঝে ৩ মিমি মনোকলার বা ৫ মিমি মেটালিক রেজিন ঢালাই ও এয়ার-বাবল রিমুভাল।",
        },
        "07": {
          en: "Low-odor UV Polyurethane shield applied for balcony-sun resistance and signed 1–5 year guarantee handed over.",
          bn: "বারান্দার রোদে রং না চটার জন্য ইউভি পিইউ শিল্ড ও ১–৫ বছরের লিখিত ওয়ারেন্টি হস্তান্তর।",
        },
      }),
    },
    whyBengalEpoxy: {
      heading: {
        en: "Why Kolkata homeowners and businesses choose Bengal Epoxy",
        bn: "কলকাতার বাড়ির মালিক ও ব্যবসায়ীরা কেন Bengal Epoxy বেছে নেন",
      },
      directAnswer: {
        en: "Unlike out-of-state directory listings or painters selling 0.7mm floor paint, Bengal Epoxy operates with its own trained crew, pinless moisture meters, HEPA diamond grinders, and certified Pidilite, Sika, Ardex Endura, MYK Arment, and Atul India resins—backed by transparent ₹75–₹360/sq ft pricing and a written 1–5 year guarantee.",
        bn: "ভিনরাজ্যের ডিরেক্টরি ঠিকাদার বা পাতলা রং-মিস্ত্রির বদলে Bengal Epoxy নিজস্ব প্রশিক্ষিত টিম, ডিজিটাল ময়েশ্চার মিটার, HEPA গ্রাইন্ডার এবং Pidilite, Sika, Ardex Endura, MYK Arment ও Atul India-র আসল রেজিন ব্যবহার করে—স্পষ্ট ₹৭৫–₹৩৬০/sq ft রেট ও লিখিত ওয়ারেন্টি সহ।",
      },
      pillars: [
        {
          title: { en: "Honest Thickness vs. ₹36 Paint Quotes", bn: "পাতলা রঙের বদলে প্রকৃত ৩–৬ মিমি পুরুত্ব" },
          body: {
            en: "We clearly specify millimeter build (3mm, 5mm, 6mm) in writing so you never confuse decorative resin floors with 0.7mm garage paint.",
            bn: "কোটেশনে স্পষ্ট মিলিমিটার পুরুত্ব উল্লেখ থাকে, যাতে ০.৭ মিমি সাধারণ রঙের সাথে বিভ্রান্তি না হয়।",
          },
        },
        {
          title: { en: "Zero-Breakage Tile Overlay", bn: "পুরনো টাইলস না ভেঙেই নতুন রূপ" },
          body: {
            en: "Ideal for occupied Salt Lake, New Town, and South Kolkata flats—no mortar rubble, no service-lift damage.",
            bn: "সল্টলেক, নিউ টাউন বা দক্ষিণ কলকাতার বসবাসযোগ্য ফ্ল্যাটে কোনো ভাঙচুর ছাড়াই কাজ।",
          },
        },
        {
          title: { en: "Written Workmanship Guarantee", bn: "লিখিত কাজের গ্যারান্টি" },
          body: {
            en: "1-Year Silver, 3-Year Gold, or 5-Year Royal Platinum written warranty covering debonding and bubbling when moisture checks pass.",
            bn: "আর্দ্রতা পরীক্ষায় উত্তীর্ণ মেঝের জন্য ১, ৩ বা ৫ বছরের লিখিত ওয়ারেন্টি সার্টিফিকেট।",
          },
        },
      ],
    },
    spaceTiles: [
      {
        id: "home",
        label: { en: "Flats & Houses", bn: "ফ্ল্যাট ও বাড়ি" },
        localUseCase: { en: "Salt Lake, Ballygunge & Behala living rooms, kitchens & balconies", bn: "সল্টলেক, বালিগঞ্জ ও বেহালার ফ্ল্যাটের লিভিং রুম ও রান্নাঘর" },
        recommendedSystem: "3mm Monocolor / 5mm Metallic",
        thickness: "3.0 – 5.0 mm",
        priceRange: "₹75 – ₹240 / sq ft",
      },
      {
        id: "showroom",
        label: { en: "Shops & Showrooms", bn: "দোকান ও শোরুম" },
        localUseCase: { en: "Park Street, Gariahat & Sector V cafés, studios & boutiques", bn: "পার্ক স্ট্রিট, গড়িয়াহাট ও সেক্টর-৫-এর ক্যাফে ও শোরুম" },
        recommendedSystem: "5mm Metallic / 3D Optical",
        thickness: "5.0 mm",
        priceRange: "₹145 – ₹360 / sq ft",
      },
      {
        id: "factory",
        label: { en: "Warehouses & Labs", bn: "গুদাম ও ল্যাব" },
        localUseCase: { en: "Kasba, Bantala & Taratala godowns, cleanrooms & garages", bn: "কসবা, বানতলা ও তারাতলার গুদাম ও ওয়ার্কশপ" },
        recommendedSystem: "5mm–6mm Heavy Industrial / ESD",
        thickness: "5.0 – 6.0 mm",
        priceRange: "₹95 – ₹155 / sq ft",
      },
      {
        id: "hospitality",
        label: { en: "Clinics & Hotels", bn: "ক্লিনিক ও হোটেল" },
        localUseCase: { en: "New Town & EM Bypass clinics, dental suites & boutique stays", bn: "নিউ টাউন ও ইএম বাইপাসের ক্লিনিক ও বুটিক হোটেল" },
        recommendedSystem: "3mm Monocolor / Granular",
        thickness: "3.0 mm",
        priceRange: "₹75 – ₹200 / sq ft",
      },
    ],
    localZones: ["Salt Lake (Bidhannagar)", "New Town (Rajarhat)", "Ballygunge & Gariahat", "Behala & Tollygunge", "EM Bypass & Kasba", "North Kolkata"],
    aeoQuestions: [
      {
        q: { en: "How much does epoxy flooring cost in Kolkata?", bn: "কলকাতায় এপক্সি ফ্লোরিং করতে প্রতি স্কয়ার ফুটে কত খরচ হয়?" },
        directAnswer: {
          en: "In Kolkata, professional Bengal Epoxy flooring costs ₹75 to ₹120 per sq ft for 3mm seamless monocolor, ₹105 to ₹170 for 3mm Sandtone anti-slip, ₹145 to ₹240 for 5mm metallic flow, ₹205 to ₹360 for 3D optical finishes, and ₹95 to ₹155 for 5–6mm heavy industrial systems.",
          bn: "কলকাতায় Bengal Epoxy-র ৩ মিমি মনোকলার ফ্লোরিংয়ের খরচ প্রতি বর্গফুট ₹৭৫–₹১২০, স্যান্ডটোন ₹১০৫–₹১৭০, ৫ মিমি মেটালিক ₹১৪৫–₹২৪০, ৩ডি ডিজাইন ₹২০৫–₹৩৬০ এবং ৫–৬ মিমি ইন্ডাস্ট্রিয়াল সিস্টেম ₹৯৫–₹১৫৫।",
        },
        detail: {
          en: "Exact pricing depends on room sq ft, whether existing tiles need joint filling, and moisture-barrier primer requirements verified during the free Kolkata site visit.",
          bn: "মোট আয়তন, পুরনো টাইলসের অবস্থা ও অ্যান্টি-ড্যাম্প প্রাইমারের প্রয়োজন অনুযায়ী ফ্রি সাইট ভিজিটের পর চূড়ান্ত কোটেশন দেওয়া হয়।",
        },
      },
      {
        q: { en: "Will epoxy flooring peel or bubble in Kolkata monsoon humidity?", bn: "কলকাতার বর্ষার ভ্যাপসা গরমে এপক্সি মেঝে কি ফোসকা পড়ে বা উঠে যায়?" },
        directAnswer: {
          en: "Epoxy does not peel in Kolkata’s monsoon if slab moisture is tested below 4% RH and a 100% solids moisture-tolerant primer is applied over diamond-ground concrete. Peeling happens when contractors skip grinding or apply thin 0.7mm solvent paint directly over damp cement or glazed tiles.",
          bn: "কাজের আগে মেঝের আর্দ্রতা ৪% RH-এর নিচে নিশ্চিত করে ডায়মন্ড গ্রাইন্ডিং ও অ্যান্টি-ড্যাম্প প্রাইমার ব্যবহার করলে বর্ষাতেও এপক্সি ওঠে না। কেবল প্রিপারেশন বাদ দিয়ে পাতলা রং করলে ফোসকা পড়ে।",
        },
        detail: {
          en: "Our Kolkata crew runs pinless hygrometer checks across ground-floor rooms and wet-wall edges before mixing resin.",
          bn: "আমাদের টিম নিচতলা ও বাথরুম-সংলগ্ন দেয়ালের ধার বরাবর ডিজিটাল আর্দ্রতা মেপে তবেই প্রাইমার শুরু করে।",
        },
      },
      {
        q: { en: "Can epoxy be installed directly over old tiles in a Kolkata flat?", bn: "কলকাতার পুরনো ফ্ল্যাটের টাইলসের ওপর কি ভাঙচুর ছাড়াই এপক্সি করা যায়?" },
        directAnswer: {
          en: "Yes. Provided existing ceramic or mosaic tiles are firmly bonded without hollow tapping sounds, Bengal Epoxy diamond-grinds the top glaze using HEPA dust extractors, fills every grout line with epoxy putty, and pours a seamless 3mm or 5mm floor directly on top—without noisy demolition.",
          bn: "হ্যাঁ। পুরনো টাইলস বা মোজাইক যদি ভেতর থেকে ফাঁপা না থাকে, তবে মেঝে না ভেঙেই HEPA ডায়মন্ড গ্রাইন্ডিং ও গ্রাউট ফিলিং করে সরাসরি ৩ বা ৫ মিমি এপক্সি ঢালা যায়।",
        },
        detail: {
          en: "This adds only 3–5mm to floor height, so main doors and housing-society common corridors remain undisturbed.",
          bn: "মেঝের উচ্চতা মাত্র ৩–৫ মিমি বাড়ে, তাই দরজা কাটা বা আবর্জনা নামানোর প্রয়োজন হয় না।",
        },
      },
      {
        q: { en: "How long does epoxy flooring take and when can we walk on it?", bn: "কাজ শেষ হতে কতদিন লাগে এবং কবে থেকে ঘরের মেঝে ব্যবহার করা যাবে?" },
        directAnswer: {
          en: "A typical Kolkata flat or showroom installation takes 3 to 5 days from grinding to the final UV Polyurethane topcoat. Light barefoot walking is safe 24 hours after the topcoat, furniture can return after 48 hours, and full chemical and heavy-load cure completes at 72 hours.",
          bn: "সাধারণ ফ্ল্যাট বা শোরুমে কাজ শেষ হতে ৩ থেকে ৫ দিন লাগে। শেষ কোটের ২৪ ঘণ্টা পর হালকা হাঁটা যায়, ৪৮ ঘণ্টা পর আসবাব রাখা যায় এবং ৭২ ঘণ্টায় সম্পূর্ণ শক্ত হয়ে যায়।",
        },
        detail: {
          en: "We plan schedules room-by-room when families or offices need phased access.",
          bn: "প্রয়োজনে ঘর বা অংশ ভাগ করে কাজ করা হয় যাতে বসবাসে অসুবিধা না হয়।",
        },
      },
      {
        q: { en: "Is epoxy flooring slippery during Kolkata rains or in bathrooms?", bn: "বর্ষাকালে বা বাথরুমের ভেজা অবস্থায় এপক্সি মেঝে কি পিচ্ছিল হয়?" },
        directAnswer: {
          en: "Mirror-gloss metallic epoxy can feel slick when soaked with water, just like polished marble. For Kolkata kitchens, bathrooms, balconies, and foyers, Bengal Epoxy offers 3mm Sandtone micro-textured finishes and anti-slip silica additives in the PU topcoat for reliable barefoot grip.",
          bn: "হাই-গ্লস মেঝে ভেজা অবস্থায় মার্বেলের মতোই একটু পিচ্ছিল হতে পারে। তাই রান্নাঘর, বাথরুম ও বারান্দার জন্য Bengal Epoxy-র ৩ মিমি স্যান্ডটোন ও অ্যান্টি-স্লিপ পিইউ টপকোট ব্যবহার করা হয়, যা ভেজা পায়েও নিরাপদ।",
        },
        detail: {
          en: "Living rooms keep mirror gloss while wet zones get subtle matte traction.",
          bn: "বসার ঘরে গ্লস এবং ভেজা অংশে অ্যান্টি-স্লিপ গ্রিপ—একই বাড়িতে দুটোই কাস্টমাইজ করা যায়।",
        },
      },
      {
        q: { en: "What is the difference between 3mm, 5mm, and 6mm epoxy systems?", bn: "৩ মিমি, ৫ মিমি এবং ৬ মিমি এপক্সির মধ্যে মূল পার্থক্য কী?" },
        directAnswer: {
          en: "3mm systems suit residential rooms, clinics, and light shops; 5mm metallic and 3D systems add deeper optical clarity and higher impact absorption; 5–6mm heavy industrial screeds withstand pallet jacks, dropped tools, and chemical bays. Thinner 0.7mm coatings are only light paint coats.",
          bn: "৩ মিমি বাড়ি ও ক্লিনিকের জন্য, ৫ মিমি মেটালিক বা ৩ডি গ্লস ও মজবুতির জন্য, আর ৫–৬ মিমি ভারী কারখানা ও গুদামের লোড নেওয়ার জন্য তৈরি। পাতলা ০.৭ মিমি মূলত সাধারণ রং মাত্র।",
        },
        detail: {
          en: "Always ask contractors for wet-film and dry-film millimeter thickness in writing.",
          bn: "কাজ দেওয়ার আগে মিলিমিটার পুরুত্ব লিখিতভাবে জেনে নেওয়া জরুরি।",
        },
      },
      {
        q: { en: "Does Bengal Epoxy handle housing-society noise and work-hour rules?", bn: "হাউজিং সোসাইটির শব্দ ও কাজের সময়ের নিয়ম মেনে কি কাজ করা হয়?" },
        directAnswer: {
          en: "Yes. Our Kolkata crew works strictly within housing-society daytime windows, uses vacuum-shrouded diamond grinders to contain dust inside the flat, and delivers materials in sealed pails via standard service lifts without hauling loose sand, cement, or broken tile debris.",
          bn: "হ্যাঁ। আমাদের টিম সোসাইটির নির্ধারিত দিনের সময়েই কাজ করে, HEPA ভ্যাকুয়াম গ্রাইন্ডার ব্যবহার করায় ধুলো বাইরে ছড়ায় না এবং বালি-সিমেন্টের বদলে সিল করা বালতিতে মেটেরিয়াল নিয়ে যায়।",
        },
        detail: {
          en: "We can share method statements with society facility managers before starting.",
          bn: "প্রয়োজনে সোসাইটি অফিসের জন্য কাজের বিবরণী আগেই জমা দেওয়া হয়।",
        },
      },
      {
        q: { en: "Can we finish before Durga Puja or a wedding date?", bn: "দুর্গাপূজা বা বাড়ির অনুষ্ঠানের আগে কি কাজ শেষ করা সম্ভব?" },
        directAnswer: {
          en: "Yes, provided site inspection and slab moisture testing happen at least 10 to 14 days before your target handover date. Book your Kolkata site visit early ahead of Durga Puja or winter wedding seasons so curing completes comfortably without rushing coats.",
          bn: "হ্যাঁ, তবে দুর্গাপূজা বা অনুষ্ঠানের অন্তত ১০–১৪ দিন আগে ফ্রি সাইট ভিজিট ও আর্দ্রতা পরীক্ষা করিয়ে বুকিং করলে কোনো তাড়াহুড়ো ছাড়াই নিখুঁত কিউরিং সহ কাজ শেষ করা যায়।",
        },
        detail: {
          en: "Honest cure scheduling protects gloss and long-term bond strength.",
          bn: "সঠিক সময়ে কিউরিং সম্পন্ন হলে মেঝের উজ্জ্বলতা ও স্থায়িত্ব বজায় থাকে।",
        },
      },
    ],
    reviews: [],
  },

  jhargram: {
    slug: "jhargram",
    name: "Jhargram",
    alternateNames: ["Jangalmahal", "Lodhasuli", "Gopiballavpur", "Belpahari"],
    bengaliName: "ঝাড়গ্রাম",
    isHeadquarters: true,
    coordinates: { lat: 22.455, lng: 86.9974, mapX: 25, mapY: 69 },
    driveFromHq: { en: "Home Base & Technical HQ — fastest inspection dispatch", bn: "আমাদের মূল ঘাঁটি — দ্রুততম সাইট ভিজিট ও নিজস্ব টিম" },
    ogImage: "/og/sandtone-epoxy-floor-jhargram.webp",
    ogImageAlt: "Warm sandtone seamless epoxy flooring for Jhargram homes and eco-resorts by Bengal Epoxy",
    seo: {
      en: {
        title: "Epoxy Flooring in Jhargram – Local Team | Bengal Epoxy",
        description:
          "Jhargram’s own epoxy flooring specialist (HQ). Stain-proof 3mm–5mm seamless floors for homes, resorts, homestays & shops. Free site inspection.",
      },
      bn: {
        title: "ঝাড়গ্রামে এপক্সি ফ্লোরিং – নিজস্ব লোকাল টিম | Bengal Epoxy",
        description:
          "ঝাড়গ্রামে আমাদের হেডকোয়ার্টার টিম। লাল মাটির দাগ ও বর্ষার ড্যাম্প থেকে সুরক্ষিত বাড়ি, রিসর্ট ও হোমস্টের জোড়হীন এপক্সি মেঝে।",
      },
    },
    heritageTag: {
      en: "Jhargram Home Base · Sal & Tribal Art",
      bn: "ঝাড়গ্রাম হোম বেস · শালবন ও লোকশিল্প",
      motifCaption: {
        en: "Inspired by Jangalmahal Sal canopies & geometric Santhal wall-art borders",
        bn: "জঙ্গলমহলের শালবন ও সাঁওতাল দেয়ালচিত্রের জ্যামিতিক কারুকাজে অনুপ্রাণিত",
      },
    },
    hero: {
      h1: {
        en: "Epoxy Flooring in Jhargram",
        bn: "ঝাড়গ্রামে আমাদের নিজস্ব এপক্সি টিম",
      },
      subLine: {
        en: "ঝাড়গ্রামের বাড়ি, রিসর্ট ও দোকানের জন্য নিখুঁত, জোড়হীন epoxy মেঝে",
        bn: "ঝাড়গ্রামের বাড়ি, রিসর্ট ও দোকানের জন্য নিখুঁত, জোড়হীন epoxy মেঝে",
      },
      promise: {
        en: "Installed directly by our Jhargram HQ crew—stopping red laterite soil stains and monsoon dampness in homes, homestays, and resorts.",
        bn: "আমাদের ঝাড়গ্রাম হেডকোয়ার্টারের নিজস্ব টিমের কাজ—লাল মাটির দাগ ও বর্ষার ড্যাম্প থেকে বাড়ি, রিসর্ট ও হোমস্টের মেঝেকে রাখে সুরক্ষিত।",
      },
      climateBadge: { en: "Laterite Dust & Monsoon Ready", bn: "লাল মাটি ও বর্ষা উপযোগী" },
      thicknessBadge: "3mm · 5mm · 6mm",
      whatsappPrefill: {
        en: "Hello Bengal Epoxy, I am writing from Jhargram. I would like a free site inspection for ___ sq ft epoxy flooring.",
        bn: "নমস্কার, আমি ঝাড়গ্রাম থেকে লিখছি। আমার ___ sq ft জায়গায় epoxy floor নিয়ে জানতে চাই।",
      },
    },
    whatIsEpoxy: {
      heading: {
        en: "What is epoxy flooring and which types suit Jhargram properties?",
        bn: "এপক্সি ফ্লোরিং কী এবং ঝাড়গ্রামের বাড়ি ও রিসর্টের জন্য কোনটি ভালো?",
      },
      directAnswer: {
        en: "Epoxy flooring is a 3mm to 6mm liquid-applied polymer resin floor that hardens into one seamless, non-porous surface without tile joints. From our Jhargram headquarters, Bengal Epoxy installs warm 3mm Sandtone anti-slip floors for resort verandas and homes, 3mm monocolor and granular flake for shops, and 5mm metallic flow for statement interiors.",
        bn: "এপক্সি ফ্লোরিং হলো ৩ থেকে ৬ মিমি পুরু তরল পলিমার রেজিনের মেঝে, যা শক্ত হয়ে সম্পূর্ণ জোড়হীন ও জল-নিরোধী আস্তরণ তৈরি করে। ঝাড়গ্রাম হেডকোয়ার্টার থেকে Bengal Epoxy রিসর্ট ও বাড়ির জন্য ৩ মিমি স্যান্ডটোন, দোকানের জন্য মনোকলার বা ফ্লেক এবং বিশেষ ঘরের জন্য ৫ মিমি মেটালিক ইনস্টল করে।",
      },
      glossaryTerms: [
        { term: "Non-Porous Seal", bnMeaning: "ছিদ্রহীন মেঝে — লাল মাটি ভেতরে ঢোকে না", enMeaning: "Zero surface pores so red mud wipes away" },
        { term: "Sandtone Anti-Slip", bnMeaning: "ভেজা বারান্দায় পিছলে না যাওয়ার গ্রিপ", enMeaning: "Warm matte traction for porches & bathrooms" },
        { term: "Local HQ Dispatch", bnMeaning: "ঝাড়গ্রাম থেকেই সরাসরি মিস্ত্রি ও মেশিন", enMeaning: "Same-town inspection and fast after-care" },
      ],
    },
    whyNotTraditional: {
      heading: {
        en: "Why choose epoxy over red-oxide cement or tiles in Jhargram?",
        bn: "ঝাড়গ্রামে সিমেন্ট বা টাইলসের বদলে এপক্সি কেন বেশি কার্যকর?",
      },
      directAnswer: {
        en: "In Jhargram, iron-rich red laterite dust settles into cement pores and stains white tile grout permanently reddish-brown within one monsoon. Because Bengal Epoxy creates a completely joint-free, non-porous resin surface over your slab or old tiles, laterite mud and rainwater wipe clean in one mop without harsh acid washing.",
        bn: "ঝাড়গ্রামের লৌহসমৃদ্ধ লাল মাটি সাধারণ সিমেন্ট বা টাইলসের জোড়ে ঢুকে স্থায়ী লালচে দাগ ফেলে দেয়। Bengal Epoxy-র জোড়হীন ও ছিদ্রহীন মেঝেতে লাল মাটি বা বর্ষার কাদা আটকে থাকে না—সাধারণ ভেজা কাপড়েই সহজে পরিষ্কার হয়ে যায়।",
      },
      localPainPoint: {
        en: "Registered homestays, forest resorts, and ground-floor villas deal with heavy footwear mud and guest-season wear.",
        bn: "ঝাড়গ্রামের রিসর্ট, হোমস্টে এবং একতলা বাড়িতে পর্যটক ও জুতোর কাদা-মাটি সামলানো বড় চ্যালেঞ্জ।",
      },
    },
    climateProfile: {
      heading: {
        en: "How does epoxy solve Jhargram’s red soil, damp ground slabs, and tourist-season timelines?",
        bn: "ঝাড়গ্রামের লাল মাটি, একতলার ড্যাম্প ও পর্যটন মরশুমের সময়ের চাপ কীভাবে সামলানো হয়?",
      },
      directAnswer: {
        en: "Jhargram combines red laterite dust in dry months with intense monsoon soil moisture under ground-floor slabs. Bengal Epoxy performs pinless slab moisture testing (<4% RH), seals sub-slab vapor with an anti-damp primer, and delivers fast 3–5 day turnaround directly from our Jhargram base before peak winter tourism begins.",
        bn: "ঝাড়গ্রামে শুষ্ক সময়ে লাল ধুলো এবং বর্ষায় মাটির নিচের আর্দ্রতা মেঝের প্রধান শত্রু। Bengal Epoxy আমাদের ঝাড়গ্রাম ঘাঁটি থেকেই <৪% RH পরীক্ষা ও অ্যান্টি-ড্যাম্প প্রাইমার দিয়ে কাজ করে, যাতে শীতের পর্যটন মরশুমের আগেই রিসর্ট ও হোমস্টে প্রস্তুত হয়ে যায়।",
      },
      stressCards: [
        {
          metric: "Laterite Soil",
          title: { en: "Red Mud & Iron Dust Staining", bn: "লাল মাটি ও ধুলোর স্থায়ী দাগ" },
          problem: {
            en: "Red soil pigments embed into porous IPS cement and tile grout lines around doorways and resort lobbies.",
            bn: "বাড়ির প্রবেশপথ ও রিসর্ট লবির সিমেন্ট বা টাইলসের ফাঁকে লাল মাটির দাগ বসে যায়।",
          },
          solution: {
            en: "Stain-resistant UV Polyurethane seal over Sandtone or Granular epoxy—wipes spotless in seconds.",
            bn: "স্যান্ডটোন বা গ্রানুলার এপক্সির ওপর ইউভি পিইউ শিল্ড, যা এক মোছাতেই ঝকঝকে থাকে।",
          },
        },
        {
          metric: "Ground Slabs",
          title: { en: "Monsoon Capillary Dampness", bn: "বর্ষায় মাটি থেকে ওঠা ড্যাম্প" },
          problem: {
            en: "Independent houses and cottages sit directly over damp laterite soil that pushes moisture upward.",
            bn: "স্বতন্ত্র বাড়ি বা কটেজের মেঝে সরাসরি মাটির ওপর থাকায় বর্ষায় ড্যাম্প উঠে আসে।",
          },
          solution: {
            en: "Digital <4% RH check + deep-penetrating 100% solids moisture-barrier epoxy primer.",
            bn: "ডিজিটাল আর্দ্রতা যাচাই ও গভীরভাবে প্রবেশকারী অ্যান্টি-ড্যাম্প প্রাইমার।",
          },
        },
        {
          metric: "Pre-Season",
          title: { en: "Hospitality & Homestay Deadlines", bn: "পর্যটন মরশুমের আগে দ্রুত কাজ" },
          problem: {
            en: "Waiting on contractors from Kolkata delays small-town resorts and costs extra mobilization.",
            bn: "কলকাতা থেকে টিম আনতে দেরি ও বাড়তি যাতায়াত খরচ হয়।",
          },
          solution: {
            en: "Direct Jhargram HQ crew with zero outstation mobilization delay and local warranty support.",
            bn: "ঝাড়গ্রামের নিজস্ব টিম থাকায় দ্রুত কাজ শুরু ও পরবর্তী সার্ভিসের নিশ্চয়তা।",
          },
        },
      ],
    },
    executionProtocol: {
      heading: {
        en: "How our Jhargram HQ team executes a perfect floor",
        bn: "ঝাড়গ্রামে আমাদের নিজস্ব টিম যেভাবে নিখুঁত মেঝে তৈরি করে",
      },
      directAnswer: {
        en: "Because Bengal Epoxy is based in Jhargram, our supervisors visit your home, homestay, or shop promptly for a free moisture inspection and complete most 3mm–5mm installations in 3 to 4 days with local after-care support.",
        bn: "ঝাড়গ্রামে আমাদের মূল অফিস হওয়ায় আমরাই সবচেয়ে দ্রুত ফ্রি সাইট ভিজিট ও আর্দ্রতা পরীক্ষা করি এবং ৩ থেকে ৪ দিনের মধ্যে স্থানীয় টিমের তত্ত্বাবধানে কাজ শেষ করি।",
      },
      siteLogisticsNote: {
        en: "Direct dispatch from our Jhargram base (22.4550° N, 86.9974° E)—same-district team, zero middlemen.",
        bn: "ঝাড়গ্রাম থেকে সরাসরি নিজস্ব টেকনিশিয়ান ও মেশিন—কোনো তৃতীয় পক্ষ বা মধ্যস্থতাকারী নেই।",
      },
      durationSummary: {
        en: "3–4 days finish · Light walk after 24 hrs · Local HQ warranty support",
        bn: "৩–৪ দিনে সম্পন্ন · ২৪ ঘণ্টায় হালকা হাঁটা · লোকাল অফিস থেকে সার্ভিস",
      },
      steps: buildProtocolSteps({
        "01": {
          en: "Free local site inspection with pinless moisture readings across ground-floor cottages and courtyards.",
          bn: "কটেজ, হোমস্টে বা একতলা ঘরের মেঝেতে বিনামূল্যে ডিজিটাল আর্দ্রতা পরীক্ষা।",
        },
        "02": {
          en: "Diamond grinding clears loose cement laitance, red-soil film, and old paint.",
          bn: "ডায়মন্ড গ্রাইন্ডিংয়ে আলগা সিমেন্ট, লাল ধুলোর স্তর ও পুরনো রং পরিষ্কার করা হয়।",
        },
        "03": {
          en: "Expansion joints and foundation hairline cracks are V-grooved and stitched with structural epoxy putty.",
          bn: "ফাউন্ডেশনের সূক্ষ্ম ফাটল ও জয়েন্ট V-গ্রুভ করে মজবুত এপক্সি পুটি দিয়ে বাঁধা হয়।",
        },
        "04": {
          en: "100% solids anti-damp primer seals concrete pores against Jhargram’s monsoon groundwater rise.",
          bn: "বর্ষার জলীয় বাষ্প আটকাতে ১০০% সলিডস অ্যান্টি-ড্যাম্প প্রাইমার কোট।",
        },
        "05": {
          en: "Self-levelling screed levels uneven village-home slabs without adding heavy masonry load.",
          bn: "অসমান ছাদ বা মেঝেকে হালকা ও নিখুঁত সমান করতে সেল্ফ-লেভেলিং স্কিড।",
        },
        "06": {
          en: "Sandtone anti-slip, Granular terrazzo, or 5mm Metallic pour tailored for indoor rooms or shaded verandas.",
          bn: "বারান্দা বা ঘরের উপযোগী স্যান্ডটোন, গ্রানুলার বা ৫ মিমি মেটালিক রেজিন ঢালাই।",
        },
        "07": {
          en: "UV Polyurethane topcoat protects sunlit thresholds plus stamped 1–5 year written guarantee from our Jhargram HQ.",
          bn: "রোদ লাগা প্রবেশপথের জন্য ইউভি পিইউ কোট ও ঝাড়গ্রাম অফিসের লিখিত ওয়ারেন্টি।",
        },
      }),
    },
    whyBengalEpoxy: {
      heading: {
        en: "Why Jhargram residents and resort owners trust Bengal Epoxy",
        bn: "ঝাড়গ্রামের বাসিন্দা ও রিসর্ট মালিকরা কেন Bengal Epoxy-তে ভরসা করেন",
      },
      directAnswer: {
        en: "Bengal Epoxy is headquartered right in Jhargram, West Bengal—meaning you deal directly with the specialist team performing the work, not a distant call-center directory. You get real 3mm–6mm systems, transparent ₹75–₹360/sq ft pricing, industrial-grade materials, and fast in-town warranty follow-up.",
        bn: "Bengal Epoxy-র মূল ঘাঁটি ঝাড়গ্রামেই—তাই ভিনজেলার ঠিকাদারের ওপর ভরসা না করে সরাসরি আমাদের স্থানীয় বিশেষজ্ঞ টিমের সাথে কাজ করতে পারবেন। স্বচ্ছ ₹৭৫–₹৩৬০/sq ft রেট, আসল ৩–৬ মিমি পুরুত্ব এবং দ্রুত লোকাল সার্ভিস পাবেন।",
      },
      pillars: [
        {
          title: { en: "Your Own Jhargram Specialist Team", bn: "ঝাড়গ্রামের নিজস্ব দক্ষ টিম" },
          body: {
            en: "Headquartered in Jhargram—fast site visits across Jhargram town, Lodhasuli, Belpahari, and nearby blocks.",
            bn: "ঝাড়গ্রাম শহর, লোধাশুলি, বেলপাহাড়ি ও আশেপাশের এলাকায় দ্রুত ফ্রি সাইট ভিজিট।",
          },
        },
        {
          title: { en: "Hospitality & Monsoon Expertise", bn: "রিসর্ট ও বর্ষা উপযোগী সমাধান" },
          body: {
            en: "Custom Sandtone and Granular textures designed to handle barefoot guests, rain-soaked porches, and red dust.",
            bn: "অতিথিদের নিরাপদ চলাচল ও লাল ধুলো সামলাতে স্যান্ডটোন এবং গ্রানুলার ফ্লোর।",
          },
        },
        {
          title: { en: "Direct Local Accountability", bn: "সরাসরি স্থানীয় দায়বদ্ধতা" },
          body: {
            en: "Certified Pidilite, Sika, Ardex Endura, MYK Arment & Atul India materials with 1–5 year written guarantees.",
            bn: "নামীদামী ব্র্যান্ডের আসল কেমিক্যাল এবং ১ থেকে ৫ বছরের লিখিত গ্যারান্টি।",
          },
        },
      ],
    },
    spaceTiles: [
      {
        id: "home",
        label: { en: "Homes & Villas", bn: "বাড়ি ও ভিলা" },
        localUseCase: { en: "Ground-floor living rooms, kitchens & mud-free entryways", bn: "একতলার ঘর, রান্নাঘর ও ধুলোহীন প্রবেশপথ" },
        recommendedSystem: "3mm Monocolor / Sandtone",
        thickness: "3.0 mm",
        priceRange: "₹75 – ₹170 / sq ft",
      },
      {
        id: "hospitality",
        label: { en: "Resorts & Homestays", bn: "রিসর্ট ও হোমস্টে" },
        localUseCase: { en: "Cottages, dining pavilions, corridors & wet porches", bn: "কটেজ, ডাইনিং হল, বারান্দা ও লবি" },
        recommendedSystem: "3mm Sandtone / Granular / 5mm Metallic",
        thickness: "3.0 – 5.0 mm",
        priceRange: "₹105 – ₹240 / sq ft",
      },
      {
        id: "showroom",
        label: { en: "Shops & Clinics", bn: "দোকান ও ক্লিনিক" },
        localUseCase: { en: "Medical stores, diagnostic clinics & town showrooms", bn: "ওষুধের দোকান, ক্লিনিক ও শোরুম" },
        recommendedSystem: "3mm Seamless Monocolor",
        thickness: "3.0 mm",
        priceRange: "₹75 – ₹120 / sq ft",
      },
      {
        id: "factory",
        label: { en: "Godowns & Workshops", bn: "গুদাম ও ওয়ার্কশপ" },
        localUseCase: { en: "Storage sheds, rice/agro units & service garages", bn: "গুদাম, অ্যাগ্রো ইউনিট ও সার্ভিস গ্যারেজ" },
        recommendedSystem: "5mm–6mm Industrial Epoxy",
        thickness: "5.0 – 6.0 mm",
        priceRange: "₹95 – ₹155 / sq ft",
      },
    ],
    localZones: ["Jhargram Town", "Lodhasuli & NH-6 Belt", "Belpahari Tourism Belt", "Gopiballavpur", "Binpur & Jamboni"],
    aeoQuestions: [
      {
        q: { en: "Who provides professional epoxy flooring in Jhargram?", bn: "ঝাড়গ্রামে নির্ভরযোগ্য এপক্সি ফ্লোরিং সার্ভিস কারা দেয়?" },
        directAnswer: {
          en: "Bengal Epoxy is headquartered in Jhargram, West Bengal, providing on-site 3mm monocolor, Sandtone anti-slip, 5mm metallic, 3D optical, and 5–6mm industrial epoxy flooring for Jhargram homes, resorts, homestays, clinics, and workshops—with free pinless moisture inspections and written 1–5 year guarantees.",
          bn: "Bengal Epoxy-র হেডকোয়ার্টার ঝাড়গ্রামেই অবস্থিত। আমাদের নিজস্ব টিম ঝাড়গ্রামের বাড়ি, রিসর্ট, হোমস্টে, ক্লিনিক ও ওয়ার্কশপে ৩–৬ মিমি এপক্সি ফ্লোরিং করে—বিনামূল্যে আর্দ্রতা পরীক্ষা ও ১–৫ বছরের লিখিত গ্যারান্টি সহ।",
        },
        detail: {
          en: "Call or WhatsApp +91-97329-90333 to schedule an on-site visit anywhere in Jhargram district.",
          bn: "ঝাড়গ্রাম জেলার যেকোনো প্রান্তে ফ্রি সাইট ভিজিটের জন্য +91-97329-90333 নম্বরে যোগাযোগ করুন।",
        },
      },
      {
        q: { en: "Does epoxy flooring stop Jhargram red soil stains?", bn: "ঝাড়গ্রামের লাল মাটির দাগ কি এপক্সি মেঝেতে বসে যায়?" },
        directAnswer: {
          en: "No. Unlike porous cement or open tile grout lines that absorb iron-rich laterite mud in Jhargram, cured epoxy with a UV Polyurethane topcoat is completely non-porous and joint-free. Red footprints wipe off easily with plain water and mild cleaner without staining.",
          bn: "না। সিমেন্ট বা টাইলসের ফাঁকের মতো এপক্সিতে কোনো ছিদ্র বা জোড় নেই। ইউভি পিইউ টপকোটের কারণে ঝাড়গ্রামের লাল মাটি মেঝের ভেতরে ঢুকতে পারে না—হালকা মুছলেই পরিষ্কার হয়ে যায়।",
        },
        detail: {
          en: "For outdoor-facing doorways and resort porches, 3mm Sandtone or Granular flake hides dust best between cleanings.",
          bn: "প্রবেশপথ বা রিসর্টের বারান্দার জন্য ৩ মিমি স্যান্ডটোন বা গ্রানুলার ফিনিশ সবচেয়ে ভালো।",
        },
      },
      {
        q: { en: "How much does epoxy flooring cost in Jhargram?", bn: "ঝাড়গ্রামে এপক্সি ফ্লোরিংয়ের খরচ কত?" },
        directAnswer: {
          en: "Epoxy flooring in Jhargram ranges from ₹75 to ₹120 per sq ft for 3mm monocolor, ₹105 to ₹170 for 3mm Sandtone anti-slip, ₹125 to ₹200 for granular flake, ₹145 to ₹240 for 5mm metallic, and ₹95 to ₹155 for 5–6mm industrial coatings.",
          bn: "ঝাড়গ্রামে ৩ মিমি মনোকলার ₹৭৫–₹১২০/sq ft, স্যান্ডটোন অ্যান্টি-স্লিপ ₹১০৫–₹১৭০, গ্রানুলার ₹১২৫–₹২০০, ৫ মিমি মেটালিক ₹১৪৫–₹২৪০ এবং ইন্ডাস্ট্রিয়াল এপক্সি ₹৯৫–₹১৫৫ প্রতি বর্গফুট।",
        },
        detail: {
          en: "Because our team is local to Jhargram, you avoid heavy outstation mobilization fees on residential and homestay rooms.",
          bn: "লোকাল টিম হওয়ায় ছোট-মাঝারি বাড়ি বা হোমস্টের কাজে বাইরের টিমের মতো বাড়তি যাতায়াত খরচ লাগে না।",
        },
      },
      {
        q: { en: "Which epoxy floor is safest for Jhargram resorts and homestays?", bn: "ঝাড়গ্রামের রিসর্ট ও হোমস্টের জন্য কোন এপক্সি মেঝে সবচেয়ে নিরাপদ?" },
        directAnswer: {
          en: "For Jhargram resorts and homestays, 3mm Sandtone anti-slip or Granular Terrazzo-Flake is the safest choice. Both provide wet-foot traction on rainy verandas and bathrooms, resist luggage scratches and laterite mud, and clean rapidly between guest check-outs.",
          bn: "রিসর্ট ও হোমস্টের জন্য ৩ মিমি স্যান্ডটোন অ্যান্টি-স্লিপ বা গ্রানুলার ফ্লেক সবচেয়ে নিরাপদ—এগুলো ভেজা পায়ে পিছলায় না, লাগেজের দাগ প্রতিরোধ করে এবং অতিথি বদলের সময় দ্রুত পরিষ্কার করা যায়।",
        },
        detail: {
          en: "Guest lounges or dining rooms can pair Sandtone corridors with a 5mm metallic focal floor.",
          bn: "বারান্দায় স্যান্ডটোন আর ডাইনিং বা রিসেপশনে ৫ মিমি মেটালিক ফ্লোরের সুন্দর সমন্বয় করা যায়।",
        },
      },
      {
        q: { en: "Can epoxy stop ground-floor dampness in Jhargram houses?", bn: "ঝাড়গ্রামের একতলা ঘরের মেঝের ড্যাম্প কি এপক্সি দিয়ে আটকানো যায়?" },
        directAnswer: {
          en: "Yes, when slab moisture tests under 4% RH and a deep-penetrating 100% solids anti-damp epoxy primer is applied onto diamond-ground concrete. If severe active water seepage exists, our inspection detects it upfront so we advise structural damp repair before coating.",
          bn: "হ্যাঁ, যদি মেঝের আর্দ্রতা ৪% RH-এর নিচে থাকে তবে ডায়মন্ড গ্রাইন্ডিং ও অ্যান্টি-ড্যাম্প প্রাইমার মেঝের বাষ্প আটকে দেয়। আর বেশি জল ওঠা থাকলে ফ্রি ভিজিটেই তা জানিয়ে প্রয়োজনীয় মেরামতের পরামর্শ দেওয়া হয়।",
        },
        detail: {
          en: "We never coat blindly over wet slabs—honest diagnostics come before every quote.",
          bn: "আমরা কখনোই ভেজা মেঝের ওপর না বুঝে কোটিং চাপিয়ে দিই না।",
        },
      },
      {
        q: { en: "When should Jhargram resorts book to finish before winter season?", bn: "শীতের পর্যটন মরশুমের আগে রিসর্টের কাজ কবে বুক করা উচিত?" },
        directAnswer: {
          en: "Book your free Jhargram site inspection by late September or early October to complete installation before peak Durga Puja and winter tourist arrivals. Most cottage and lobby upgrades finish in 3 to 4 days, plus 72 hours for full heavy-furniture cure.",
          bn: "দুর্গাপূজা ও শীতের পর্যটন মরশুমের আগে কাজ শেষ করতে সেপ্টেম্বর শেষ বা অক্টোবর শুরুতে সাইট ভিজিট বুক করা সবচেয়ে ভালো। ৩–৪ দিনে কাজ ও ৭২ ঘণ্টায় পূর্ণ সেটিং সম্পন্ন হয়।",
        },
        detail: {
          en: "Phased cottage-by-cottage scheduling keeps existing bookings running smoothly.",
          bn: "চাইলে কটেজ বা রুম ভাগ করে পর্যায়ক্রমে কাজ করা যায়।",
        },
      },
    ],
    reviews: [],
  },

  kharagpur: {
    slug: "kharagpur",
    name: "Kharagpur",
    alternateNames: ["Nimpura", "Kharagpur Industrial Park", "IIT Kharagpur Belt", "Hijli"],
    bengaliName: "খড়গপুর",
    coordinates: { lat: 22.346, lng: 87.232, mapX: 39, mapY: 73 },
    driveFromHq: { en: "~45 km from Jhargram HQ via NH-6", bn: "ঝাড়গ্রাম ঘাঁটি থেকে মাত্র ~৪৫ কিমি (NH-6)" },
    ogImage: "/og/industrial-epoxy-floor-kharagpur.webp",
    ogImageAlt: "5mm to 6mm heavy industrial epoxy floor for Kharagpur factories and workshops by Bengal Epoxy",
    seo: {
      en: {
        title: "Epoxy Flooring in Kharagpur – Industrial & Home | Bengal Epoxy",
        description:
          "5mm–6mm heavy industrial, chemical-resistant & ESD epoxy for Kharagpur Nimpura factories plus 3mm–5mm home floors. Free site audit near NH-6.",
      },
      bn: {
        title: "খড়গপুরে এপক্সি ফ্লোরিং – ইন্ডাস্ট্রিয়াল ও বাড়ি | Bengal Epoxy",
        description:
          "খড়গপুর ও নিমপুরা ইন্ডাস্ট্রিয়াল পার্কের কারখানা, ল্যাব ও বাড়ির জন্য ৫–৬ মিমি হেভি-ডিউটি, কেমিক্যাল ও ইএসডি এপক্সি মেঝে।",
      },
    },
    heritageTag: {
      en: "Kharagpur Rail & Industrial Corridor",
      bn: "খড়গপুর রেল ও শিল্পাঞ্চল",
      motifCaption: {
        en: "Inspired by Kharagpur’s iconic railway truss arches & Nimpura industrial grid",
        bn: "খড়গপুরের ঐতিহ্যবাহী রেলওয়ে আর্চ ও নিমপুরা শিল্পাঞ্চলের জ্যামিতিতে অনুপ্রাণিত",
      },
    },
    hero: {
      h1: {
        en: "Epoxy Flooring in Kharagpur",
        bn: "খড়গপুরে ইন্ডাস্ট্রিয়াল ও হোম এপক্সি ফ্লোরিং",
      },
      subLine: {
        en: "কারখানা ও ওয়ার্কশপের জন্য শক্তপোক্ত epoxy মেঝে",
        bn: "কারখানা ও ওয়ার্কশপের জন্য শক্তপোক্ত epoxy মেঝে",
      },
      promise: {
        en: "5mm–6mm high-load, chemical-resistant & ESD floors for Nimpura Industrial Park and railway units—plus seamless 3mm–5mm home floors.",
        bn: "নিমপুরা ইন্ডাস্ট্রিয়াল পার্ক ও ওয়ার্কশপের জন্য ৫–৬ মিমি ভার-সহনশীল, কেমিক্যাল-প্রতিরোধী ও ইএসডি মেঝে—সাথে বাড়ির জন্য ৩–৫ মিমি সিস্টেম।",
      },
      climateBadge: { en: "42°C+ Heat & Heavy Load Spec", bn: "৪২°C+ গরম ও ভারী লোড উপযোগী" },
      thicknessBadge: "3mm · 5mm · 6mm ESD",
      whatsappPrefill: {
        en: "Hello Bengal Epoxy, I am writing from Kharagpur. I want an estimate for ___ sq ft epoxy flooring.",
        bn: "নমস্কার, আমি খড়গপুর থেকে লিখছি। আমার ___ sq ft জায়গায় epoxy floor নিয়ে জানতে চাই।",
      },
    },
    whatIsEpoxy: {
      heading: {
        en: "What is epoxy flooring and which grades serve Kharagpur factories and homes?",
        bn: "এপক্সি ফ্লোরিং কী এবং খড়গপুরের কারখানা ও বাড়ির জন্য কোন গ্রেড দরকার?",
      },
      directAnswer: {
        en: "Epoxy flooring is a dense, thermoset polymer screed bonded directly into diamond-ground concrete to stop dusting, oil absorption, and slab cracking. In Kharagpur, Bengal Epoxy installs 5mm–6mm heavy-duty industrial and ESD anti-static floors for machinery, chemical, and railway units, alongside 3mm–5mm decorative residential systems.",
        bn: "এপক্সি ফ্লোরিং হলো ডায়মন্ড-গ্রাইন্ড করা কংক্রিটের ওপর বসা শক্তিশালী থার্মোসেট পলিমার স্কিড, যা মেঝের ধুলো ও তেল-রাসায়নিকের ক্ষতি বন্ধ করে। খড়গপুরে কারখানা ও ল্যাবের জন্য ৫–৬ মিমি ইন্ডাস্ট্রিয়াল ও ইএসডি এবং বাড়ির জন্য ৩–৫ মিমি ডেকোরেটিভ ফ্লোর করা হয়।",
      },
      glossaryTerms: [
        { term: "5–6mm Industrial Screed", bnMeaning: "ভারী ফর্কলিফট ও যন্ত্রের চাপ নেওয়ার পুরু স্তর", enMeaning: "High-compressive mortar built for rolling loads" },
        { term: "ESD Anti-Static", bnMeaning: "ইলেকট্রনিক্স ও ল্যাবের স্ট্যাটিক চার্জ নিরাপদ করে", enMeaning: "Conductive layer dissipating static discharge" },
        { term: "CSP-3 Grinding", bnMeaning: "ভারী কাজের জন্য গভীর যান্ত্রিক গ্রিপ", enMeaning: "Deep mechanical concrete profile for anchor bond" },
      ],
    },
    whyNotTraditional: {
      heading: {
        en: "Why choose 5–6mm epoxy over bare concrete or VDF flooring in Kharagpur?",
        bn: "খড়গপুরের কারখানা ও বাড়িতে সাধারণ কংক্রিট বা VDF-এর বদলে এপক্সি কেন?",
      },
      directAnswer: {
        en: "Plain concrete and VDF slabs in Kharagpur workshops dust continuously under forklift tires, crack during 42°C+ summer expansion, and absorb lubricants and chemicals permanently. A calibrated 5–6mm epoxy screed with safety bay markings eliminates concrete dusting, resists oil and mild acids, and cleans effortlessly.",
        bn: "খড়গপুরের ওয়ার্কশপ বা গুদামে সাধারণ VDF কংক্রিট থেকে ক্রমাগত ধুলো ওঠে, ৪২°C+ গরমে ফাটল ধরে এবং মেশিনের তেল-গ্রিস শুষে কালো হয়ে যায়। ৫–৬ মিমি এপক্সি স্কিড ও সেফটি মার্কিং ধুলো বন্ধ করে ও রাসায়নিক ক্ষয় রোধ করে।",
      },
      localPainPoint: {
        en: "Directory listings for Kharagpur often show distant Pune or Bhiwandi firms; having a local Jhargram–NH-6 crew cuts site delays.",
        bn: "অনলাইন ডিরেক্টরিতে খড়গপুরের জন্য ভিনরাজ্যের কোম্পানির নাম দেখা যায়—অথচ NH-6 দিয়ে মাত্র ৪৫ কিমি দূরে আমাদের নিজস্ব টিম রয়েছে।",
      },
    },
    climateProfile: {
      heading: {
        en: "How does epoxy perform in Kharagpur’s summer heat and heavy industrial conditions?",
        bn: "খড়গপুরের তীব্র গরম ও কারখানার ভারী ব্যবহারে এপক্সি কীভাবে টিকে থাকে?",
      },
      directAnswer: {
        en: "Kharagpur experiences intense 42°C+ summer temperatures inside metal-roofed sheds followed by humid monsoons, causing rapid thermal expansion in concrete bays. Bengal Epoxy times pours to cooler temperature windows, stitches expansion joints with flexible mortar, and uses chemical-resistant PU shields built for machinery and chemical units.",
        bn: "খড়গপুরের টিন বা ধাতব শেডের নিচে গ্রীষ্মে ৪২°C+ তাপমাত্রায় কংক্রিট প্রসারিত হয়। Bengal Epoxy সঠিক তাপমাত্রার সময়ে ঢালাই করে, এক্সপ্যানশন জয়েন্ট ফ্লেক্সিবল মর্টারে সিল করে এবং কারখানার তেল-কেমিক্যাল প্রতিরোধী ইউভি পিইউ টপকোট প্রয়োগ করে।",
      },
      stressCards: [
        {
          metric: "42°C+ Sheds",
          title: { en: "Thermal Slab Expansion", bn: "তীব্র গরমে কংক্রিটের প্রসারণ" },
          problem: {
            en: "Mixing and pouring epoxy on hot midday slabs causes flash-curing, roller marks, and micro-pinholes.",
            bn: "দুপুরের তপ্ত মেঝেতে রেজিন ঢাললে দ্রুত জমে গিয়ে পিনহোল বা দাগ তৈরি হয়।",
          },
          solution: {
            en: "Temperature-window pouring + V-grooved joint treatment + spike-rolled air-release screed.",
            bn: "অপেক্ষাকৃত ঠান্ডা সময়ে ঢালাই, জয়েন্ট ট্রিটমেন্ট ও স্পাইক-রোলিংয়ে বাবল রিমুভাল।",
          },
        },
        {
          metric: "Nimpura NH-6",
          title: { en: "Oil, Chemical & Forklift Wear", bn: "তেল, কেমিক্যাল ও ফর্কলিফট চাপ" },
          problem: {
            en: "Machinery, chemical, cement, and railway ancillary bays destroy thin 0.7mm floor coatings within weeks.",
            bn: "কেমিক্যাল, মেশিনারি বা অটোমোবাইল ওয়ার্কশপে ০.৭ মিমি পাতলা রং কয়েক সপ্তাহেই উঠে যায়।",
          },
          solution: {
            en: "5mm–6mm high-compressive industrial screed with chemical-resistant seal and yellow safety striping.",
            bn: "৫–৬ মিমি ভারী ইন্ডাস্ট্রিয়াল স্কিড ও হলুদ সেফটি জোন মার্কিং।",
          },
        },
        {
          metric: "Labs & Tech",
          title: { en: "Static Charge & Dust Control", bn: "স্ট্যাটিক চার্জ ও ধুলো নিয়ন্ত্রণ" },
          problem: {
            en: "Testing labs, electronics rooms, and institutional corridors around IIT Kharagpur require zero dust and static safety.",
            bn: "গবেষণাগার, ইলেকট্রনিক্স ও ল্যাব রুমে ধুলোমুক্ত ও স্ট্যাটিক-নিরাপদ মেঝে জরুরি।",
          },
          solution: {
            en: "Dedicated ESD anti-static epoxy with copper-grid grounding or seamless 3mm dust-free monocolor.",
            bn: "কপার-গ্রিড গ্রাউন্ডিং সহ ইএসডি অ্যান্টি-স্ট্যাটিক ও ধুলোহীন ৩ মিমি মনোকলার ফ্লোর।",
          },
        },
      ],
    },
    executionProtocol: {
      heading: {
        en: "How we execute a factory or home floor in Kharagpur",
        bn: "খড়গপুরে কারখানা ও বাড়ির মেঝে ইনস্টলেশনের ৭ ধাপ",
      },
      directAnswer: {
        en: "Industrial bays in Kharagpur are scheduled around weekend or planned plant shutdown windows so production stays minimally disrupted, with light foot traffic at 24 hours and heavy pallet/forklift traffic after 72 hours.",
        bn: "খড়গপুরের কারখানা বা ওয়ার্কশপে উৎপাদন ব্যাহত না করে সাপ্তাহিক ছুটি বা প্ল্যান্ট শাটডাউনের সাথে মিলিয়ে কাজ করা হয়—২৪ ঘণ্টায় হাঁটাচলা এবং ৭২ ঘণ্টায় ভারী লোড নেওয়া যায়।",
      },
      siteLogisticsNote: {
        en: "Fast 45 km NH-6 dispatch from Jhargram HQ; phased bay-by-bay scheduling for active factories & workshops.",
        bn: "NH-6 দিয়ে ঝাড়গ্রাম থেকে দ্রুত যাতায়াত; চালু কারখানার জন্য অংশ ভাগ করে কাজের সুবিধা।",
      },
      durationSummary: {
        en: "3–5 days per zone · Walkable 24 hrs · Heavy forklift load 72 hrs",
        bn: "৩–৫ দিনে সম্পন্ন · ২৪ ঘণ্টায় হাঁটা · ৭২ ঘণ্টায় ভারী লোড উপযোগী",
      },
      steps: buildProtocolSteps({
        "01": {
          en: "Check slab moisture (<4% RH) plus oil-penetration depth on existing workshop concrete.",
          bn: "মেঝের আর্দ্রতা (<৪% RH) ও ওয়ার্কশপের মেঝেতে তেল কতটা গভীরে ঢুকেছে তা যাচাই।",
        },
        "02": {
          en: "Heavy planetary diamond grinding removes oil-soaked laitance to expose clean CSP-3 concrete aggregate.",
          bn: "ভারী ডায়মন্ড গ্রাইন্ডারে তেল-কালি ও দুর্বল ওপরের স্তর কেটে CSP-3 অ্যাঙ্কর প্রোফাইল তৈরি।",
        },
        "03": {
          en: "Expansion bays and forklift wheel ruts are rebuilt using high-strength epoxy mortar.",
          bn: "ফর্কলিফটের চাকায় তৈরি গর্ত ও জয়েন্ট হাই-স্ট্রেন্থ এপক্সি মর্টারে পুনর্নির্মাণ।",
        },
        "04": {
          en: "Oil-tolerant / anti-damp epoxy primer anchors deeply into the prepared concrete pores.",
          bn: "মজবুত বন্ডিংয়ের জন্য ডিপ-পেনিট্রেটিং অ্যান্টি-ড্যাম্প প্রাইমার।",
        },
        "05": {
          en: "High-build self-levelling epoxy screed levels loading zones and workshop aisles.",
          bn: "লোডিং জোন ও প্যাসেজ সমান করতে ভারী-লোড সেল্ফ-লেভেলিং স্কিড।",
        },
        "06": {
          en: "Calibrated 5mm–6mm industrial pour, ESD conductive grid, or 3–5mm residential finish.",
          bn: "৫–৬ মিমি ইন্ডাস্ট্রিয়াল, ইএসডি গ্রিড অথবা বাড়ির জন্য ৩–৫ মিমি ফিনিশ ঢালাই।",
        },
        "07": {
          en: "Chemical-resistant PU topcoat, safety aisle striping, and stamped 1–5 year guarantee.",
          bn: "কেমিক্যাল-রোধী পিইউ কোট, সেফটি লাইন মার্কিং ও লিখিত ওয়ারেন্টি হস্তান্তর।",
        },
      }),
    },
    whyBengalEpoxy: {
      heading: {
        en: "Why Kharagpur plants and homeowners choose Bengal Epoxy",
        bn: "খড়গপুরের কারখানা ও বাড়ির মালিকরা কেন Bengal Epoxy বেছে নেন",
      },
      directAnswer: {
        en: "Located just ~45 km away on NH-6 in Jhargram, Bengal Epoxy reaches Kharagpur faster than distant metro or out-of-state contractors—bringing industrial HEPA grinders, pinless moisture meters, certified Sika, Pidilite, Ardex Endura, MYK Arment & Atul India systems, and real 5–6mm specs with written guarantees.",
        bn: "NH-6 ধরে ঝাড়গ্রাম থেকে মাত্র ৪৫ কিমি দূরে হওয়ায় ভিনরাজ্যের ঠিকাদারের চেয়ে অনেক দ্রুত খড়গপুরে পৌঁছায় Bengal Epoxy। নিজস্ব হেভি মেশিনারি, নামীদামী ইন্ডাস্ট্রিয়াল ব্র্যান্ডের কেমিক্যাল এবং লিখিত গ্যারান্টি সহ কাজ হয়।",
      },
      pillars: [
        {
          title: { en: "45 km NH-6 Rapid Response", bn: "NH-6 দিয়ে দ্রুত লোকাল সাপোর্ট" },
          body: {
            en: "Quick site visits to Nimpura Industrial Park, railway workshops, IIT Kharagpur belt, and residential colonies.",
            bn: "নিমপুরা ইন্ডাস্ট্রিয়াল পার্ক, রেলওয়ে অঞ্চল ও আবাসিক এলাকায় দ্রুত সাইট ভিজিট।",
          },
        },
        {
          title: { en: "True 5–6mm Industrial Spec", bn: "প্রকৃত ৫–৬ মিমি ইন্ডাস্ট্রিয়াল মান" },
          body: {
            en: "Engineered for machinery, chemical, automobile, and cement units—not thin warehouse paint.",
            bn: "পাতলা রঙের বদলে ভারী যন্ত্র, কেমিক্যাল ও ফর্কলিফট চলাচলের উপযোগী পুরু স্কিড।",
          },
        },
        {
          title: { en: "Industrial & Residential Under One Roof", bn: "কারখানা ও বাড়ি—দুইয়েরই সমাধান" },
          body: {
            en: "From ₹95–₹155/sq ft factory bays to ₹75–₹240/sq ft monocolor & metallic homes with written warranty.",
            bn: "₹৯৫–₹১৫৫/sq ft কারখানার মেঝে থেকে শুরু করে বাড়ির ডেকোরেটিভ এপক্সি সবই এক জায়গায়।",
          },
        },
      ],
    },
    spaceTiles: [
      {
        id: "factory",
        label: { en: "Factories & Nimpura Bays", bn: "কারখানা ও নিমপুরা ইন্ডাস্ট্রি" },
        localUseCase: { en: "Machinery, chemical, auto & cement units along NH-6", bn: "NH-6 ও নিমপুরা ইন্ডাস্ট্রিয়াল পার্কের কারখানা ও গুদাম" },
        recommendedSystem: "5mm–6mm Heavy Industrial / ESD",
        thickness: "5.0 – 6.0 mm",
        priceRange: "₹95 – ₹155 / sq ft",
      },
      {
        id: "home",
        label: { en: "Homes & Quarters", bn: "বাড়ি ও আবাসন" },
        localUseCase: { en: "Hijli, Prembazar & town flats and independent houses", bn: "হিজলি, প্রেমবাজার ও শহরের বাড়ি-ফ্ল্যাট" },
        recommendedSystem: "3mm Monocolor / 5mm Metallic",
        thickness: "3.0 – 5.0 mm",
        priceRange: "₹75 – ₹240 / sq ft",
      },
      {
        id: "showroom",
        label: { en: "Labs & Showrooms", bn: "ল্যাব ও শোরুম" },
        localUseCase: { en: "Electronics labs, workshops & highway commercial showrooms", bn: "ল্যাব, ওয়ার্কশপ ও হাইওয়ে-সংলগ্ন শোরুম" },
        recommendedSystem: "ESD Anti-Static / Granular 3mm",
        thickness: "3.0 – 5.0 mm",
        priceRange: "₹95 – ₹200 / sq ft",
      },
      {
        id: "hospitality",
        label: { en: "Hostels & Clinics", bn: "হোস্টেল ও ক্লিনিক" },
        localUseCase: { en: "Institutional dining halls, clinics & guest houses", bn: "শিক্ষাপ্রতিষ্ঠানের ডাইনিং, ক্লিনিক ও গেস্ট হাউস" },
        recommendedSystem: "3mm Seamless Monocolor / Sandtone",
        thickness: "3.0 mm",
        priceRange: "₹75 – ₹170 / sq ft",
      },
    ],
    localZones: ["Nimpura Industrial Park (NH-6)", "Kharagpur Railway Belt", "Hijli & IIT Kharagpur Area", "Prembazar & Malancha", "Kalaikunda Corridor"],
    aeoQuestions: [
      {
        q: { en: "How much does industrial and home epoxy flooring cost in Kharagpur?", bn: "খড়গপুরে ইন্ডাস্ট্রিয়াল ও বাড়ির এপক্সি ফ্লোরিংয়ের খরচ কত?" },
        directAnswer: {
          en: "In Kharagpur, Bengal Epoxy industrial 5mm–6mm heavy-duty systems cost ₹95 to ₹155 per sq ft depending on oil-cleaning prep and load thickness. Residential 3mm seamless monocolor starts at ₹75 to ₹120 per sq ft, 3mm Sandtone is ₹105 to ₹170, and 5mm metallic flow is ₹145 to ₹240.",
          bn: "খড়গপুরে ৫–৬ মিমি ইন্ডাস্ট্রিয়াল এপক্সি ₹৯৫–₹১৫৫/sq ft এবং বাড়ির জন্য ৩ মিমি মনোকলার ₹৭৫–₹১২০, স্যান্ডটোন ₹১০৫–₹১৭০ ও ৫ মিমি মেটালিক ₹১৪৫–₹২৪০ প্রতি বর্গফুট।",
        },
        detail: {
          en: "We inspect slab oil saturation and joint condition free of charge before giving a fixed sq ft quote.",
          bn: "কাজের আগে ফ্রি ভিজিটে মেঝের তেল ও ফাটল দেখে চূড়ান্ত খরচ নির্ধারণ করা হয়।",
        },
      },
      {
        q: { en: "Can epoxy withstand chemical spills and forklifts in Nimpura Industrial Park?", bn: "নিমপুরা ইন্ডাস্ট্রিয়াল পার্কের কেমিক্যাল ও ফর্কলিফটের চাপ কি এপক্সি নিতে পারবে?" },
        directAnswer: {
          en: "Yes. Our 5mm to 6mm industrial epoxy screed is formulated specifically for machinery, chemical, automotive, and warehouse aisles around Nimpura and NH-6. It handles rolling pallet-jack and forklift loads, prevents concrete dusting, and resists oil, grease, and mild industrial chemical splashes.",
          bn: "হ্যাঁ। আমাদের ৫–৬ মিমি ইন্ডাস্ট্রিয়াল স্কিড বিশেষভাবে কারখানা, কেমিক্যাল ও গুদামের ফর্কলিফট লোড নেওয়ার জন্য তৈরি—এটি তেল-গ্রিস ও মৃদু রাসায়নিকের ক্ষতি আটকায় ও ধুলো ওঠা বন্ধ করে।",
        },
        detail: {
          en: "High-visibility yellow safety aisle marking can be integrated directly under the clear wear coat.",
          bn: "প্রয়োজনে টপকোটের নিচে স্থায়ী হলুদ সেফটি লেন মার্কিং করে দেওয়া হয়।",
        },
      },
      {
        q: { en: "Do you offer ESD anti-static epoxy flooring in Kharagpur?", bn: "খড়গপুরে কি ইএসডি (ESD) অ্যান্টি-স্ট্যাটিক এপক্সি ফ্লোরিং করা হয়?" },
        directAnswer: {
          en: "Yes. Bengal Epoxy installs ESD conductive and static-dissipative epoxy systems for Kharagpur testing labs, electronics assembly areas, server rooms, and clean diagnostic bays, helping safely ground static charge while maintaining a seamless, easy-to-sanitize surface.",
          bn: "হ্যাঁ। খড়গপুরের ল্যাব, ইলেকট্রনিক্স অ্যাসেম্বলি ও সার্ভার রুমের জন্য Bengal Epoxy ইএসডি অ্যান্টি-স্ট্যাটিক এপক্সি সিস্টেম ইনস্টল করে, যা স্ট্যাটিক চার্জ নিরাপদে গ্রাউন্ড করে।",
        },
        detail: {
          en: "Copper grounding strips are laid beneath the conductive primer before the self-levelling ESD top layer.",
          bn: "কনডাক্টিভ প্রাইমারের নিচে কপার স্ট্রিপ বসিয়ে তারপর ইএসডি লেয়ার ঢালা হয়।",
        },
      },
      {
        q: { en: "Can old oil-stained workshop floors in Kharagpur be coated with epoxy?", bn: "পুরনো তেল-মাখা ওয়ার্কশপের মেঝেতে কি এপক্সি করা সম্ভব?" },
        directAnswer: {
          en: "Yes, with proper mechanical preparation. Instead of painting over grease, Bengal Epoxy uses industrial degreasing followed by heavy planetary diamond grinding to strip oil-penetrated concrete laitance down to solid aggregate before applying an oil-tolerant primer.",
          bn: "হ্যাঁ, সঠিক গ্রাইন্ডিংয়ের মাধ্যমে। তেলের ওপর রং না চাপিয়ে আগে ইন্ডাস্ট্রিয়াল ডিগ্রিজিং ও ভারী ডায়মন্ড গ্রাইন্ডিংয়ে তেল-মাখা স্তর কেটে তারপর অয়েল-টলারেন্ট প্রাইমার দেওয়া হয়।",
        },
        detail: {
          en: "Severe deep oil pockets are patched cleanly during the free site assessment.",
          bn: "অতিরিক্ত তেল ঢোকা অংশ সাইট ভিজিটেই চিহ্নিত করে মেরামতের পরিকল্পনা করা হয়।",
        },
      },
      {
        q: { en: "How do you avoid curing defects during Kharagpur’s 42°C summer heat?", bn: "খড়গপুরের ৪২°C গরমে এপক্সি জমাট বাঁধার সমস্যা কীভাবে এড়ানো হয়?" },
        directAnswer: {
          en: "High shed temperatures accelerate epoxy reaction times and can trap air bubbles. In Kharagpur summers, our team checks slab surface temperatures, mixes smaller batches, and schedules priming and topcoat pours during cooler early-morning or evening windows with thorough spike-rolling.",
          bn: "অতিরিক্ত গরমে রেজিন দ্রুত জমে বাবল তৈরি হতে পারে। তাই গ্রীষ্মকালে মেঝের তাপমাত্রা মেপে তুলনামূলক ঠান্ডা সকাল বা সন্ধ্যায় ছোট ব্যাচে ঢালাই ও স্পাইক-রোলিং করা হয়।",
        },
        detail: {
          en: "This ensures smooth self-levelling flow even inside tin-roofed industrial sheds.",
          bn: "এর ফলে টিন বা ধাতব ছাদের শেডের ভেতরেও মেঝে আয়নার মতো সমান থাকে।",
        },
      },
      {
        q: { en: "How long does a factory bay need to shut down for epoxy installation?", bn: "কারখানায় এপক্সি করার জন্য কতদিন কাজ বন্ধ রাখতে হয়?" },
        directAnswer: {
          en: "Most Kharagpur factory bays can be upgraded in 3 to 5 days per section by working bay-by-bay or across planned weekend shutdowns. Foot traffic resumes 24 hours after the final coat, and heavy forklift loads return at 72 hours.",
          bn: "বিভাগ বা বে অনুযায়ী কাজ করলে ৩ থেকে ৫ দিনেই শেষ হয়—তাই পুরো কারখানা বন্ধ রাখার দরকার পড়ে না। শেষ কোটের ২৪ ঘণ্টায় হাঁটা ও ৭২ ঘণ্টায় ভারী ফর্কলিফট চালানো যায়।",
        },
        detail: {
          en: "Phased isolation keeps your main production line moving.",
          bn: "পার্ট বাই পার্ট কাজ করায় উৎপাদন চালু রাখা সম্ভব হয়।",
        },
      },
    ],
    reviews: [],
  },

  medinipur: {
    slug: "medinipur",
    name: "Medinipur",
    alternateNames: ["Midnapore", "Paschim Medinipur", "Salboni", "Goaltor"],
    bengaliName: "মেদিনীপুর",
    coordinates: { lat: 22.4257, lng: 87.3199, mapX: 45, mapY: 66 },
    driveFromHq: { en: "~40 km from Jhargram HQ", bn: "ঝাড়গ্রাম থেকে মাত্র ~৪০ কিমি দূরে" },
    ogImage: "/og/monocolor-epoxy-floor-medinipur.webp",
    ogImageAlt: "Seamless high-gloss designer epoxy floor for Medinipur (Midnapore) homes and clinics by Bengal Epoxy",
    seo: {
      en: {
        title: "Epoxy Flooring in Medinipur (Midnapore) | Bengal Epoxy",
        description:
          "Seamless 3mm–6mm epoxy flooring in Medinipur (Midnapore), Salboni & Goaltor for homes, clinics, schools & industrial units. Free slab moisture check.",
      },
      bn: {
        title: "মেদিনীপুরে (Midnapore) এপক্সি ফ্লোরিং | Bengal Epoxy",
        description:
          "মেদিনীপুর শহর, শালবনি ও গোয়ালতোড়ের বাড়ি, স্কুল, ক্লিনিক ও শিল্প ইউনিটের জন্য ড্যাম্প-প্রুফ ৩–৬ মিমি এপক্সি মেঝে।",
      },
    },
    heritageTag: {
      en: "Medinipur · Patachitra & Kansabati Craft",
      bn: "মেদিনীপুর · পটচিত্র ও কংসাবতী ঐতিহ্য",
      motifCaption: {
        en: "Inspired by Medinipur’s Patachitra scroll borders & Kansabati river waves",
        bn: "মেদিনীপুরের পটচিত্রের পাড় ও কংসাবতী নদীর ঢেউয়ের অনুপ্রেরণায়",
      },
    },
    hero: {
      h1: {
        en: "Epoxy Flooring in Medinipur (Midnapore)",
        bn: "মেদিনীপুরে (Midnapore) এপক্সি ফ্লোরিং",
      },
      subLine: {
        en: "মেদিনীপুর ও শালবনীর বাড়ি, ক্লিনিক এবং শিল্পের জন্য জোড়হীন epoxy মেঝে",
        bn: "মেদিনীপুর ও শালবনীর বাড়ি, ক্লিনিক এবং শিল্পের জন্য জোড়হীন epoxy মেঝে",
      },
      promise: {
        en: "Built for Paschim Medinipur’s monsoon sub-slab moisture, busy clinics & schools, and Salboni–Goaltor industrial units.",
        bn: "পশ্চিম মেদিনীপুরের বর্ষার ড্যাম্প প্রতিরোধী এবং মেদিনীপুর শহরের বাড়ি, স্কুল, ক্লিনিক ও শালবনি-গোয়ালতোড় শিল্পাঞ্চলের উপযোগী এপক্সি মেঝে।",
      },
      climateBadge: { en: "Kansabati-Belt Damp Defense", bn: "বর্ষা ও ড্যাম্প প্রতিরোধী" },
      thicknessBadge: "3mm · 5mm · 6mm",
      whatsappPrefill: {
        en: "Hello Bengal Epoxy, I am writing from Medinipur (Midnapore). I want a quote for ___ sq ft epoxy flooring.",
        bn: "নমস্কার, আমি মেদিনীপুর থেকে লিখছি। আমার ___ sq ft জায়গায় epoxy floor নিয়ে জানতে চাই।",
      },
    },
    whatIsEpoxy: {
      heading: {
        en: "What is epoxy flooring and which options fit Medinipur (Midnapore)?",
        bn: "এপক্সি ফ্লোরিং কী এবং মেদিনীপুরের জন্য কোন ধরনগুলো উপযোগী?",
      },
      directAnswer: {
        en: "Epoxy flooring is a continuous 3mm to 6mm polymer resin floor that cures into an antibacterial, dust-free surface with zero tile joints. In Medinipur (Midnapore), Bengal Epoxy installs 3mm monocolor and Sandtone floors for homes, schools, and clinics, 5mm metallic for showrooms, and 5–6mm industrial coats for Salboni and Goaltor units.",
        bn: "এপক্সি ফ্লোরিং হলো ৩ থেকে ৬ মিমি পুরু জোড়হীন ও ব্যাকটেরিয়া-প্রতিরোধী পলিমার মেঝে। মেদিনীপুর (Midnapore) শহরের বাড়ি, স্কুল ও ক্লিনিকের জন্য ৩ মিমি মনোকলার ও স্যান্ডটোন, শোরুমের জন্য ৫ মিমি মেটালিক এবং শালবনি-গোয়ালতোড় শিল্পাঞ্চলের জন্য ৫–৬ মিমি ইন্ডাস্ট্রিয়াল সিস্টেম সেরা।",
      },
      glossaryTerms: [
        { term: "Hygienic Joint-Free", bnMeaning: "জীবাণু ও ধুলো জমার কোনো ফাঁক নেই", enMeaning: "Zero grout lines for clinics, labs & schools" },
        { term: "Capillary Vapor Block", bnMeaning: "নিচ থেকে ওঠা জলীয় বাষ্প আটকায়", enMeaning: "Deep primer stopping monsoon floor damp" },
        { term: "Salboni/Goaltor Grade", bnMeaning: "ভারী শিল্পের জন্য ৫–৬ মিমি শক্তি", enMeaning: "Heavy-duty 5–6mm industrial resin build" },
      ],
    },
    whyNotTraditional: {
      heading: {
        en: "Why choose epoxy over mosaic or ceramic tiles in Medinipur?",
        bn: "মেদিনীপুরে মোজাইক বা সিরামিক টাইলসের চেয়ে এপক্সি কেন ভালো?",
      },
      directAnswer: {
        en: "Traditional mosaic and tiled floors in Medinipur clinics, schools, and ground-floor homes develop cracked joints that trap dust and monsoon seepage. Bengal Epoxy bonds seamlessly over existing sound tiles or concrete—eliminating bacteria-harboring grout, reducing slip risk, and delivering easy wet-mop hygiene at ₹75–₹360 per sq ft.",
        bn: "মেদিনীপুরের স্কুল, ক্লিনিক ও বাড়ির মোজাইক বা টাইলসের জোড়ে ধুলো ও বর্ষার ড্যাম্প জমে ফাঙ্গাস ধরে। Bengal Epoxy-র জোড়হীন মেঝে পুরনো টাইলস না ভেঙেই ওপর থেকে সিল করে দেয়—ফলে ঘর জীবাণুমুক্ত ও পরিষ্কার রাখা সহজ হয়।",
      },
      localPainPoint: {
        en: "District-headquarters clinics, coaching centers, and Salboni/Goaltor sheds need hygiene + fast installation without long shutdowns.",
        bn: "মেদিনীপুরের ক্লিনিক, শিক্ষাপ্রতিষ্ঠান ও শালবনি-গোয়ালতোড়ের ইউনিটগুলোতে দীর্ঘদিন কাজ বন্ধ না রেখে টেকসই মেঝে প্রয়োজন।",
      },
    },
    climateProfile: {
      heading: {
        en: "How does epoxy address Medinipur’s monsoon moisture and voltage/power logistics?",
        bn: "মেদিনীপুরের বর্ষার ড্যাম্প ও বিদ্যুৎ পরিস্থিতির মধ্যে কীভাবে কাজ করা হয়?",
      },
      directAnswer: {
        en: "Medinipur experiences heavy June–September rainfall and rising sub-slab humidity near the Kansabati basin, alongside occasional summer power cuts. Bengal Epoxy tests every floor below 4% RH with pinless meters, applies a moisture-blocking primer, and brings backup/daylight workflow planning so resin mixing and curing never stall mid-pour.",
        bn: "জুন–সেপ্টেম্বর মাসে কংসাবতী অববাহিকায় ভারী বৃষ্টি ও মাটির আর্দ্রতা মেঝেকে নষ্ট করে। Bengal Epoxy <৪% RH মিটার পরীক্ষা ও অ্যান্টি-ড্যাম্প প্রাইমার ব্যবহার করে এবং প্রয়োজনে ব্যাকআপ পাওয়ার/দিনের আলোর সময় অনুযায়ী গ্রাইন্ডিং ও ঢালাই সম্পন্ন করে।",
      },
      stressCards: [
        {
          metric: "Monsoon Belt",
          title: { en: "Sub-Slab Seepage & Dampness", bn: "বর্ষায় মেঝের নিচে জমে থাকা আর্দ্রতা" },
          problem: {
            en: "Ground-floor homes and clinics hold summer-to-monsoon moisture inside cement slabs.",
            bn: "একতলা বাড়ি ও ক্লিনিকের কংক্রিটে বর্ষার আর্দ্রতা জমে মেঝে স্যাঁতসেঁতে হয়ে থাকে।",
          },
          solution: {
            en: "Pinless <4% RH diagnostics + deep-penetrating 100% solids anti-damp epoxy primer.",
            bn: "ডিজিটাল আর্দ্রতা মাপার পর ডিপ-পেনিট্রেটিং অ্যান্টি-ড্যাম্প প্রাইমার প্রয়োগ।",
          },
        },
        {
          metric: "Clinics & Schools",
          title: { en: "Hygiene & Slip Safety", bn: "হাসপাতাল, ক্লিনিক ও স্কুলের পরিচ্ছন্নতা" },
          problem: {
            en: "Tile grout traps mud and disinfectants discolor cement in medical and school corridors.",
            bn: "টাইলসের ফাঁকে ময়লা ও ডিসইনফেক্ট্যান্টের দাগে ক্লিনিক বা স্কুলের মেঝে নষ্ট হয়।",
          },
          solution: {
            en: "Seamless 3mm monocolor or Sandtone anti-slip surface sealed with chemical-washable PU.",
            bn: "রাসায়নিক-সহনশীল পিইউ কোট সহ জীবাণুমুক্ত ও অ্যান্টি-স্লিপ ৩ মিমি মেঝে।",
          },
        },
        {
          metric: "Salboni & Goaltor",
          title: { en: "Industrial & Power-Cut Planning", bn: "শালবনি-গোয়ালতোড় শিল্প ও লোডশেডিং" },
          problem: {
            en: "Unexpected power cuts during mechanical grinding or resin mixing ruin surface uniformity.",
            bn: "গ্রাইন্ডিং বা ঢালাইয়ের মাঝে বিদ্যুৎ চলে গেলে মেঝের মসৃণতা নষ্ট হতে পারে।",
          },
          solution: {
            en: "Phase-locked generator-ready grinding schedules + daylight resin application windows.",
            bn: "দিনের আলো ও জেনারেটর ব্যাকআপের সাথে সমন্বয় করে নির্বিঘ্ন কাজ।",
          },
        },
      ],
    },
    executionProtocol: {
      heading: {
        en: "How we execute a seamless floor in Medinipur (Midnapore)",
        bn: "মেদিনীপুরে নিখুঁত এপক্সি মেঝে তৈরির ৭ ধাপ",
      },
      directAnswer: {
        en: "Our nearby Jhargram crew reaches Medinipur town, Salboni, and Goaltor within an hour for free moisture audits and executes complete 3mm–6mm installations in 3 to 5 days—ensuring continuous grinding and uniform spike-rolled curing.",
        bn: "ঝাড়গ্রাম থেকে ১ ঘণ্টার মধ্যেই আমাদের টিম মেদিনীপুর, শালবনি ও গোয়ালতোড়ে পৌঁছে যায় এবং ৩ থেকে ৫ দিনের মধ্যে সম্পূর্ণ ৩–৬ মিমি কাজ শেষ করে।",
      },
      siteLogisticsNote: {
        en: "Covers Medinipur Municipal town, Vidyasagar University belt, Salboni, and Goaltor industrial parks (~40 km from HQ).",
        bn: "মেদিনীপুর শহর, বিদ্যাসাগর বিশ্ববিদ্যালয় অঞ্চল, শালবনি ও গোয়ালতোড় জুড়ে দ্রুত পরিষেবা।",
      },
      durationSummary: {
        en: "3–5 days finish · Light walk 24 hrs · Heavy use 72 hrs",
        bn: "৩–৫ দিনে সম্পন্ন · ২৪ ঘণ্টায় হালকা ব্যবহার · ৭২ ঘণ্টায় সম্পূর্ণ সেট",
      },
      steps: buildProtocolSteps({
        "01": {
          en: "Free pinless digital moisture audit (<4% RH) across ground-floor homes, clinics, and factory slabs.",
          bn: "বাড়ি, ক্লিনিক বা কারখানার মেঝেতে বিনামূল্যে <৪% RH ডিজিটাল আর্দ্রতা পরীক্ষা।",
        },
        "02": {
          en: "HEPA dust-free diamond grinding prepares old mosaic, ceramic tiles, or concrete cleanly.",
          bn: "HEPA ভ্যাকুয়াম গ্রাইন্ডিংয়ে ধুলো না উড়িয়ে পুরনো মোজাইক বা কংক্রিট প্রস্তুত করা হয়।",
        },
        "03": {
          en: "Cracks and tile grooves are V-cut and sealed flat with structural epoxy putty.",
          bn: "ফাটল ও টাইলসের ফাঁক V-কাট করে এপক্সি মর্টার দিয়ে সমান করা হয়।",
        },
        "04": {
          en: "Deep-penetrating anti-damp epoxy primer blocks seasonal Kansabati-belt humidity.",
          bn: "বর্ষাকালীন আর্দ্রতা আটকাতে ডিপ-পেনিট্রেটিং অ্যান্টি-ড্যাম্প প্রাইমার কোট।",
        },
        "05": {
          en: "Self-levelling epoxy screed creates a flat hygienic plane with zero standing-water pockets.",
          bn: "জল জমার কোনো গর্ত না রেখে মেঝেকে সমান করতে সেল্ফ-লেভেলিং স্কিড।",
        },
        "06": {
          en: "3mm Monocolor/Sandtone for clinics & homes, 5mm Metallic for showrooms, or 5–6mm for Salboni factories.",
          bn: "ক্লিনিক-বাড়ির জন্য ৩ মিমি, শোরুমের জন্য ৫ মিমি মেটালিক ও শালবনি কারখানার জন্য ৫–৬ মিমি ঢালাই।",
        },
        "07": {
          en: "UV Polyurethane topcoat resists hospital disinfectants and daily wear, delivered with written warranty.",
          bn: "ক্লিনিকের জীবাণুনাশক ও রোদ প্রতিরোধী ইউভি পিইউ শিল্ড ও লিখিত গ্যারান্টি।",
        },
      }),
    },
    whyBengalEpoxy: {
      heading: {
        en: "Why Medinipur & Salboni buyers choose Bengal Epoxy",
        bn: "মেদিনীপুর ও শালবনীর গ্রাহকরা কেন Bengal Epoxy বেছে নেন",
      },
      directAnswer: {
        en: "Being headquartered in neighbouring Jhargram (~40 km away), Bengal Epoxy serves Medinipur (Midnapore), Salboni, and Goaltor directly with our own trained crew, moisture-testing equipment, genuine industrial resins, transparent ₹75–₹360/sq ft quotes, and 1–5 year written warranties.",
        bn: "পাশের জেলা ঝাড়গ্রামেই (মাত্র ~৪০ কিমি) আমাদের ঘাঁটি হওয়ায় মেদিনীপুর, শালবনি ও গোয়ালতোড়ে নিজস্ব টিম, ময়েশ্চার মিটার ও আসল রেজিন নিয়ে সরাসরি কাজ করি—সাথে ₹৭৫–₹৩৬০/sq ft স্বচ্ছ রেট ও ১–৫ বছরের লিখিত ওয়ারেন্টি।",
      },
      pillars: [
        {
          title: { en: "Neighbouring-District Speed", bn: "পাশের জেলা থেকে দ্রুত পরিষেবা" },
          body: {
            en: "Quick inspection and zero distant-city travel surcharges across Medinipur, Salboni, and Goaltor.",
            bn: "মেদিনীপুর, শালবনি ও গোয়ালতোড়ে বাড়তি দূরত্বের খরচ ছাড়াই দ্রুত সাইট ভিজিট।",
          },
        },
        {
          title: { en: "Medical, School & Industrial Ready", bn: "ক্লিনিক, স্কুল ও কারখানা উপযোগী" },
          body: {
            en: "Seamless hygienic 3mm finishes for clinics/schools alongside 5–6mm load-bearing industrial screeds.",
            bn: "ক্লিনিক-স্কুলের জীবাণুমুক্ত ৩ মিমি মেঝে এবং কারখানার ভারী ৫–৬ মিমি স্কিড।",
          },
        },
        {
          title: { en: "Written Warranty & Real Specs", bn: "লিখিত ওয়ারেন্টি ও আসল পুরুত্ব" },
          body: {
            en: "Every quote specifies real millimeter thickness and Pidilite/Sika/Ardex/MYK/Atul chemistry with a written guarantee.",
            bn: "প্রতিটি কোটেশনে প্রকৃত মিলিমিটার পুরুত্ব এবং ১–৫ বছরের লিখিত ওয়ারেন্টি থাকে।",
          },
        },
      ],
    },
    spaceTiles: [
      {
        id: "home",
        label: { en: "Homes & Flats", bn: "বাড়ি ও ফ্ল্যাট" },
        localUseCase: { en: "Medinipur town houses, Keranitola & Vidyasagar belt", bn: "মেদিনীপুর শহর, কেরানীতলা ও আবাসিক এলাকা" },
        recommendedSystem: "3mm Monocolor / Sandtone",
        thickness: "3.0 mm",
        priceRange: "₹75 – ₹170 / sq ft",
      },
      {
        id: "hospitality",
        label: { en: "Clinics & Schools", bn: "ক্লিনিক ও স্কুল" },
        localUseCase: { en: "Diagnostic labs, nursing homes, classrooms & coaching halls", bn: "নার্সিংহোম, ল্যাব, স্কুল ও কোচিং হল" },
        recommendedSystem: "3mm Monocolor / Granular",
        thickness: "3.0 mm",
        priceRange: "₹75 – ₹200 / sq ft",
      },
      {
        id: "showroom",
        label: { en: "Showrooms & Offices", bn: "শোরুম ও অফিস" },
        localUseCase: { en: "Station Road & Ring Road retail showrooms and studios", bn: "স্টেশন রোড ও রিং রোডের শোরুম ও অফিস" },
        recommendedSystem: "5mm Metallic / 3D Optical",
        thickness: "5.0 mm",
        priceRange: "₹145 – ₹360 / sq ft",
      },
      {
        id: "factory",
        label: { en: "Salboni & Goaltor Units", bn: "শালবনি ও গোয়ালতোড় শিল্প" },
        localUseCase: { en: "Industrial parks, warehouses, packaging & cold storage bays", bn: "শিল্প পার্ক, গুদাম ও প্যাকেজিং ইউনিট" },
        recommendedSystem: "5mm–6mm Heavy Industrial",
        thickness: "5.0 – 6.0 mm",
        priceRange: "₹95 – ₹155 / sq ft",
      },
    ],
    localZones: ["Medinipur (Midnapore) Town", "Salboni Industrial Belt", "Goaltor Industrial Area", "Keranitola & Station Road", "Keshpur & Debra Corridor"],
    aeoQuestions: [
      {
        q: { en: "How much does epoxy flooring cost in Medinipur (Midnapore)?", bn: "মেদিনীপুরে (Midnapore) এপক্সি ফ্লোরিংয়ের খরচ কত?" },
        directAnswer: {
          en: "Epoxy flooring in Medinipur (Midnapore) costs ₹75 to ₹120 per sq ft for 3mm seamless monocolor, ₹105 to ₹170 for 3mm Sandtone anti-slip, ₹145 to ₹240 for 5mm metallic flow, ₹205 to ₹360 for 3D designs, and ₹95 to ₹155 for 5–6mm industrial floors in Salboni and Goaltor.",
          bn: "মেদিনীপুরে ৩ মিমি মনোকলার ₹৭৫–₹১২০/sq ft, স্যান্ডটোন ₹১০৫–₹১৭০, ৫ মিমি মেটালিক ₹১৪৫–₹২৪০, ৩ডি ₹২০৫–₹৩৬০ এবং শালবনি-গোয়ালতোড়ের ইন্ডাস্ট্রিয়াল ফ্লোর ₹৯৫–₹১৫৫/sq ft।",
        },
        detail: {
          en: "Free on-site measurement and slab moisture testing are included before your written estimate.",
          bn: "বিনামূল্যে সাইট পরিমাপ ও আর্দ্রতা পরীক্ষার পরই চূড়ান্ত লিখিত কোটেশন দেওয়া হয়।",
        },
      },
      {
        q: { en: "Is epoxy good for Medinipur clinics, nursing homes, and schools?", bn: "মেদিনীপুরের ক্লিনিক, নার্সিংহোম ও স্কুলের জন্য কি এপক্সি উপযোগী?" },
        directAnswer: {
          en: "Yes. Because 3mm seamless epoxy has no mortar joints or cracks, bacteria, dust, and spilled medicines cannot hide between tiles. Combined with a chemical-resistant PU shield and optional Sandtone anti-slip grip, it makes daily hospital and school sanitization faster and safer.",
          bn: "হ্যাঁ। ৩ মিমি জোড়হীন এপক্সিতে টাইলসের মতো ফাঁক না থাকায় জীবাণু বা ধুলো জমতে পারে না। রাসায়নিক-প্রতিরোধী পিইউ শিল্ড ও অ্যান্টি-স্লিপ গ্রিপ ক্লিনিক ও স্কুলের মেঝেকে রাখে নিরাপদ ও স্বাস্থ্যকর।",
        },
        detail: {
          en: "Low-VOC formulations allow quick return to service after 72-hour full curing.",
          bn: "কাজ শেষের ৭২ ঘণ্টা পর থেকেই পূর্ণাঙ্গ ব্যবহার শুরু করা যায়।",
        },
      },
      {
        q: { en: "Can Bengal Epoxy coat industrial sheds in Salboni and Goaltor?", bn: "শালবনি ও গোয়ালতোড়ের কারখানায় কি Bengal Epoxy কাজ করে?" },
        directAnswer: {
          en: "Yes. Our crew regularly serves the Salboni and Goaltor industrial belts near Medinipur with 5mm to 6mm heavy-duty industrial epoxy, chemical-resistant coatings, and ESD anti-static systems built for forklifts, storage racks, and heavy machinery.",
          bn: "হ্যাঁ। মেদিনীপুর সংলগ্ন শালবনি ও গোয়ালতোড় শিল্পাঞ্চলের কারখানা ও গুদামে আমাদের টিম ৫–৬ মিমি হেভি-ডিউটি ও ইএসডি এপক্সি ফ্লোরিংয়ের কাজ করে।",
        },
        detail: {
          en: "We coordinate bay-wise work around plant shifts and backup power if needed.",
          bn: "কারখানার শিফটের সাথে সমন্বয় করে ধাপে ধাপে কাজ করা হয়।",
        },
      },
      {
        q: { en: "Can epoxy go over old mosaic floors common in Medinipur houses?", bn: "মেদিনীপুরের পুরনো বাড়ির মোজাইক মেঝের ওপর কি এপক্সি করা যাবে?" },
        directAnswer: {
          en: "Yes. Sound mosaic floors in older Medinipur homes are an ideal base for epoxy once diamond-ground to open surface pores. Bengal Epoxy stitches any hairline mosaic cracks, applies an anti-damp primer, and pours a new seamless 3mm or 5mm floor without breaking the slab.",
          bn: "হ্যাঁ। পুরনো বাড়ির শক্তপোক্ত মোজাইক মেঝেতে ডায়মন্ড গ্রাইন্ডিং করে ফাটল মেরামত ও অ্যান্টি-ড্যাম্প প্রাইমার দিলে তার ওপর নিখুঁত ৩ বা ৫ মিমি এপক্সি মেঝে বসে যায়—মেঝে ভাঙতে হয় না।",
        },
        detail: {
          en: "This saves significant demolition labor and keeps existing door frames intact.",
          bn: "এতে ভাঙাভাঙির খরচ বাঁচে এবং ঘরের দরজাও কাটতে হয় না।",
        },
      },
      {
        q: { en: "How does Bengal Epoxy prevent peeling during Medinipur monsoons?", bn: "মেদিনীপুরের বর্ষায় মেঝে উঠে যাওয়া বা ড্যাম্প কীভাবে আটকানো হয়?" },
        directAnswer: {
          en: "Every Medinipur slab is checked with a non-destructive digital moisture meter (<4% RH limit) before work begins. After HEPA diamond grinding, a 100% solids moisture-barrier epoxy primer penetrates concrete capillaries to block upward dampness.",
          bn: "কাজের আগেই ডিজিটাল মিটারে (<৪% RH) আর্দ্রতা মেপে নেওয়া হয় এবং ডায়মন্ড গ্রাইন্ডিংয়ের পর ১০০% সলিডস ডিপ-পেনিট্রেটিং অ্যান্টি-ড্যাম্প প্রাইমার দেওয়া হয় যাতে ড্যাম্প মেঝে ফোলাতে না পারে।",
        },
        detail: {
          en: "If ground-level dampness exceeds safe limits, we advise drying or waterproofing steps first.",
          bn: "মাত্রাতিরিক্ত আর্দ্রতা ধরা পড়লে আগে তা শুকিয়ে নেওয়ার পরামর্শ দেওয়া হয়।",
        },
      },
    ],
    reviews: [],
  },

  bankura: {
    slug: "bankura",
    name: "Bankura",
    alternateNames: ["Bishnupur", "Bishnupur Industrial Park", "Bankura Town", "Sonamukhi"],
    bengaliName: "বাঁকুড়া",
    coordinates: { lat: 23.2324, lng: 87.0716, mapX: 29, mapY: 29 },
    driveFromHq: { en: "Direct regional dispatch to Bankura & Bishnupur", bn: "বাঁকুড়া ও বিষ্ণুপুরে সরাসরি আঞ্চলিক পরিষেবা" },
    ogImage: "/og/designer-epoxy-floor-bankura.webp",
    ogImageAlt: "High-gloss UV-protected designer epoxy floor for Bankura and Bishnupur by Bengal Epoxy",
    seo: {
      en: {
        title: "Epoxy Flooring in Bankura & Bishnupur | Bengal Epoxy",
        description:
          "UV-resistant, heat-proof 3mm–6mm epoxy flooring in Bankura & Bishnupur for homes, clinics, guesthouses & Bishnupur Industrial Park.",
      },
      bn: {
        title: "বাঁকুড়া ও বিষ্ণুপুরে এপক্সি ফ্লোরিং | Bengal Epoxy",
        description:
          "বাঁকুড়ার চড়া রোদ ও ধুলো মোকাবিলায় ইউভি-সুরক্ষিত, জোড়হীন ৩–৬ মিমি এপক্সি মেঝে—বাড়ি, ক্লিনিক, গেস্ট হাউস ও বিষ্ণুপুর শিল্পাঞ্চলের জন্য।",
      },
    },
    heritageTag: {
      en: "Bankura & Bishnupur Terracotta Craft",
      bn: "বাঁকুড়া ও বিষ্ণুপুরের টেরাকোটা ঐতিহ্য",
      motifCaption: {
        en: "Inspired by Bishnupur chala temple arches & the iconic Bankura Horse silhouette",
        bn: "বিষ্ণুপুরের টেরাকোটা চালার খিলান ও বাঁকুড়ার ঘোড়ার ঐতিহ্যে অনুপ্রাণিত",
      },
    },
    hero: {
      h1: {
        en: "Epoxy Flooring in Bankura & Bishnupur",
        bn: "বাঁকুড়া ও বিষ্ণুপুরে এপক্সি ফ্লোরিং",
      },
      subLine: {
        en: "বাঁকুড়ার ঘরে ঘরে ঝকঝকে, জোড়হীন মেঝে",
        bn: "বাঁকুড়ার ঘরে ঘরে ঝকঝকে, জোড়হীন মেঝে",
      },
      promise: {
        en: "UV-stabilized, crack-stitched 3mm–6mm epoxy floors built for Bankura’s 44°C summer heat, clinics, heritage guesthouses, and Bishnupur Industrial Park.",
        bn: "বাঁকুড়ার ৪৪°C গ্রীষ্মের তাপ ও ধুলো প্রতিরোধী ইউভি-সুরক্ষিত ৩–৬ মিমি এপক্সি মেঝে—বাড়ি, ক্লিনিক, বিষ্ণুপুরের গেস্ট হাউস ও শিল্পাঞ্চলের জন্য।",
      },
      climateBadge: { en: "44°C+ UV & Crack-Stitched", bn: "৪৪°C+ রোদ ও ফাটল-প্রতিরোধী" },
      thicknessBadge: "3mm · 5mm · 6mm",
      whatsappPrefill: {
        en: "Hello Bengal Epoxy, I am writing from Bankura/Bishnupur. I want a quote for ___ sq ft epoxy flooring.",
        bn: "নমস্কার, আমি বাঁকুড়া/বিষ্ণুপুর থেকে লিখছি। আমার ___ sq ft জায়গায় epoxy floor নিয়ে জানতে চাই।",
      },
    },
    whatIsEpoxy: {
      heading: {
        en: "What is epoxy flooring and which finishes suit Bankura & Bishnupur?",
        bn: "এপক্সি ফ্লোরিং কী এবং বাঁকুড়া-বিষ্ণুপুরের জন্য কোন ফিনিশগুলো সেরা?",
      },
      directAnswer: {
        en: "Epoxy flooring is a 3mm to 6mm liquid polymer surface sealed with a UV-resistant Polyurethane topcoat so it resists cracking, yellowing, and dust buildup. In Bankura and Bishnupur, Bengal Epoxy installs 3mm monocolor and Sandtone floors for homes and clinics, 5mm metallic/3D for guesthouses, and 5–6mm screeds for Bishnupur Industrial Park.",
        bn: "এপক্সি ফ্লোরিং হলো ৩ থেকে ৬ মিমি পুরু ইউভি-সুরক্ষিত পলিমার মেঝে, যা ফাটল ও ধুলো জমার হাত থেকে রক্ষা করে। বাঁকুড়া ও বিষ্ণুপুরে বাড়ি ও ক্লিনিকের জন্য ৩ মিমি মনোকলার ও স্যান্ডটোন, গেস্ট হাউসের জন্য ৫ মিমি মেটালিক/৩ডি এবং বিষ্ণুপুর শিল্পাঞ্চলের জন্য ৫–৬ মিমি ইন্ডাস্ট্রিয়াল সিস্টেম উপযোগী।",
      },
      glossaryTerms: [
        { term: "UV-Stable Topcoat", bnMeaning: "চড়া রোদেও হলুদ হয় না", enMeaning: "Aliphatic PU shield resisting 44°C sun glare" },
        { term: "V-Groove Stitching", bnMeaning: "শুকনো আবহাওয়ার ফাটল শক্ত করে বাঁধা", enMeaning: "High-modulus putty bridging shrinkage cracks" },
        { term: "Medical Seamless", bnMeaning: "হাসপাতাল ও ক্লিনিকের জীবাণুমুক্ত মেঝে", enMeaning: "Zero-joint hygienic surface for clinics" },
      ],
    },
    whyNotTraditional: {
      heading: {
        en: "Why choose epoxy over cement or tiles in Bankura & Bishnupur?",
        bn: "বাঁকুড়া ও বিষ্ণুপুরে সিমেন্ট বা টাইলসের বদলে এপক্সি কেন ভালো?",
      },
      directAnswer: {
        en: "In Bankura’s dry heat, plain cement slabs develop shrinkage cracks and dusty surfaces, while red dust embeds deeply into tile grout. Bengal Epoxy V-grooves and stitches structural cracks, bonds a seamless 3mm–6mm resin slab over existing concrete or tiles, and leaves zero joints for dust or germs.",
        bn: "বাঁকুড়ার শুষ্ক তাপে সাধারণ সিমেন্টের মেঝে ফেটে ধুলো ছড়ায় এবং লাল-সাদা ধুলো টাইলসের ফাঁকে আটকে থাকে। Bengal Epoxy প্রতিটি ফাটল সেলাই করে সম্পূর্ণ জোড়হীন মেঝে তৈরি করে, যাতে ধুলো বা জীবাণু কোথাও আশ্রয় না পায়।",
      },
      localPainPoint: {
        en: "Search directories for Bankura often list contractors from Asansol or Jamshedpur—while few local specialists offer calibrated 3–6mm specs with written guarantees.",
        bn: "বাঁকুড়ার জন্য অনলাইনে প্রায়ই দূরের আসানসোল বা জামশেদপুরের এজেন্টদের নম্বর মেলে—নিজস্ব ওয়ারেন্টিসহ আঞ্চলিক বিশেষজ্ঞ টিমের অভাব রয়েছে।",
      },
    },
    climateProfile: {
      heading: {
        en: "How does epoxy handle Bankura’s 44°C summer heat, shrinkage cracks, and dust?",
        bn: "বাঁকুড়ার ৪৪°C গরম, মেঝের ফাটল ও ধুলোর সমস্যা এপক্সি কীভাবে মেটায়?",
      },
      directAnswer: {
        en: "Bankura swings between intense 44°C+ dry summer heat—which causes concrete thermal shrinkage cracks and UV yellowing in cheap resin—and heavy monsoon showers. Bengal Epoxy stitches cracks with high-modulus epoxy mortar, applies an anti-damp primer, and finishes every floor with a non-yellowing UV Polyurethane shield.",
        bn: "বাঁকুড়ায় গ্রীষ্মের ৪৪°C+ শুষ্ক তাপে কংক্রিটে ফাটল ধরে ও সাধারণ রেজিন রোদে হলুদ হয়ে যায়। Bengal Epoxy প্রতিটি ফাটল স্ট্রাকচারাল এপক্সি মর্টারে ভরাট করে এবং ওপরের স্তরে নন-ইয়েলোয়িং ইউভি পিইউ শিল্ড দেয় যা রোদেও রং বদলায় না।",
      },
      stressCards: [
        {
          metric: "44°C+ Summer",
          title: { en: "UV Glare & Shrinkage Cracks", bn: "চড়া রোদ ও কংক্রিট ফাটল" },
          problem: {
            en: "Dry summer heat opens hairline cracks in roof slabs and turns unshielded indoor-sunlit epoxy amber-yellow.",
            bn: "তীব্র গরমে মেঝেতে সূক্ষ্ম ফাটল ধরে এবং সুরক্ষা ছাড়া সাধারণ এপক্সি রোদে হলুদ হয়ে যায়।",
          },
          solution: {
            en: "V-grooved crack stitching + UV-stable Polyurethane (PU) topcoat against sun fade.",
            bn: "V-গ্রুভ ক্র্যাক স্টিচিং এবং সূর্যের তাপ প্রতিরোধী ইউভি পিইউ টপকোট।",
          },
        },
        {
          metric: "Clinics & Hospitals",
          title: { en: "Dust-Free Clinical Hygiene", bn: "ক্লিনিক ও চিকিৎসা কেন্দ্রের জীবাণুমুক্ত মেঝে" },
          problem: {
            en: "Clinics and diagnostic centers near Bankura Sammilani Medical College belt need easy-to-sanitize, jointless floors.",
            bn: "বাঁকুড়া মেডিক্যাল কলেজ-সংলগ্ন ক্লিনিক ও ল্যাবে প্রতিদিন পরিষ্কার করা যায় এমন মেঝে প্রয়োজন।",
          },
          solution: {
            en: "Seamless 3mm monocolor epoxy resisting medical stains, alcohol swabs, and daily mopping.",
            bn: "দাগ ও জীবাণুনাশক সহ্যকারী ৩ মিমি জোড়হীন মনোকলার মেঝে।",
          },
        },
        {
          metric: "Bishnupur Belt",
          title: { en: "Heritage Stays & Industrial Park", bn: "বিষ্ণুপুর গেস্ট হাউস ও শিল্প পার্ক" },
          problem: {
            en: "Heritage guesthouses need warm dust-free aesthetics while Bishnupur Industrial Park units need abrasion defense.",
            bn: "বিষ্ণুপুরের গেস্ট হাউসে সুন্দর-পরিচ্ছন্ন লুক আর শিল্প পার্কে ভারী ঘর্ষণ প্রতিরোধ দরকার।",
          },
          solution: {
            en: "Warm Sandtone/Metallic for Bishnupur hospitality + 5–6mm heavy industrial epoxy for factories.",
            bn: "গেস্ট হাউসে স্যান্ডটোন/মেটালিক এবং কারখানায় ৫–৬ মিমি হেভি ইন্ডাস্ট্রিয়াল এপক্সি।",
          },
        },
      ],
    },
    executionProtocol: {
      heading: {
        en: "How we execute a crack-free, UV-protected floor in Bankura",
        bn: "বাঁকুড়ার জলবায়ুতে ফাটলহীন ও ইউভি-সুরক্ষিত মেঝে তৈরির ৭ ধাপ",
      },
      directAnswer: {
        en: "Every Bankura and Bishnupur installation includes pinless moisture testing, mechanical diamond grinding, crack stitching, self-levelling screed, and a UV Polyurethane wear shield—completed in 3 to 5 days with light walking at 24 hours.",
        bn: "বাঁকুড়া ও বিষ্ণুপুরের প্রতিটি কাজে আর্দ্রতা পরীক্ষা, ডায়মন্ড গ্রাইন্ডিং, ফাটল মেরামত, সেল্ফ-লেভেলিং স্কিড এবং ইউভি পিইউ শিল্ডসহ ৩–৫ দিনে কাজ শেষ হয়।",
      },
      siteLogisticsNote: {
        en: "Serving Bankura town, Bishnupur heritage & industrial zones, and surrounding blocks directly from our Bengal team.",
        bn: "বাঁকুড়া শহর, বিষ্ণুপুর ও শিল্প পার্ক জুড়ে আমাদের নিজস্ব টিমের সরাসরি পরিষেবা।",
      },
      durationSummary: {
        en: "3–5 days finish · Walkable 24 hrs · UV cured 72 hrs",
        bn: "৩–৫ দিনে সম্পন্ন · ২৪ ঘণ্টায় হাঁটা · ৭২ ঘণ্টায় পূর্ণ সেট",
      },
      steps: buildProtocolSteps({
        "01": {
          en: "Digital moisture check (<4% RH) and structural mapping of dry-climate hairline shrinkage cracks.",
          bn: "ডিজিটাল <৪% RH আর্দ্রতা পরীক্ষা ও শুষ্ক আবহাওয়ায় তৈরি ফাটলগুলো চিহ্নিত করা।",
        },
        "02": {
          en: "HEPA vacuum diamond grinding strips dusty laitance and opens clean concrete pores.",
          bn: "HEPA গ্রাইন্ডিংয়ে ধুলোহীনভাবে দুর্বল কংক্রিট স্তর তুলে মজবুত গ্রিপ তৈরি।",
        },
        "03": {
          en: "All shrinkage cracks are V-grooved and pressure-injected with high-modulus epoxy putty.",
          bn: "প্রতিটি ফাটল V-গ্রুভ করে উচ্চ-শক্তির এপক্সি পুটি দিয়ে স্থায়ীভাবে সিল করা হয়।",
        },
        "04": {
          en: "Deep-penetrating primer bonds into dry porous Bankura slabs and seals residual vapor.",
          bn: "শুষ্ক ও ছিদ্রযুক্ত কংক্রিটে ডিপ-পেনিট্রেটিং প্রাইমার গভীরভাবে যুক্ত হয়।",
        },
        "05": {
          en: "Self-levelling epoxy screed restores mirror flatness before the final aesthetic layer.",
          bn: "মূল রঙের স্তরের আগে সেল্ফ-লেভেলিং স্কিড দিয়ে মেঝে পুরোপুরি সমান করা হয়।",
        },
        "06": {
          en: "Cool-window resin pour in 3mm Monocolor/Sandtone, 5mm Metallic, or 5–6mm Industrial grade.",
          bn: "তাপমাত্রা বুঝে ৩ মিমি মনোকলার/স্যান্ডটোন, ৫ মিমি মেটালিক বা ৫–৬ মিমি ইন্ডাস্ট্রিয়াল ঢালাই।",
        },
        "07": {
          en: "UV-stabilized Polyurethane topcoat prevents yellowing near windows, handed over with written warranty.",
          bn: "জানলার রোদে রং না বদলানোর জন্য ইউভি পিইউ শিল্ড ও লিখিত ওয়ারেন্টি হস্তান্তর।",
        },
      }),
    },
    whyBengalEpoxy: {
      heading: {
        en: "Why Bankura & Bishnupur property owners choose Bengal Epoxy",
        bn: "বাঁকুড়া ও বিষ্ণুপুরের গ্রাহকরা কেন Bengal Epoxy বেছে নেন",
      },
      directAnswer: {
        en: "Instead of unverified directory contacts from distant industrial towns, Bengal Epoxy serves Bankura and Bishnupur directly from West Bengal’s own specialist team—bringing calibrated 3–6mm thickness, UV-stabilized topcoats, transparent ₹75–₹360/sq ft pricing, and 1–5 year written guarantees.",
        bn: "দূরের ডিরেক্টরি এজেন্টদের বদলে Bengal Epoxy বাংলার নিজস্ব বিশেষজ্ঞ টিম নিয়ে বাঁকুড়া ও বিষ্ণুপুরে কাজ করে—আসল ৩–৬ মিমি পুরুত্ব, ইউভি-প্রতিরোধী টপকোট, স্পষ্ট ₹৭৫–₹৩৬০/sq ft রেট ও লিখিত ওয়ারেন্টি সহ।",
      },
      pillars: [
        {
          title: { en: "Built for Bankura Heat & Dust", bn: "বাঁকুড়ার গরম ও ধুলো উপযোগী" },
          body: {
            en: "Crack-stitched preparation and UV Polyurethane topcoats keep colors true even in sunlit rooms.",
            bn: "ক্র্যাক স্টিচিং ও ইউভি পিইউ শিল্ডের ফলে রোদ লাগা ঘরেও মেঝে ফেটে বা হলুদ হয়ে যায় না।",
          },
        },
        {
          title: { en: "Medical, Heritage & Industrial Range", bn: "ক্লিনিক, গেস্ট হাউস ও কারখানার উপযুক্ত" },
          body: {
            en: "Seamless 3mm floors for clinics and homes; heavy 5–6mm industrial coats for Bishnupur Industrial Park.",
            bn: "ক্লিনিক ও বাড়ির জন্য ৩ মিমি এবং বিষ্ণুপুর শিল্পাঞ্চলের জন্য ৫–৬ মিমি সিস্টেম।",
          },
        },
        {
          title: { en: "Clear Quotes & Written Warranty", bn: "স্পষ্ট রেট ও লিখিত গ্যারান্টি" },
          body: {
            en: "Every system uses certified industrial-brand resins backed by a 1, 3, or 5-year written bond warranty.",
            bn: "প্রতিটি কাজে আসল ইন্ডাস্ট্রিয়াল ব্র্যান্ডের রেজিন ও ১–৫ বছরের লিখিত ওয়ারেন্টি।",
          },
        },
      ],
    },
    spaceTiles: [
      {
        id: "home",
        label: { en: "Homes & Flats", bn: "বাড়ি ও ফ্ল্যাট" },
        localUseCase: { en: "Bankura town homes, duplexes & dust-free interiors", bn: "বাঁকুড়া শহরের বাড়ি, ডুপ্লেক্স ও ধুলোহীন ঘর" },
        recommendedSystem: "3mm Monocolor / 5mm Metallic",
        thickness: "3.0 – 5.0 mm",
        priceRange: "₹75 – ₹240 / sq ft",
      },
      {
        id: "hospitality",
        label: { en: "Clinics & Guesthouses", bn: "ক্লিনিক ও গেস্ট হাউস" },
        localUseCase: { en: "Medical clinics near Gobindanagar & Bishnupur heritage stays", bn: "ক্লিনিক, নার্সিংহোম ও বিষ্ণুপুরের গেস্ট হাউস" },
        recommendedSystem: "3mm Monocolor / Sandtone",
        thickness: "3.0 mm",
        priceRange: "₹75 – ₹170 / sq ft",
      },
      {
        id: "showroom",
        label: { en: "Shops & Showrooms", bn: "দোকান ও শোরুম" },
        localUseCase: { en: "Machantala, Nutanganj & Bishnupur commercial retail", bn: "মাচানতলা, নূতনগঞ্জ ও বিষ্ণুপুরের শোরুম" },
        recommendedSystem: "3mm Granular / 5mm Metallic",
        thickness: "3.0 – 5.0 mm",
        priceRange: "₹125 – ₹240 / sq ft",
      },
      {
        id: "factory",
        label: { en: "Bishnupur Industrial Park", bn: "বিষ্ণুপুর শিল্প পার্ক" },
        localUseCase: { en: "Factories, godowns, workshops & stone/agro units", bn: "কারখানা, গুদাম ও ওয়ার্কশপ" },
        recommendedSystem: "5mm–6mm Heavy Industrial",
        thickness: "5.0 – 6.0 mm",
        priceRange: "₹95 – ₹155 / sq ft",
      },
    ],
    localZones: ["Bankura Town & Machantala", "Bishnupur Heritage & Industrial Park", "Gobindanagar Medical Belt", "Sonamukhi", "Barjora & Chhatna Corridor"],
    aeoQuestions: [
      {
        q: { en: "How much does epoxy flooring cost in Bankura and Bishnupur?", bn: "বাঁকুড়া ও বিষ্ণুপুরে এপক্সি ফ্লোরিংয়ের খরচ কত?" },
        directAnswer: {
          en: "In Bankura and Bishnupur, Bengal Epoxy pricing is ₹75 to ₹120 per sq ft for 3mm seamless monocolor, ₹105 to ₹170 for 3mm Sandtone anti-slip, ₹125 to ₹200 for granular flake, ₹145 to ₹240 for 5mm metallic, ₹205 to ₹360 for 3D floors, and ₹95 to ₹155 for 5–6mm industrial coatings.",
          bn: "বাঁকুড়া ও বিষ্ণুপুরে ৩ মিমি মনোকলার ₹৭৫–₹১২০/sq ft, স্যান্ডটোন ₹১০৫–₹১৭০, গ্রানুলার ₹১২৫–₹২০০, ৫ মিমি মেটালিক ₹১৪৫–₹২৪০, ৩ডি ₹২০৫–₹৩৬০ এবং ৫–৬ মিমি ইন্ডাস্ট্রিয়াল এপক্সি ₹৯৫–₹১৫৫/sq ft।",
        },
        detail: {
          en: "Exact pricing is confirmed after a free site inspection checking floor area and crack repair needs.",
          bn: "ফ্রি সাইট ভিজিটে মেঝের আয়তন ও ফাটলের পরিমাণ দেখে চূড়ান্ত কোটেশন দেওয়া হয়।",
        },
      },
      {
        q: { en: "Will epoxy flooring turn yellow or crack in Bankura’s 44°C summer?", bn: "বাঁকুড়ার ৪৪°C গরমে ও রোদে এপক্সি মেঝে কি হলুদ বা ফেটে যায়?" },
        directAnswer: {
          en: "Standard epoxy without UV protection can yellow near sunny windows, and unpatched slabs crack under thermal stress. Bengal Epoxy prevents both by V-grooving and stitching concrete cracks with structural epoxy putty and sealing every Bankura floor with an aliphatic UV Polyurethane shield.",
          bn: "ইউভি সুরক্ষা ছাড়া সাধারণ এপক্সি রোদে হলুদ হতে পারে। তাই Bengal Epoxy কংক্রিটের ফাটল V-গ্রুভ করে মজবুত পুটিতে সিল করে এবং ওপরে অ্যালিফ্যাটিক ইউভি পিইউ শিল্ড দেয় যাতে রোদেও রং ঠিক থাকে।",
        },
        detail: {
          en: "Resin pours are timed during cooler hours to guarantee smooth self-levelling flow.",
          bn: "তুলনামূলক ঠান্ডা সময়ে ঢালাই করায় গরমেও ফিনিশ নিখুঁত থাকে।",
        },
      },
      {
        q: { en: "Is epoxy suitable for medical clinics and diagnostic labs in Bankura?", bn: "বাঁকুড়ার ক্লিনিক ও ডায়াগনস্টিক ল্যাবের জন্য কি এপক্সি উপযুক্ত?" },
        directAnswer: {
          en: "Yes. Clinics, dental practices, and pathology labs in Bankura benefit from 3mm seamless monocolor epoxy because there are zero grout lines for dust or fluids to collect. The PU topcoat resists medical stains and daily disinfectant mopping.",
          bn: "হ্যাঁ। বাঁকুড়ার ক্লিনিক, ডেন্টাল চেম্বার ও প্যাথলজি ল্যাবের জন্য ৩ মিমি জোড়হীন মনোকলার এপক্সি আদর্শ—কারণ এতে জীবাণু বা ময়লা জমার কোনো ফাঁক থাকে না এবং ডিসইনফেক্ট্যান্ট দিয়ে সহজেই মোছা যায়।",
        },
        detail: {
          en: "ESD anti-static options are also available for sensitive imaging and lab equipment rooms.",
          bn: "ল্যাব মেশিনের ঘরের জন্য ইএসডি অ্যান্টি-স্ট্যাটিক অপশনও রয়েছে।",
        },
      },
      {
        q: { en: "Does Bengal Epoxy serve Bishnupur Industrial Park and heritage guesthouses?", bn: "বিষ্ণুপুর শিল্প পার্ক ও গেস্ট হাউসগুলোতে কি Bengal Epoxy কাজ করে?" },
        directAnswer: {
          en: "Yes. We install both 5mm–6mm heavy-duty industrial epoxy for factories and godowns in Bishnupur Industrial Park and low-maintenance Sandtone, Granular, or Metallic floors for Bishnupur guesthouses, homestays, and commercial showrooms.",
          bn: "হ্যাঁ। বিষ্ণুপুর ইন্ডাস্ট্রিয়াল পার্কের কারখানা ও গুদামে ৫–৬ মিমি হেভি-ডিউটি এপক্সি এবং বিষ্ণুপুরের গেস্ট হাউস, হোমস্টে ও শোরুমের জন্য স্যান্ডটোন, গ্রানুলার ও মেটালিক ফ্লোরিং করা হয়।",
        },
        detail: {
          en: "Book early ahead of festive and winter tourist months for unhurried curing.",
          bn: "উৎসব ও শীতের পর্যটন মরশুমের আগে সময়মতো বুকিং করলে সেরা ফিনিশ নিশ্চিত হয়।",
        },
      },
      {
        q: { en: "How long does installation take in Bankura and what warranty is included?", bn: "বাঁকুড়ায় কাজ করতে কতদিন লাগে এবং কী ওয়ারেন্টি পাওয়া যায়?" },
        directAnswer: {
          en: "Most Bankura installations finish in 3 to 5 days, allowing light foot traffic after 24 hours and full load after 72 hours. Every project includes a written Bengal Epoxy workmanship guarantee—1 Year Silver, 3 Years Gold, or 5 Years Royal Platinum depending on the chosen system.",
          bn: "বাঁকুড়ায় সাধারণত ৩ থেকে ৫ দিনে কাজ শেষ হয়; ২৪ ঘণ্টায় হালকা হাঁটা এবং ৭২ ঘণ্টায় পূর্ণ ব্যবহার করা যায়। সিস্টেম অনুযায়ী ১, ৩ বা ৫ বছরের লিখিত ওয়ারেন্টি সার্টিফিকেট দেওয়া হয়।",
        },
        detail: {
          en: "All terms are documented transparently before work starts.",
          bn: "কাজ শুরুর আগেই সমস্ত শর্ত লিখিতভাবে জানিয়ে দেওয়া হয়।",
        },
      },
    ],
    reviews: [],
  },
};

export function isCitySlug(value: string): value is CitySlug {
  return value in LOCATIONS_DATA;
}

export function getLocationUrl(slug: CitySlug, lang: PageLang = "en"): string {
  return lang === "bn" ? `/bn/epoxy-flooring/${slug}/` : `/epoxy-flooring/${slug}/`;
}

export function getHubUrl(lang: PageLang = "en"): string {
  return lang === "bn" ? "/bn/epoxy-flooring/" : "/epoxy-flooring/";
}
