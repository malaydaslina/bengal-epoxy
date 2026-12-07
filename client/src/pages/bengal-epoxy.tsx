import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "wouter";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Quote,
  Star,
  Mail,
  Plus,
  Sparkles,
  ShieldCheck,
  FileText,
} from "lucide-react";
import {
  ProtectedImageLightbox,
  type ProtectedLightboxImage,
} from "@/components/ProtectedImageLightbox";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ProtocolMagicBeam } from "@/components/protocol/ProtocolMagicBeam";
import { BengalEpoxyWatermark } from "@/components/catalog/BengalEpoxyWatermark";
import { buildBreadcrumbSchema, useRouteSeo } from "@/lib/seo";
import { featuredBlogPost } from "./bengal-epoxy-blog-data";
import basicEpoxyImg from "@assets/basic_01_1772258452805.webp";
import metallicEpoxyImg from "@assets/metalic_1771958042522.webp";
import flakeEpoxyImg from "@assets/flake_1771958116552.webp";
import sandEpoxyImg from "@assets/sand_color_1771958276048.webp";
import ardexEnduraLogo from "@assets/ardex_endura_1783184210532.svg";
import fosrocLogo from "@assets/header-logo_1783184210533.svg";
import pidiliteLogo from "@assets/pidilite-logo-1_1783184210534.avif";
import sikaLogo from "@assets/Sika_ClaimU_pos_rgb_1783184210534.svg";
import serviceLocationsImg from "@assets/service_loctions_1772258119212.webp";
import heroBgDesktop from "@assets/kolkata-metallic-ocean-epoxy-flooring-desktop.webp";
import heroBgMobile from "@assets/kolkata-metallic-ocean-epoxy-flooring-mobile.webp";
import logoImg from "@assets/Screenshot_2026-04-05_174356_1775577488474.webp";
import blogSectionImage from "@assets/lineart_epoxy_floor_1778003057349.webp";
import customRustGoldGalleryImg from "@assets/coustomize_high_gloss_rust_with_gold_epoxy_floor_1778089032682.webp";
import sandtoneEntranceGalleryImg from "@assets/sandtone_home_entarance_epoxy_floor_1778089042331.webp";
import industrialKolkataGalleryImg from "@assets/industrial_epoxy_flooring_kolkata_1778089065897.webp";
import threeDHighGlossGalleryImg from "@assets/3d_high_gloss_5_mm_epoxy_floor_1778089080134.webp";
import industrialProductImg from "@assets/industrial_6mm_epoxy_floor_1778087447566.webp";
import concreteSlabImg from "@assets/concret_1773334642895.webp";

const HeroCard3D = lazy(() => import("@/components/HeroCard3D"));
const EpoxyLayers = lazy(() => import("@/components/EpoxyLayers"));

const INTRO_STORAGE_KEY = "bengal-epoxy-intro-seen";
const INTRO_WORDMARK = "BENGAL EPOXY • BENGAL EPOXY • BENGAL EPOXY • BENGAL EPOXY • ";

declare global {
  interface Window {
    Trustpilot?: {
      loadFromElement: (element: HTMLElement | null, forceReload?: boolean) => void;
    };
  }
}

function TrustpilotReviewCollector() {
  const widgetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = widgetRef.current;
    if (!el) return;

    if (window.Trustpilot?.loadFromElement) {
      window.Trustpilot.loadFromElement(el, true);
      return;
    }

    const script = document.querySelector<HTMLScriptElement>(
      'script[src*="widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"]',
    );
    if (!script) return;

    const handleLoad = () => {
      window.Trustpilot?.loadFromElement(el, true);
    };
    script.addEventListener("load", handleLoad);
    return () => script.removeEventListener("load", handleLoad);
  }, []);

  return (
    <div
      className="be-reveal mt-8 rounded-3xl border border-border/60 bg-white/75 px-6 py-5 shadow-sm backdrop-blur"
      data-testid="card-trustpilot-collector"
    >
      <div
        ref={widgetRef}
        className="trustpilot-widget"
        data-locale="en-US"
        data-template-id="56278e9abfbbba0bdcd568bc"
        data-businessunit-id="6ab8b47fe1f8ebc9a0cb2215"
        data-style-height="52px"
        data-style-width="100%"
      >
        <a
          href="https://www.trustpilot.com/review/bengalepoxy.com"
          target="_blank"
          rel="noopener"
        >
          Trustpilot
        </a>
      </div>
    </div>
  );
}

const GlassmorphismButton = ({
  onClick,
  href,
  testid = "button-hero-calc",
}: {
  onClick: () => void;
  href?: string;
  testid?: string;
}) => {
  const sharedClass =
    "relative inline-flex items-center justify-center group p-[2px] rounded-full transition-all duration-500 hover:scale-105 active:scale-95 h-11";
  const inner = (
    <>
      {/* 1. Animated Hue-Shift Border */}
      <div className="absolute inset-0 rounded-full opacity-40 blur-sm group-hover:opacity-100 group-hover:blur-md transition-all duration-700 bg-gradient-to-r from-teal-400 via-indigo-500 via-purple-500 via-orange-400 to-teal-400 bg-[length:200%_auto] animate-[hue-rotate_4s_ease_infinite]"></div>

      {/* 2. Glassmorphic Body */}
      <div className="relative px-8 py-0 rounded-full bg-white/40 backdrop-blur-2xl border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] flex items-center justify-center group-hover:bg-white/60 transition-all duration-300 h-full">
        {/* 3. Internal Shimmer Sweep */}
        <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
          <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
        </div>

        <span className="relative z-10 font-semibold tracking-tight text-sm text-white whitespace-nowrap">
          Calculate My Price
        </span>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          onClick();
        }}
        data-testid={testid}
        className={sharedClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testid}
      className={sharedClass}
    >
      {inner}
    </button>
  );
};

type EpoxyKey = "basic" | "flex" | "granular" | "metallic" | "3d" | "industrial";

type ProductTier = {
  id: "essential" | "signature" | "royal";
  name: string;
  nameBn: string;
  tagline: string;
  price: number;
  thickness: string;
  prep: string;
  topcoat: string;
  warranty: string;
  highlight?: string;
  isPopular?: boolean;
};

type Product = {
  key: EpoxyKey;
  name: string;
  tagline: string;
  short: string;
  usedFor: string[];
  benefits: string[];
  priceRange: { min: number; max: number };
  vibe: { a: string; b: string; c: string };
  bg: string;
  tiers: [ProductTier, ProductTier, ProductTier];
};

const products: Product[] = [
  {
    key: "basic",
    name: "Basic Epoxy",
    tagline: "Affordable • Strong • Dependable",
    short:
      "A clean, strong, cost-effective epoxy that upgrades industrial or residential floors with a professional finish.",
    usedFor: ["Industrial", "Residential", "Godowns", "Small factories"],
    benefits: [
      "Budget friendly",
      "Strong chemical resistance",
      "Smooth sealed surface",
      "Fast installation",
    ],
    priceRange: { min: 75, max: 120 },
    vibe: { a: "222 35% 12%", b: "48 90% 55%", c: "22 38% 97%" },
    bg: basicEpoxyImg,
    tiers: [
      {
        id: "essential",
        name: "Essential Roll-Coat",
        nameBn: "বেসিক সিল",
        tagline: "Dust-Free Utility Floor",
        price: 75,
        thickness: "3.0mm",
        prep: "Mechanical concrete sanding",
        topcoat: "Single high-solids protective seal",
        warranty: "1-Year Written Guarantee",
      },
      {
        id: "signature",
        name: "Signature High-Build",
        nameBn: "বেঙ্গল সিগনেচার সিল",
        tagline: "Bengal Luxury Benchmark",
        price: 95,
        thickness: "3.0mm",
        prep: "Diamond grinding + crack patching + deep primer",
        topcoat: "Dual satin/gloss chemical wear coat",
        warranty: "2-Year Written Guarantee",
        highlight: "BEST FOR HOMES & WORKSHOPS",
        isPopular: true,
      },
      {
        id: "royal",
        name: "Royal Heavy-Shield",
        nameBn: "রয়্যাল শিল্ড",
        tagline: "Reinforced Monolithic Base",
        price: 120,
        thickness: "3.0mm",
        prep: "Heavy vacuum grind + moisture barrier primer",
        topcoat: "Dual polyurethane chemical barrier",
        warranty: "3-Year Written Guarantee",
      },
    ],
  },
  {
    key: "flex",
    name: "Flex Epoxy",
    tagline: "Flexible • Durable • Built for traffic",
    short:
      "Designed to absorb movement and impact. A resilient finish for busy spaces where durability matters most.",
    usedFor: ["Commercial", "Parking", "Corridors", "Workshops"],
    benefits: [
      "High impact resistance",
      "Reduced cracking risk",
      "Longer life in heavy use",
      "Low maintenance",
    ],
    priceRange: { min: 125, max: 200 },
    vibe: { a: "48 90% 55%", b: "6 78% 45%", c: "222 35% 12%" },
    bg: flakeEpoxyImg,
    tiers: [
      {
        id: "essential",
        name: "Essential Flex Base",
        nameBn: "ফ্লেক্স বেসিক",
        tagline: "Resilient Traffic Coating",
        price: 125,
        thickness: "3.0mm",
        prep: "Standard concrete grinding & primer",
        topcoat: "Single protective impact seal",
        warranty: "1-Year Written Guarantee",
      },
      {
        id: "signature",
        name: "Signature Elastic Armor",
        nameBn: "বেঙ্গল ফ্লেক্স সিগনেচার",
        tagline: "Engineered For Movement",
        price: 160,
        thickness: "3.0mm",
        prep: "Diamond grinding + micro-crack stitch",
        topcoat: "Dual anti-scratch polyurethane wear shield",
        warranty: "3-Year Written Guarantee",
        highlight: "BEST FOR HIGH-TRAFFIC & PARKING",
        isPopular: true,
      },
      {
        id: "royal",
        name: "Royal Ultra-Flex Heavy Deck",
        nameBn: "রয়্যাল হেভি ডেক",
        tagline: "Maximum Shock Absorption",
        price: 200,
        thickness: "3.0mm",
        prep: "CSP-3 mechanical profile + moisture barrier",
        topcoat: "UV-stable polyurethane heavy traffic coat",
        warranty: "5-Year Written Guarantee",
      },
    ],
  },
  {
    key: "granular",
    name: "Granular Epoxy Flooring",
    tagline: "Natural textured look • Anti-slip finish",
    short:
      "A warm, natural sand tone with subtle texture for grip. Elegant for everyday living and safer for wet areas.",
    usedFor: ["Kitchens", "Bathrooms", "Balconies", "Entryways"],
    benefits: [
      "Anti-slip texture",
      "Natural premium tone",
      "Hides minor dust",
      "Comfortable underfoot",
    ],
    priceRange: { min: 105, max: 170 },
    vibe: { a: "42 92% 45%", b: "222 35% 12%", c: "22 38% 97%" },
    bg: sandEpoxyImg,
    tiers: [
      {
        id: "essential",
        name: "Essential Sand Grip",
        nameBn: "স্যান্ড গ্রিপ বেসিক",
        tagline: "Subtle Anti-Slip Texture",
        price: 105,
        thickness: "3.0mm",
        prep: "Mechanical concrete profiling",
        topcoat: "Single protective clear seal",
        warranty: "1-Year Written Guarantee",
      },
      {
        id: "signature",
        name: "Signature Full Quartz Granular",
        nameBn: "বেঙ্গল গ্র্যানুলার সিগনেচার",
        tagline: "Barefoot Anti-Slip Warmth",
        price: 135,
        thickness: "3.0mm",
        prep: "Diamond grinding + anti-damp primer",
        topcoat: "Monsoon anti-slip comfort polyurethane shield",
        warranty: "3-Year Written Guarantee",
        highlight: "BEST FOR BALCONIES & BATHROOMS",
        isPopular: true,
      },
      {
        id: "royal",
        name: "Royal Quartz Terrazzo",
        nameBn: "রয়্যাল কোয়ার্টজ টেরাজো",
        tagline: "Architectural Stone Matrix",
        price: 170,
        thickness: "3.0mm",
        prep: "Diamond grind + 100% moisture barrier base",
        topcoat: "Dual chemical wash-proof clear shield",
        warranty: "5-Year Written Guarantee",
      },
    ],
  },
  {
    key: "metallic",
    name: "Metallic Epoxy",
    tagline: "Premium glossy finish • Luxury 3D flow effect",
    short:
      "A high-end metallic swirl finish that looks liquid, reflective, and deeply dimensional—perfect for statement interiors.",
    usedFor: ["Homes", "Showrooms", "Offices", "Boutique retail"],
    benefits: [
      "Mirror-like gloss",
      "Unique marble/flow patterns",
      "Easy to clean",
      "Premium, luxury look",
    ],
    priceRange: { min: 145, max: 240 },
    vibe: { a: "6 78% 45%", b: "42 92% 45%", c: "222 35% 12%" },
    bg: metallicEpoxyImg,
    tiers: [
      {
        id: "essential",
        name: "Classic Single-Tone Metallic",
        nameBn: "ক্লাসিক মেটালিক",
        tagline: "Single Color Fluid Flow",
        price: 155,
        thickness: "5.0mm",
        prep: "Standard grinding & bonding primer",
        topcoat: "High-gloss protective resin coat",
        warranty: "1-Year Written Guarantee",
      },
      {
        id: "signature",
        name: "Signature Dual-Tone Royal Marble",
        nameBn: "বেঙ্গল মেটালিক সিগনেচার",
        tagline: "Multi-Pigment 3D Liquid Marble",
        price: 195,
        thickness: "5.0mm",
        prep: "Diamond grind + crack stitch + moisture barrier",
        topcoat: "Dual UV-stable anti-scratch PU (No yellowing)",
        warranty: "3-Year Written Guarantee",
        highlight: "BEST FOR LUXURY LIVING ROOMS",
        isPopular: true,
      },
      {
        id: "royal",
        name: "Royal Liquid Metal & Gold Vein",
        nameBn: "রয়্যাল গোল্ড ভেন মেটালিক",
        tagline: "Bespoke Artisan Masterpiece",
        price: 240,
        thickness: "5.0mm",
        prep: "Precision planetary grind + moisture lock",
        topcoat: "Mirror reflection optical glass polyurethane",
        warranty: "5-Year Written Guarantee + 1 Free Annual Polish",
      },
    ],
  },
  {
    key: "3d",
    name: "3D Epoxy Flooring",
    tagline: "3mm / 5mm build • Standard Vinyl or UV Vinyl print",
    short:
      "A photo-real printed Standard Vinyl (cost-effective) or UV Vinyl (fade-resistant) layer sealed under crystal-clear 3mm or 5mm epoxy.",
    usedFor: ["Feature rooms", "Hotels", "Café’s", "Experiential retail"],
    benefits: [
      "Fully custom visuals",
      "Standard Vinyl (value) or UV Vinyl",
      "Water resistant",
      "Unforgettable wow factor",
    ],
    priceRange: { min: 205, max: 360 },
    vibe: { a: "6 78% 45%", b: "48 90% 55%", c: "222 35% 12%" },
    bg: threeDHighGlossGalleryImg,
    tiers: [
      {
        id: "essential",
        name: "Essential 3mm Standard Vinyl",
        nameBn: "থ্রিডি মোটিফ বেসিক",
        tagline: "Value Standard Vinyl Encapsulation",
        price: 215,
        thickness: "3.0mm",
        prep: "Precision grinding & leveling base",
        topcoat: "Standard Vinyl print + clear lens coat",
        warranty: "1-Year Written Guarantee",
      },
      {
        id: "signature",
        name: "Signature 3mm / 5mm UV Vinyl",
        nameBn: "বেঙ্গল থ্রিডি সিগনেচার",
        tagline: "Fade-Proof UV Vinyl Panoramic Depth",
        price: 285,
        thickness: "5.0mm",
        prep: "Diamond grind + micro-leveling screed",
        topcoat: "UV Vinyl print + crystal anti-scratch shield",
        warranty: "3-Year Written Guarantee",
        highlight: "MOST SPECTACULAR WOW-FACTOR",
        isPopular: true,
      },
      {
        id: "royal",
        name: "Royal Hyper-Depth 5mm UV Optical",
        nameBn: "রয়্যাল হাইপার ডেপথ",
        tagline: "True 3D Parallax Shadow Art",
        price: 360,
        thickness: "5.0mm",
        prep: "Multi-pass planetary leveling + moisture barrier",
        topcoat: "Dual glass-hard UV polyurethane lens",
        warranty: "5-Year Written Guarantee + Annual Inspection",
      },
    ],
  },
  {
    key: "industrial",
    name: "Industrial Epoxy Flooring",
    tagline: "Heavy-duty • Safety lines • Chemical resistant",
    short:
      "Ultra-tough flooring with integrated safety navigation and zone marking. Built to withstand heavy machinery and intense daily use.",
    usedFor: ["Factories", "Warehouses", "Logistics hubs", "Workshops"],
    benefits: [
      "High load bearing",
      "Safety line integration",
      "Chemical & oil resistant",
      "Extreme durability",
    ],
    priceRange: { min: 95, max: 155 },
    vibe: { a: "210 20% 25%", b: "48 90% 55%", c: "0 0% 95%" },
    bg: industrialProductImg,
    tiers: [
      {
        id: "essential",
        name: "Essential Warehouse Roll-Coat",
        nameBn: "ইন্ডাস্ট্রিয়াল বেসিক",
        tagline: "Dust-Free Warehouse Sealer",
        price: 95,
        thickness: "5.0mm",
        prep: "Mechanical concrete profiling & primer",
        topcoat: "High-solids chemical & forklift coat",
        warranty: "1-Year Industrial Guarantee",
      },
      {
        id: "signature",
        name: "Signature Self-Levelling 5mm",
        nameBn: "ইন্ডাস্ট্রিয়াল সিগনেচার",
        tagline: "Heavy Forklift & Machinery Screed",
        price: 125,
        thickness: "5.0mm",
        prep: "CSP-3 diamond profiling + crack stitch",
        topcoat: "Oil & chemical resistant screed + Safety lines",
        warranty: "3-Year Industrial Guarantee",
        highlight: "RECOMMENDED FOR FACTORIES & WAREHOUSES",
        isPopular: true,
      },
      {
        id: "royal",
        name: "Royal Heavy-Duty 6mm Polyurethane",
        nameBn: "রয়্যাল হেভি কেমিক্যাল",
        tagline: "Extreme Industrial Armor",
        price: 155,
        thickness: "6.0mm",
        prep: "Heavy planetary CSP-3 grind + moisture barrier",
        topcoat: "Thermal shock (-15°C to 110°C) + Heavy impact PU",
        warranty: "5-Year Heavy Industrial Guarantee",
      },
    ],
  },
];

const surfaceProtocolSteps = [
  {
    step: "01",
    title: "Digital Moisture & RH Audit",
    titleBn: "আর্দ্রতা পরীক্ষা",
    desc: "Testing slab moisture content (<4% RH limit) with non-destructive pinless meters to guarantee zero future bubbling or delamination in Bengal's humid climate.",
    badge: "Anti-Damp Check",
  },
  {
    step: "02",
    title: "Dust-Free Heavy Diamond Grinding",
    titleBn: "ডায়মন্ড গ্রাইন্ডিং",
    desc: "Opening concrete pores using industrial planetary diamond grinders with HEPA dust extractors to achieve CSP-2 / CSP-3 mechanical anchor profile.",
    badge: "100% Dust-Free",
  },
  {
    step: "03",
    title: "Crack Stitching & Structural Mortar",
    titleBn: "ফাটল মেরামত",
    desc: "Hairline fissures and joints are V-grooved and pressure-injected with high-modulus thixotropic epoxy putty to create a unified monolithic substrate.",
    badge: "Zero Joint Gaps",
  },
  {
    step: "04",
    title: "Deep-Penetrating Anti-Damp Primer",
    titleBn: "হাই-পেনিট্রেটিং প্রাইমার",
    desc: "Low-viscosity 100% solids epoxy primer penetrates deep into concrete capillaries, creating an unbreakable molecular cross-link with the slab.",
    badge: "Molecular Bond",
  },
  {
    step: "05",
    title: "Self-Levelling Intermediate Screed",
    titleBn: "লেভেলিং স্কিড",
    desc: "Heavy-build epoxy polymer screed is poured and spike-rolled to eliminate all surface undulations, micro-pinholes, and trapped air bubbles.",
    badge: "True Flat Base",
  },
  {
    step: "06",
    title: "Resin Artwork / Industrial Pour",
    titleBn: "আর্টিসান রেজিন পোর",
    desc: "Hand-swirled dual metallic pigments, photo-real 3D canvas encapsulation, or heavy-duty industrial pigment poured to exact calibrated millimeter thickness.",
    badge: "Calibrated Depth",
  },
  {
    step: "07",
    title: "UV Polyurethane Shield & Warranty Delivery",
    titleBn: "ইউভি শিল্ড ও গ্যারান্টি",
    desc: "Final optical wear layer applied for scratch, chemical, and UV resistance, followed by delivery of your signed written warranty certificate.",
    badge: "Written Guarantee",
  },
];

const guaranteeTiers = [
  {
    tier: "Silver Protection",
    duration: "1 Year",
    suitableFor: "Basic Epoxy & Industrial Roll-Coat",
    coverage: [
      "Substrate debonding & flaking coverage",
      "Chemical & oil splash protection",
      "Official stamped warranty certificate",
      "Free care & maintenance guide",
    ],
    highlight: false,
  },
  {
    tier: "Gold Protection",
    duration: "3 Years",
    suitableFor: "Signature Metallic, Flex & Granular",
    badge: "⭐ MOST REQUESTED GUARANTEE",
    coverage: [
      "Full debonding & bubbling protection",
      "UV yellowing & color-fade defense",
      "High-traffic abrasion & wear coverage",
      "Free pre-installation digital moisture audit",
      "Official Bengal Epoxy Written Bond Card",
    ],
    highlight: true,
  },
  {
    tier: "Royal Platinum",
    duration: "5 Years",
    suitableFor: "3D Designer & Heavy Industrial 5mm",
    coverage: [
      "Comprehensive 5-Year bond & structural warranty",
      "1 Free annual buff & polish inspection",
      "Extreme load-bearing & thermal shock defense",
      "Priority customer care on WhatsApp",
      "Delivered with embossed corporate warranty deed",
    ],
    highlight: false,
  },
];

type FaqItem = {
  en: { q: string; a: string };
  bn: { q: string; a: string };
};

const faqItems: FaqItem[] = [
  {
    en: {
      q: "What is epoxy flooring and how does it work?",
      a: `Epoxy flooring is a high-performance floor coating made by mixing <strong>epoxy resin with a chemical hardener</strong>. Once combined, they react and bond to form an incredibly durable, seamless surface on top of concrete.`
    },
    bn: {
      q: "ইপক্সি ফ্লোরিং কী এবং এটি কীভাবে কাজ করে?",
      a: `ইপক্সি ফ্লোরিং হলো একটি উচ্চ-কার্যকর ফ্লোর কোটিং যা <strong>ইপক্সি রেজিন ও হার্ডেনার</strong> মিশিয়ে তৈরি করা হয়। এটি কংক্রিটের সাথে শক্ত বন্ধন তৈরি করে একটি টেকসই ও নিরবচ্ছিন্ন পৃষ্ঠ গড়ে তোলে।`
    }
  },
  {
    en: {
      q: "How long does epoxy flooring last?",
      a: `A professionally installed epoxy floor can last <strong>10 to 20 years</strong> depending on usage and maintenance. Decorative or residential finishes often last well over a decade.`
    },
    bn: {
      q: "ইপক্সি ফ্লোরিং কতদিন টেকে?",
      a: `পেশাদারভাবে ইনস্টল করা ইপক্সি ফ্লোর <strong>১০ থেকে ২০ বছর</strong> পর্যন্ত স্থায়ী হতে পারে। আবাসিক ও ডেকোরেটিভ ফিনিশ সাধারণত এক দশকেরও বেশি সময় টেকে।`
    }
  },
  {
    en: {
      q: "Does epoxy flooring yellow over time?",
      a: `Standard epoxy can yellow under strong UV exposure, but <strong>UV-resistant epoxy or polyurethane topcoats</strong> help prevent that. For bright spaces, we always recommend a UV-stable clear topcoat.`
    },
    bn: {
      q: "ইপক্সি ফ্লোর কি সময়ের সাথে হলুদ হয়ে যায়?",
      a: `তীব্র রোদে সাধারণ ইপক্সি হলুদ হয়ে যেতে পারে, তবে <strong>UV-প্রতিরোধী ইপক্সি বা পলিউরেথেন টপকোট</strong> এই সমস্যা অনেকটাই কমিয়ে দেয়। আলোযুক্ত জায়গায় UV-স্ট্যাবল টপকোটই ভালো।`
    }
  },
  {
    en: {
      q: "Can epoxy be applied on rooftops for waterproofing?",
      a: `Yes. <strong>Epoxy and polyurethane waterproofing systems</strong> can create a seamless water-resistant membrane for terraces and roofs, especially on flat RCC surfaces.`
    },
    bn: {
      q: "ছাদে ইপক্সি করা যায়? এটি কি ওয়াটারপ্রুফ করে?",
      a: `হ্যাঁ। <strong>ইপক্সি ও পলিউরেথেন ওয়াটারপ্রুফিং সিস্টেম</strong> টেরেস ও RCC ছাদের জন্য নিরবচ্ছিন্ন জলরোধী স্তর তৈরি করতে পারে।`
    }
  },
  {
    en: {
      q: "What are the benefits over regular paint or tiles?",
      a: `Epoxy flooring offers:
      <ul>
        <li><strong>Better durability</strong> against scratches and impact</li>
        <li><strong>Seamless finish</strong> with no grout lines</li>
        <li><strong>Easy cleaning</strong> and lower maintenance</li>
        <li><strong>More design options</strong> like metallic, flake, and 3D</li>
      </ul>`
    },
    bn: {
      q: "সাধারণ পেইন্ট বা টাইলসের তুলনায় সুবিধা কী?",
      a: `ইপক্সি ফ্লোরিংয়ের বড় সুবিধাগুলো হলো:
      <ul>
        <li><strong>অধিক টেকসই</strong> ও আঘাত প্রতিরোধী</li>
        <li><strong>নিরবচ্ছিন্ন ফিনিশ</strong> — কোনো গ্রাউট লাইন নেই</li>
        <li><strong>পরিষ্কার করা সহজ</strong> ও কম রক্ষণাবেক্ষণ</li>
        <li><strong>বেশি ডিজাইন অপশন</strong> — মেটালিক, ফ্লেক, ৩D</li>
      </ul>`
    }
  },
  {
    en: {
      q: "I've seen cheaper options online — why should I pay for a professional?",
      a: `DIY epoxy kits and cheap contractors often skip <strong>surface preparation</strong>. Without proper grinding and priming, epoxy can peel within months. A professional installation with a <strong>written warranty</strong> costs less in the long run and protects your floor properly.`
    },
    bn: {
      q: "অনলাইনে সস্তা অপশন আছে — পেশাদার সেবার পেছনে কেন অর্থ খরচ করব?",
      a: `DIY কিট ও সস্তা ঠিকাদাররা প্রায়ই <strong>সারফেস প্রিপারেশন</strong> ঠিকভাবে করে না। সঠিক গ্রাইন্ডিং ও প্রাইমিং ছাড়া ইপক্সি কয়েক মাসের মধ্যেই উঠে যেতে পারে। <strong>লিখিত ওয়ারেন্টিসহ</strong> পেশাদার কাজ দীর্ঘমেয়াদে অনেক বেশি সাশ্রয়ী।`
    }
  },
  {
    en: {
      q: "Can I choose my own design, colour, or pattern?",
      a: `Yes. We offer <strong>fully customized designs</strong> including solid colours, metallic swirls, 3D printed imagery, logo embedding, and marble- or stone-effect finishes. You bring the idea — we shape it into the floor.`
    },
    bn: {
      q: "আমি কি নিজের পছন্দের ডিজাইন, রঙ বা প্যাটার্ন বেছে নিতে পারব?",
      a: `হ্যাঁ। আমরা <strong>সম্পূর্ণ কাস্টমাইজড ডিজাইন</strong> করি — সলিড রঙ, মেটালিক সোয়ার্ল, ৩D ইমেজ, লোগো এম্বেডিং, এমনকি মার্বেল বা স্টোন-ইফেক্ট ফিনিশও। আপনার ভাবনা অনুযায়ী আমরা মেঝে তৈরি করি।`
    }
  },
  {
    en: {
      q: "Will the work be messy or disruptive to my home or business?",
      a: `We minimize disruption with <strong>dust-containment systems</strong>, section-by-section work, and thorough cleanup. For businesses, we can often work <strong>after hours or on weekends</strong> so your operations stay smooth.`
    },
    bn: {
      q: "কাজের সময় কি বাড়ি বা ব্যবসায় অনেক ঝামেলা হবে?",
      a: `আমরা <strong>ডাস্ট-কন্টেনমেন্ট সিস্টেম</strong> ব্যবহার করি, ধাপে ধাপে কাজ করি, এবং প্রতিটি স্টেজের পর ভালোভাবে পরিষ্কার করি। ব্যবসায়িক জায়গায় প্রয়োজনে <strong>অফিস-আওয়ারের পরে বা সাপ্তাহান্তে</strong> কাজ করা যায়।`
    }
  },
  {
    en: {
      q: "How do I know the quality of your work before hiring?",
      a: `You can review our <strong>project portfolio</strong>, read <strong>real client reviews</strong>, request a <strong>free site visit</strong>, and ask for references from nearby projects. We also provide a written warranty, which reflects the confidence we have in our work.`
    },
    bn: {
      q: "নিয়োগ করার আগে কীভাবে আপনাদের কাজের মান যাচাই করব?",
      a: `আপনি আমাদের <strong>প্রজেক্ট পোর্টফোলিও</strong> দেখতে পারেন, <strong>আসল ক্লায়েন্ট রিভিউ</strong> পড়তে পারেন, <strong>বিনামূল্যে সাইট ভিজিট</strong> চাইতে পারেন, এবং আগের ক্লায়েন্টদের রেফারেন্সও নিতে পারেন। আমরা লিখিত ওয়ারেন্টিও দিই।`
    }
  },
  {
    en: {
      q: "Are the materials safe for children, pets, and elderly people?",
      a: `Once fully cured, epoxy flooring is <strong>non-toxic, food-safe, and hypoallergenic</strong>. It is easy to sanitize, doesn't trap dust in grout lines, and we use <strong>certified low-VOC materials</strong> for safer indoor use.`
    },
    bn: {
      q: "উপকরণগুলো কি শিশু, পোষা প্রাণী ও বয়স্কদের জন্য নিরাপদ?",
      a: `সম্পূর্ণ কিউর হওয়ার পর ইপক্সি ফ্লোরিং <strong>নন-টক্সিক, ফুড-সেফ ও হাইপোঅ্যালার্জেনিক</strong> হয়। এটি পরিষ্কার রাখা সহজ এবং আমরা <strong>সার্টিফাইড লো-VOC উপকরণ</strong> ব্যবহার করি।`
    }
  },
  {
    en: {
      q: "What is the minimum area you work on? Can you do a small room?",
      a: `We work on spaces of many sizes — from a <strong>small bathroom or balcony</strong> to very large factory floors. For smaller jobs, combining multiple rooms in one visit can help reduce overall cost.`
    },
    bn: {
      q: "আপনারা কি ছোট এলাকায় কাজ করেন? ছোট একটি রুমে কি হবে?",
      a: `আমরা <strong>ছোট বাথরুম বা বারান্দা</strong> থেকে বড় শিল্পপ্রকল্প — সব ধরনের কাজ করি। ছোট জায়গার ক্ষেত্রে একই ভিজিটে একাধিক রুম একসাথে করলে খরচ কম পড়তে পারে।`
    }
  },
  {
    en: {
      q: "Can epoxy flooring handle humidity and monsoon conditions in West Bengal?",
      a: `Yes — when applied correctly. We check the slab with a <strong>moisture meter</strong> and use a <strong>moisture-barrier primer</strong> where needed. Our systems are chosen to perform well in <strong>humid tropical conditions</strong> like West Bengal.`
    },
    bn: {
      q: "পশ্চিমবঙ্গের আর্দ্রতা ও বর্ষার মধ্যে কি ইপক্সি ফ্লোরিং টিকবে?",
      a: `হ্যাঁ, সঠিকভাবে লাগালে টিকবে। আমরা আগে <strong>ময়েশ্চার মিটার</strong> দিয়ে পরীক্ষা করি এবং দরকার হলে <strong>ময়েশ্চার-ব্যারিয়ার প্রাইমার</strong> ব্যবহার করি। আমাদের সিস্টেম পশ্চিমবঙ্গের <strong>আর্দ্র আবহাওয়ার</strong> জন্য উপযোগী।`
    }
  },
  {
    en: {
      q: "What does the process look like from first call to finished floor?",
      a: `The process is simple: <strong>free site visit</strong>, floor assessment, written quote, scheduling, surface prep, coating application, cleanup, final inspection, and handover with warranty. Everything stays clear from start to finish.`
    },
    bn: {
      q: "প্রথম ফোন থেকে শেষ হওয়া মেঝে পর্যন্ত পুরো প্রক্রিয়া কেমন?",
      a: `পুরো প্রক্রিয়াটি সহজ — <strong>বিনামূল্যে সাইট ভিজিট</strong>, মেঝে পরীক্ষা, লিখিত কোটেশন, সময় নির্ধারণ, সারফেস প্রিপ, কোটিং, পরিষ্কার, চূড়ান্ত পরিদর্শন এবং ওয়ারেন্টিসহ হ্যান্ডওভার।`
    }
  },
  {
    en: {
      q: "What if I'm not happy with the result — do you offer any guarantee?",
      a: `Yes. We provide a <strong>written workmanship warranty</strong>, a <strong>final walkthrough</strong> before closing the job, and after-service support. If a covered issue appears, we return and fix it <strong>at no extra cost</strong>.`
    },
    bn: {
      q: "ফলাফলে খুশি না হলে কি গ্যারান্টি পাব?",
      a: `হ্যাঁ। আমরা <strong>লিখিত ওয়ারেন্টি</strong>, কাজ শেষের আগে <strong>চূড়ান্ত পরিদর্শন</strong>, এবং পরে আফটার-সার্ভিস সাপোর্ট দিই। ওয়ারেন্টির আওতায় সমস্যা হলে আমরা <strong>অতিরিক্ত খরচ ছাড়া</strong> ঠিক করে দিই।`
    }
  },
  {
    en: {
      q: "Is epoxy flooring suitable for homes, not just factories?",
      a: `Absolutely. Modern epoxy flooring is a popular choice for <strong>living rooms, kitchens, balconies, cafés, and showrooms</strong> — not only factories. It gives a seamless luxury finish with better durability than many conventional options.`
    },
    bn: {
      q: "ইপক্সি ফ্লোরিং কি শুধু কারখানার জন্য, নাকি বাড়িতেও হয়?",
      a: `একদমই না। আধুনিক ইপক্সি ফ্লোরিং এখন <strong>লিভিং রুম, রান্নাঘর, বারান্দা, ক্যাফে ও শোরুমেও</strong> খুব জনপ্রিয়। এটি নিরবচ্ছিন্ন, প্রিমিয়াম লুক দেয় এবং অনেক সাধারণ বিকল্পের তুলনায় বেশি টেকসই।`
    }
  },
  {
    en: {
      q: "How much does epoxy flooring cost?",
      a: `Pricing depends on finish, floor condition, and the layer system. In most Bengal Epoxy projects, pricing usually ranges from <strong>₹75 to ₹360 per sq. ft.</strong> depending on whether you choose basic, metallic, 3D, or industrial systems.`
    },
    bn: {
      q: "ইপক্সি ফ্লোরিংয়ের খরচ কত?",
      a: `ফিনিশ, মেঝের অবস্থা এবং লেয়ার সিস্টেমের উপর খরচ নির্ভর করে। Bengal Epoxy-র বেশিরভাগ প্রজেক্টে সাধারণত <strong>₹৭৫ থেকে ₹৩৬০ প্রতি বর্গফুট</strong> পর্যন্ত খরচ হতে পারে — বেসিক, মেটালিক, ৩D বা ইন্ডাস্ট্রিয়াল অপশনের ভিত্তিতে।`
    }
  },
  {
    en: {
      q: "Can epoxy flooring be applied over existing concrete?",
      a: `Yes — but only after proper preparation. The slab must be <strong>clean, dry, crack-repaired, and mechanically ground</strong> so the coating bonds properly. Good preparation is what makes the finish last for years.`
    },
    bn: {
      q: "বিদ্যমান কংক্রিটের উপরে কি ইপক্সি ফ্লোরিং লাগানো যায়?",
      a: `হ্যাঁ — তবে সঠিক প্রস্তুতির পরেই। কংক্রিটকে <strong>পরিষ্কার, শুকনো, ফাটল-মেরামত করা এবং ভালোভাবে গ্রাইন্ড</strong> করা থাকতে হবে, যাতে কোটিং শক্তভাবে বন্ড করে এবং বহু বছর টেকে।`
    }
  },
  {
    en: {
      q: "Is epoxy flooring slippery?",
      a: `Glossy epoxy can feel slippery when wet, but we can add <strong>anti-slip textures, quartz, or flake systems</strong> to create safer surfaces for homes, bathrooms, kitchens, terraces, and commercial areas.`
    },
    bn: {
      q: "ইপক্সি ফ্লোরিং কি পিচ্ছিল হয়?",
      a: `চকচকে ইপক্সি ভেজা অবস্থায় পিচ্ছিল লাগতে পারে, তবে আমরা <strong>অ্যান্টি-স্লিপ টেক্সচার, কোয়ার্টজ বা ফ্লেক সিস্টেম</strong> ব্যবহার করে বাড়ি, বাথরুম, রান্নাঘর, টেরেস ও বাণিজ্যিক স্থানের জন্য আরও নিরাপদ পৃষ্ঠ তৈরি করতে পারি।`
    }
  },
  {
    en: {
      q: "How long does installation take?",
      a: `Most epoxy flooring jobs take around <strong>2 to 5 days</strong> depending on surface preparation, number of coats, decorative layers, and curing time. Larger or more artistic floors may take slightly longer.`
    },
    bn: {
      q: "ইনস্টল করতে কতদিন লাগে?",
      a: `বেশিরভাগ ইপক্সি ফ্লোরিং প্রজেক্টে <strong>২ থেকে ৫ দিন</strong> লাগে। সারফেস প্রিপারেশন, কোটের সংখ্যা, ডেকোরেটিভ লেয়ার এবং কিউরিং টাইমের উপর সময় নির্ভর করে। বড় বা আর্টিস্টিক ফ্লোরে একটু বেশি সময় লাগতে পারে।`
    }
  },
  {
    en: {
      q: "How do I clean and maintain epoxy flooring?",
      a: `Maintenance is simple. <strong>Sweep regularly</strong>, mop with a <strong>mild pH-neutral cleaner</strong>, and avoid strong acidic chemicals. With basic care, epoxy floors stay glossy, hygienic, and durable for years.`
    },
    bn: {
      q: "ইপক্সি ফ্লোর কীভাবে পরিষ্কার ও রক্ষণাবেক্ষণ করব?",
      a: `রক্ষণাবেক্ষণ খুবই সহজ। <strong>নিয়মিত ঝাড়ু দিন</strong>, <strong>হালকা pH-নিউট্রাল ক্লিনার</strong> দিয়ে মপ করুন, এবং তীব্র অ্যাসিডিক কেমিক্যাল এড়িয়ে চলুন। সামান্য যত্নেই ইপক্সি ফ্লোর বহু বছর চকচকে, স্বাস্থ্যকর ও টেকসই থাকে।`
    }
  }
];

const testimonials = [
  {
    name: "Arpita S.",
    location: "Salt Lake",
    quote:
      "The metallic finish looks like liquid gold. Their team was professional, clean, and on time.",
    rating: 5,
  },
  {
    name: "Ritwik D.",
    location: "Howrah",
    quote:
      "We needed an industrial-grade epoxy for our workshop—strong, no dust, and easy to maintain. Delivered perfectly.",
    rating: 5,
  },
  {
    name: "Nusrat K.",
    location: "New Town",
    quote:
      "3D flooring for our café became the highlight. Customers literally take photos of the floor.",
    rating: 5,
  },
];

const gallery = [
  {
    id: "g1",
    image: customRustGoldGalleryImg,
    title: "Customized high-gloss rust with gold epoxy floor",
    subtitle: "Luxury decorative epoxy flooring for premium Kolkata homes",
    description:
      "A bespoke high-gloss epoxy floor with rust tones and gold detailing, designed for statement dining rooms, villas, and elegant residential interiors across Kolkata and West Bengal.",
    alt: "Customized high gloss rust with gold epoxy floor for a luxury home interior in Kolkata West Bengal",
    imageTitle: "Customized high gloss rust with gold epoxy flooring in Kolkata | Bengal Epoxy",
    location: "Kolkata, West Bengal",
    keywords:
      "customized epoxy flooring Kolkata, high gloss epoxy floor West Bengal, luxury metallic epoxy floor for homes",
  },
  {
    id: "g2",
    image: sandtoneEntranceGalleryImg,
    title: "Sandtone home entrance epoxy floor",
    subtitle: "Soft-textured entry flooring for modern West Bengal residences",
    description:
      "A warm sandtone epoxy floor finish created for home entrances, foyers, and low-maintenance interior thresholds that need elegant style, easy cleaning, and everyday durability in Kolkata and nearby West Bengal projects.",
    alt: "Sandtone home entrance epoxy floor with warm textured finish for a residential property in Kolkata West Bengal",
    imageTitle: "Sandtone home entrance epoxy flooring for Kolkata residences | Bengal Epoxy",
    location: "Salt Lake, Kolkata",
    keywords:
      "sandtone epoxy floor Kolkata, home entrance epoxy flooring West Bengal, residential epoxy flooring near me",
  },
  {
    id: "g3",
    image: industrialKolkataGalleryImg,
    title: "Industrial epoxy flooring Kolkata",
    subtitle: "Heavy-duty seamless flooring for factories, warehouses, and logistics units",
    description:
      "A durable industrial epoxy flooring system for Kolkata warehouses, manufacturing plants, and commercial units that need dust-free performance, easy maintenance, chemical resistance, and a polished professional finish.",
    alt: "Industrial epoxy flooring Kolkata for warehouse and factory floor coating in West Bengal",
    imageTitle: "Industrial epoxy flooring Kolkata for warehouses and factories | Bengal Epoxy",
    location: "Howrah industrial belt, West Bengal",
    keywords:
      "industrial epoxy flooring Kolkata, warehouse epoxy floor coating West Bengal, factory epoxy contractor Kolkata",
  },
  {
    id: "g4",
    image: threeDHighGlossGalleryImg,
    title: "3D high-gloss 5 mm epoxy floor",
    subtitle: "Premium 3D resin art flooring with deep gloss and bold colour",
    description:
      "A vibrant 5 mm 3D high-gloss epoxy floor designed for premium garages, cafés, studios, and creative commercial interiors looking for custom visual impact, protective clear coats, and long-lasting shine in Kolkata and West Bengal.",
    alt: "3D high gloss 5 mm epoxy floor with colourful resin art finish in Kolkata West Bengal",
    imageTitle: "3D high gloss 5 mm epoxy flooring in Kolkata | Bengal Epoxy",
    location: "New Town, Kolkata",
    keywords:
      "3D epoxy flooring Kolkata, high gloss resin floor West Bengal, custom art epoxy flooring Kolkata",
  },
];

const gallerySchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Bengal Epoxy gallery",
  description:
    "Gallery of custom, residential, industrial, and 3D epoxy flooring projects in Kolkata and West Bengal.",
  itemListElement: gallery.map((item, index) => ({
    "@type": "ImageObject",
    position: index + 1,
    name: item.title,
    description: item.description,
    contentUrl: item.image,
    caption: `${item.title} — ${item.location}`,
    keywords: item.keywords,
    representativeOfPage: true,
  })),
};

const partnerLogos = [
  { name: "Ardex Endura", src: ardexEnduraLogo, width: "max-w-[104px]", cardClass: "min-w-[120px] px-4", glow: "rgba(86, 173, 132, 0.32)" },
  { name: "Atul", src: "/logos/atul-india-clean.png", width: "max-w-[104px]", glow: "rgba(168, 174, 186, 0.32)" },
  { name: "Fosroc", src: fosrocLogo, width: "max-w-[132px]", glow: "rgba(230, 84, 70, 0.34)" },
  { name: "MYK Arment", src: "/logos/myk-arment-clean.png", width: "max-w-[132px]", glow: "rgba(186, 108, 255, 0.34)" },
  { name: "Pidilite", src: pidiliteLogo, width: "max-w-[118px]", glow: "rgba(97, 160, 255, 0.32)" },
  { name: "Sika", src: sikaLogo, width: "max-w-[98px]", glow: "rgba(91, 168, 255, 0.3)" },
];

const marqueePartnerLogos = [...partnerLogos, ...partnerLogos];

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function inr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatEstimateValue(n: number) {
  return n <= 0 ? "₹00,000" : inr(n);
}

function SectionTitle(props: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div
        className="be-reveal inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/70 px-3 py-1 text-xs font-semibold tracking-wide text-foreground/80 shadow-xs backdrop-blur"
        data-testid={`tag-${props.eyebrow.replace(/\s+/g, "-").toLowerCase()}`}
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span className="font-bengali">{props.eyebrow}</span>
      </div>
      <h2
        className="be-reveal be-reveal-d1 mt-5 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        data-testid={`heading-${props.title.replace(/\s+/g, "-").toLowerCase()}`}
      >
        {props.title}
      </h2>
      {props.subtitle ? (
        <p
          className="be-reveal be-reveal-d2 mt-3 text-sm text-muted-foreground sm:text-base"
          data-testid={`text-${props.title.replace(/\s+/g, "-").toLowerCase()}-subtitle`}
        >
          {props.subtitle}
        </p>
      ) : null}
    </div>
  );
}

function useParallax() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Use lower stiffness/damping for better performance
  const sx = useSpring(x, { stiffness: 40, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 40, damping: 20, mass: 0.5 });

  useEffect(() => {
    // Only enable parallax on desktop to improve performance
    if (window.innerWidth < 1024) return;
    
    let ticking = false;
    let currentEvent: PointerEvent | null = null;
    
    const updatePosition = () => {
      if (!currentEvent) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const px = (currentEvent.clientX / w - 0.5) * 24;
      const py = (currentEvent.clientY / h - 0.5) * 18;
      x.set(px);
      y.set(py);
      document.documentElement.style.setProperty("--px", `${px.toFixed(2)}px`);
      document.documentElement.style.setProperty("--py", `${py.toFixed(2)}px`);
      ticking = false;
    };
    
    const onMove = (e: PointerEvent) => {
      currentEvent = e;
      if (!ticking) {
        window.requestAnimationFrame(updatePosition);
        ticking = true;
      }
    };
    
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      // Reset variables on cleanup
      document.documentElement.style.removeProperty("--px");
      document.documentElement.style.removeProperty("--py");
    };
  }, [x, y]);

  return { sx, sy };
}

function ScrollSpyNav(props: {
  active: string;
  onJump: (id: string) => void;
}) {
  const [, setLocation] = useLocation();
  const links = [
    { id: "protocol", label: "Process" },
    { id: "services", label: "Services", desktopOnly: true },
    { id: "packages", label: "Packages" },
    { id: "guarantee", label: "Warranty", desktopOnly: true },
    { id: "pricing", label: "Calculator" },
    { id: "gallery", label: "Gallery" },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="sticky top-0 z-50 border-b border-border/70 bg-background/75 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            props.onJump("top");
          }}
          className="group inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold"
          data-testid="button-nav-home"
        >
          <img src={logoImg} alt="Bengal Epoxy Logo" className="h-10 w-10 object-contain" decoding="async" fetchPriority="high" />
          <span className="leading-tight">
            <span className="block font-display text-base tracking-tight">Bengal <span className="text-orange-500">Epoxy</span></span>
            <span className="block text-[11px] text-muted-foreground font-bengali">
              বাংলার প্রিমিয়াম ফ্লোরিং
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-border/70 bg-white/70 p-1 text-xs shadow-xs backdrop-blur sm:flex">
          {links.map((l) => {
            const isActive = props.active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  props.onJump(l.id);
                }}
                className={
                  (l.desktopOnly ? "hidden lg:inline-flex " : "inline-flex ") +
                  "rounded-full px-3 py-2 font-semibold transition " +
                  (isActive
                    ? "bg-foreground text-background"
                    : "text-foreground/80 hover:bg-foreground/5")
                }
                data-testid={`button-nav-${l.id}`}
              >
                {l.label}
              </a>
            );
          })}
          <a
            href="/catalogue"
            onClick={(e) => {
              e.preventDefault();
              setLocation("/catalogue");
            }}
            className="inline-flex rounded-full px-3 py-2 font-semibold text-foreground/80 transition hover:bg-foreground/5"
            data-testid="button-nav-catalogue"
          >
            Catalogue
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              setLocation("/blog");
            }}
            className="inline-flex rounded-full px-3 py-2 font-semibold text-foreground/80 transition hover:bg-foreground/5"
            data-testid="button-nav-blog"
          >
            Blog
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="relative group hidden sm:inline-flex px-5 py-2 rounded-full overflow-hidden transition-all duration-300 hover:scale-105"
            data-testid="link-nav-contact"
            onClick={(e) => {
              e.preventDefault();
              props.onJump("contact");
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-700 opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Glass shine effect */}
            <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>

            <span className="relative z-10 flex items-center text-sm font-semibold text-white drop-shadow-sm">
              Request Quote <ArrowRight className="ml-2 h-4 w-4" />
            </span>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              props.onJump("contact");
            }}
            className="relative inline-flex items-center gap-2 rounded-full overflow-hidden transition-all duration-300 hover:scale-105 group sm:hidden"
            data-testid="button-nav-cta-mobile"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-700 opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Glass shine effect */}
            <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
            
            <span className="relative z-10 flex items-center px-3 py-2 text-xs font-semibold text-white drop-shadow-sm">
              Quote <ArrowRight className="h-4 w-4 ml-1" />
            </span>
          </a>
        </div>
      </div>
    </nav>
  );
}

type ShowcaseCarouselItem = {
  kind: "product" | "service";
  key: string;
  name: string;
  tagline: string;
  short: string;
  usedFor: string[];
  benefits: string[];
  bg: string;
  productIndex?: number;
};

const additionalServicesForCarousel: ShowcaseCarouselItem[] = [
  {
    kind: "service",
    key: "waterproofing",
    name: "Waterproofing & Damp Barrier",
    tagline: "Structural moisture seal • Zero leakage",
    short:
      "Multi-coat elastomeric PU and epoxy vapor-barrier membranes that stop roof seepage, sunken bathroom leaks, and ground-floor dampness before tiling or resin pours.",
    usedFor: ["Terraces & roofs", "Bathrooms", "Basements", "Damp ground slabs"],
    benefits: [
      "Stops capillary dampness",
      "Prevents blistering & peeling",
      "Seals hairline roof cracks",
      "Ready before epoxy or tile",
    ],
    bg: sandtoneEntranceGalleryImg,
  },
  {
    kind: "service",
    key: "esd-flooring",
    name: "Anti-Static (ESD) Flooring",
    tagline: "Static-dissipative • Cleanroom compliant",
    short:
      "Conductive copper-grid grounding paired with static-dissipative epoxy topcoats engineered to safeguard sensitive electronics, server rooms, and cleanrooms.",
    usedFor: ["Server & data rooms", "Electronics plants", "Pharma labs", "Cleanrooms"],
    benefits: [
      "10⁶–10⁹ Ω verified resistance",
      "Copper earthing grid",
      "Seamless dust-free surface",
      "Chemical & abrasion tough",
    ],
    bg: industrialKolkataGalleryImg,
  },
  {
    kind: "service",
    key: "concrete-polishing",
    name: "Concrete Polishing",
    tagline: "Diamond-honed • Zero-peel densification",
    short:
      "Multi-stage planetary diamond grinding with lithium silicate densifiers that harden concrete pores from within into a natural sheen that never peels.",
    usedFor: ["Warehouses", "Basement parking", "Industrial lofts", "Showrooms"],
    benefits: [
      "Never peels or flakes",
      "Lithium-densified slab",
      "Heavy forklift resistant",
      "Dust-free satin lustre",
    ],
    bg: concreteSlabImg,
  },
];

const showcaseCarouselItems: ShowcaseCarouselItem[] = [
  ...products.map((p, idx) => ({
    kind: "product" as const,
    key: p.key,
    name: p.name,
    tagline: p.tagline,
    short: p.short,
    usedFor: p.usedFor,
    benefits: p.benefits,
    bg: p.bg,
    productIndex: idx,
  })),
  ...additionalServicesForCarousel,
];

function ProductCarousel(props: {
  activeIndex: number;
  onChange: (next: number) => void;
  onViewCatalogue: () => void;
  onOpenFullscreen?: (image: ProtectedLightboxImage) => void;
}) {
  const [slideIndex, setSlideIndex] = useState(props.activeIndex);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);

  const totalSlides = showcaseCarouselItems.length;
  const safeSlideIndex = ((slideIndex % totalSlides) + totalSlides) % totalSlides;
  const active = showcaseCarouselItems[safeSlideIndex];

  const selectSlide = (nextIdx: number, dir: 1 | -1 = 1) => {
    const normalized = ((nextIdx % totalSlides) + totalSlides) % totalSlides;
    setDirection(dir);
    setSlideIndex(normalized);
    const chosen = showcaseCarouselItems[normalized];
    if (chosen?.kind === "product" && typeof chosen.productIndex === "number") {
      props.onChange(chosen.productIndex);
    }
  };

  const next = () => selectSlide(safeSlideIndex + 1, 1);
  const prev = () => selectSlide(safeSlideIndex - 1, -1);

  // Sync only if an external control updates activeIndex to a different product
  useEffect(() => {
    const currentItem = showcaseCarouselItems[safeSlideIndex];
    if (currentItem?.kind === "product" && currentItem.productIndex !== props.activeIndex) {
      setDirection(props.activeIndex > (currentItem.productIndex ?? 0) ? 1 : -1);
      setSlideIndex(props.activeIndex);
    }
  }, [props.activeIndex]);

  // Smooth auto-slide switching one by one (pauses while hovering/interacting)
  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      const nextIdx = (safeSlideIndex + 1) % totalSlides;
      setDirection(1);
      setSlideIndex(nextIdx);
      const item = showcaseCarouselItems[nextIdx];
      if (item?.kind === "product" && typeof item.productIndex === "number") {
        props.onChange(item.productIndex);
      }
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [paused, safeSlideIndex, totalSlides, props.onChange]);

  return (
    <div
      className="mt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Card className="be-mandala-border overflow-hidden rounded-3xl border-border/60 bg-white/70 shadow-md backdrop-blur">
        <div className="grid lg:grid-cols-2 min-h-[540px]">

          {/* LEFT: Full image with slide transition & mirror shine */}
          <div
            onClick={() =>
              props.onOpenFullscreen?.({
                src: active.bg,
                alt: active.name,
                title: active.name,
                subtitle: active.tagline,
                badge: active.kind === "service" ? "Epoxy Service" : "Epoxy System",
              })
            }
            onContextMenu={(e) => e.preventDefault()}
            className="group/carousel relative min-h-[300px] lg:min-h-0 cursor-zoom-in select-none overflow-hidden bg-[#140e09]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.key}
                initial={{ opacity: 0.25, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: `url(${active.bg})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
              <div className="be-mirror-shine" />
            </div>
            <div className="pointer-events-none absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[10px] font-semibold text-white/90 backdrop-blur-sm transition group-hover/carousel:bg-black/75">
              <Maximize2 className="h-3 w-3 text-amber-300" />
              <span>Full Screen</span>
            </div>
          </div>

          {/* RIGHT: Product & Service info */}
          <div className="relative flex flex-col p-6 sm:p-8 bg-white/85 backdrop-blur">

            {/* Compact product + services switcher */}
            <div className="flex flex-wrap gap-2 pb-5 border-b border-border/40">
              {showcaseCarouselItems.map((p, idx) => {
                const isActive = idx === safeSlideIndex;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => selectSlide(idx, idx >= safeSlideIndex ? 1 : -1)}
                    className={
                      "rounded-full px-3 py-1 text-xs font-semibold border transition-all " +
                      (isActive
                        ? "border-foreground/30 bg-foreground text-background shadow-sm"
                        : "border-border/60 bg-white/70 text-foreground/60 hover:bg-white hover:text-foreground")
                    }
                    data-testid={`button-product-select-${p.key}`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>

            {/* Animated slide body: Tag + name + description + usage/benefits */}
            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.key}
                  initial={{ opacity: 0, x: direction * 26 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -26 }}
                  transition={{ duration: 0.34, ease: [0.2, 0.8, 0.2, 1] }}
                  className="flex flex-col"
                >
                  <div className="mt-5">
                    <div
                      className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-semibold text-foreground/80 backdrop-blur"
                      data-testid={`tag-product-${active.key}`}
                    >
                      <span className="font-bengali">
                        {active.kind === "service" ? "পরিষেবা" : "পণ্য"}
                      </span>
                      <span className="opacity-80">•</span>
                      <span className="truncate">{active.tagline}</span>
                    </div>
                    <h3
                      className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl text-foreground"
                      data-testid={`heading-product-${active.key}`}
                    >
                      {active.name}
                    </h3>
                    <p
                      className="mt-3 text-sm sm:text-base line-clamp-3 text-muted-foreground"
                      data-testid={`text-product-${active.key}-short`}
                    >
                      {active.short}
                    </p>
                  </div>

                  {/* Where used + Benefits */}
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-border/60 bg-white/55 p-4 backdrop-blur">
                      <div
                        className="text-xs font-semibold text-foreground/70"
                        data-testid={`label-product-${active.key}-usedfor`}
                      >
                        Where it's used
                      </div>
                      <div
                        className="mt-3 flex flex-wrap gap-2"
                        data-testid={`list-product-${active.key}-usedfor`}
                      >
                        {active.usedFor.map((u) => (
                          <span
                            key={u}
                            className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-semibold whitespace-nowrap"
                            data-testid={`chip-usedfor-${active.key}-${u.replace(/\s+/g, "-").toLowerCase()}`}
                          >
                            {u}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-border/60 bg-white/55 p-4 backdrop-blur">
                      <div
                        className="text-xs font-semibold text-foreground/70"
                        data-testid={`label-product-${active.key}-benefits`}
                      >
                        Key benefits
                      </div>
                      <ul
                        className="mt-3 space-y-2"
                        data-testid={`list-product-${active.key}-benefits`}
                      >
                        {active.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-sm">
                            <span className="mt-0.5 shrink-0 grid h-5 w-5 place-items-center rounded-full bg-foreground text-background">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span className="text-foreground/90 leading-tight">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide counter + nav + View catalogue CTA (no price shown) */}
            <div className="mt-6 pt-5 border-t border-border/50 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <span className="rounded-full border border-border/70 bg-white px-2.5 py-0.5 font-mono text-foreground">
                  {String(safeSlideIndex + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
                </span>
                <span>
                  {active.kind === "service" ? "Specialized Service" : "Epoxy System"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous item"
                  className="grid h-10 w-10 place-items-center rounded-full border border-border/70 bg-white/70 shadow-xs backdrop-blur transition hover:bg-white"
                  data-testid="button-product-prev"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next item"
                  className="grid h-10 w-10 place-items-center rounded-full border border-border/70 bg-white/70 shadow-xs backdrop-blur transition hover:bg-white"
                  data-testid="button-product-next"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <Button
                  asChild
                  className="rounded-full flex-1 sm:flex-none"
                  data-testid="button-product-to-catalogue"
                >
                  <a
                    href="/catalogue"
                    onClick={(e) => {
                      e.preventDefault();
                      props.onViewCatalogue();
                    }}
                  >
                    View catalogue <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function IntroScreen({ fading }: { fading: boolean }) {
  return (
    <div
      className={
        "fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-black transition-all duration-[900ms] ease-out " +
        (fading ? "pointer-events-none opacity-0" : "opacity-100")
      }
      data-testid="overlay-intro-screen"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,137,4,0.12),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_28%,transparent_72%,rgba(255,255,255,0.04))]" />
      <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:58px_58px]" />

      <div className="relative flex w-full flex-col gap-2 sm:gap-3">
        {Array.from({ length: 5 }, (_, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div
              key={index}
              className="flex overflow-hidden whitespace-nowrap"
              data-testid={`text-intro-row-${index}`}
            >
              <div
                className="flex text-[14vw] font-semibold uppercase leading-[0.88] tracking-[-0.08em] text-white sm:text-[10vw]"
                style={{
                  animation: `${isLeft ? "bengalIntroScrollLeft" : "bengalIntroScrollRight"} 24s linear infinite`,
                }}
              >
                <span className="pr-[0.12em]">{INTRO_WORDMARK}</span>
                <span className="pr-[0.12em]">{INTRO_WORDMARK}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-8 px-4 text-center sm:bottom-10">
        <div className="text-[11px] font-semibold uppercase tracking-[0.34em] text-white/40" data-testid="text-intro-caption">
          Kolkata • Premium epoxy flooring
        </div>
      </div>
    </div>
  );
}

export default function BengalEpoxyLanding() {
  useParallax();
  const [, setLocation] = useLocation();

  const [activeSection, setActiveSection] = useState("top");
  const [productIndex, setProductIndex] = useState(0);
  const [faqLang, setFaqLang] = useState<"en" | "bn">("en");
  const [currentFaqPage, setCurrentFaqPage] = useState(1);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [roomSize, setRoomSize] = useState<string>("450");
  const [epoxyType, setEpoxyType] = useState<EpoxyKey>("basic");
  const [floorCondition, setFloorCondition] = useState<
    "new" | "good" | "repair"
  >("good");
  const [complexity, setComplexity] = useState<"simple" | "medium" | "high">(
    "medium",
  );
  const [substrate, setSubstrate] = useState<"concrete" | "tiles" | "damp">("concrete");
  const [includeGst, setIncludeGst] = useState<boolean>(false);
  const [hasCalculated, setHasCalculated] = useState(false);
  const [estimateDisplay, setEstimateDisplay] = useState({ min: 0, max: 0 });
  const [estimateAnimationKey, setEstimateAnimationKey] = useState(0);
  const [showIntro, setShowIntro] = useState(false);
  const [introFading, setIntroFading] = useState(false);
  const [showEpoxyLayers, setShowEpoxyLayers] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState<ProtectedLightboxImage | null>(null);
  const [pinnedProtocolStep, setPinnedProtocolStep] = useState<number | null>(null);
  const [protocolPaused, setProtocolPaused] = useState(false);
  const [protocolBeam, setProtocolBeam] = useState<{
    touchingStep: number | null;
    reachedStep: number;
    isFinalPhase: boolean;
    visible: boolean;
  }>({
    touchingStep: null,
    reachedStep: -1,
    isFinalPhase: false,
    visible: false,
  });

  const contactRef = useRef<HTMLDivElement | null>(null);
  const estimateFrameRef = useRef<number | null>(null);
  const layersRef = useRef<HTMLDivElement | null>(null);
  const protocolRef = useRef<HTMLElement | null>(null);
  const protocolCircuitRef = useRef<HTMLDivElement | null>(null);
  const protocolCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const currentProduct = useMemo(
    () => products.find((p) => p.key === epoxyType) ?? products[0],
    [epoxyType],
  );

  const brandSchema = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://bengalepoxy.com";
    const logoUrl = origin ? `${origin}/bengal-epoxy-logo.png` : "/bengal-epoxy-logo.png";
    const heroImageUrl = heroBgDesktop.startsWith("http")
      ? heroBgDesktop
      : `${origin}${heroBgDesktop.startsWith("/") ? "" : "/"}${heroBgDesktop}`;
    const siteUrl = origin || "https://bengalepoxy.com/";

    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
          "@id": `${siteUrl}#organization`,
          name: "Bengal Epoxy",
          url: siteUrl,
          telephone: "+91-97329-90333",
          email: "hello@bengalepoxy.com",
          priceRange: "₹₹",
          logo: {
            "@type": "ImageObject",
            url: logoUrl,
          },
          image: [heroImageUrl, logoUrl],
          description:
            "Premier epoxy flooring contractor across Kolkata, Kharagpur, Medinipur, Jhargram, Bankura, and West Bengal—3mm seamless monocolor, 5mm metallic flow, 5mm marble-inspired, 3D optical (Standard & UV Vinyl), waterproofing, ESD anti-static, and 5mm–6mm industrial resin floors.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Jhargram",
            addressRegion: "West Bengal",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 22.455,
            longitude: 86.9974,
          },
          areaServed: [
            { "@type": "City", name: "Kolkata" },
            { "@type": "City", name: "Kharagpur" },
            { "@type": "City", name: "Medinipur" },
            { "@type": "City", name: "Jhargram" },
            { "@type": "City", name: "Bankura" },
            { "@type": "State", name: "West Bengal" },
          ],
          sameAs: [
            "https://www.instagram.com/bengalepoxy.co/",
            "https://www.facebook.com/BengalEpoxy",
            "https://www.linkedin.com/in/bengal-epoxy/",
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Bengal Epoxy Flooring Systems & Structural Services",
            itemListElement: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Metallic & Flawless Flow Epoxy Flooring" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Monocolor Seamless Epoxy Flooring" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "3D & Marble-Inspired Designer Epoxy Flooring" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "5mm–6mm Industrial Factory & Warehouse Epoxy" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Waterproofing, ESD Anti-Static & Concrete Polishing" } },
            ],
          },
        },
        {
          "@type": "WebSite",
          "@id": `${siteUrl}#website`,
          url: siteUrl,
          name: "Bengal Epoxy",
          publisher: {
            "@id": `${siteUrl}#organization`,
          },
        },
        {
          "@type": "FAQPage",
          "@id": `${siteUrl}#faq`,
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.en.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.en.a.replace(/<[^>]+>/g, ""),
            },
          })),
        },
      ],
    };
  }, []);

  useRouteSeo({
    title: "Bengal Epoxy | Metallic, Seamless & Industrial Epoxy Flooring in Kolkata & West Bengal",
    description:
      "Bengal Epoxy is West Bengal's premier epoxy flooring specialist serving Kolkata, Kharagpur, Medinipur, Jhargram & Bankura—seamless 3mm monocolor, 5mm metallic flow, marble-inspired, 3D optical, waterproofing, ESD anti-static & 5mm–6mm heavy industrial epoxy floors with free site inspections.",
    canonicalPath: "/",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbSchema([{ name: "Home", path: "/" }]),
        {
          "@type": "SiteNavigationElement",
          name: ["Epoxy Catalogue", "Floor Cost Calculator", "Epoxy Flooring Blog", "Book Free Site Visit"],
          url: [
            "https://bengalepoxy.com/catalogue",
            "https://bengalepoxy.com/#pricing",
            "https://bengalepoxy.com/blog",
            "https://bengalepoxy.com/#contact",
          ],
        },
      ],
    },
  });

  const faqItemsPerPage = 5;
  const faqPageSlices = Array.from(
    { length: Math.ceil(faqItems.length / faqItemsPerPage) },
    (_, index) =>
      faqItems.slice(
        index * faqItemsPerPage,
        index * faqItemsPerPage + faqItemsPerPage,
      ),
  );
  const totalFaqPages = faqPageSlices.length;
  const faqStartIndex = (currentFaqPage - 1) * faqItemsPerPage;
  const paginatedFaqItems =
    faqPageSlices[currentFaqPage - 1] ?? faqPageSlices[0];

  const calc = useMemo(() => {
    const area = clamp(parseFloat(roomSize || "0") || 0, 0, 100000);
    const baseMin = currentProduct.priceRange.min;
    const baseMax = currentProduct.priceRange.max;

    const conditionMultiplier =
      floorCondition === "new" ? 1 : floorCondition === "good" ? 1.06 : 1.18;

    const complexityMultiplier =
      complexity === "simple" ? 1 : complexity === "medium" ? 1.12 : 1.28;

    const substrateRate =
      substrate === "concrete" ? 0 : substrate === "tiles" ? 15 : 25;
    const gstRate = includeGst ? 1.18 : 1.0;

    const min = Math.round(
      (area * (baseMin + substrateRate) * conditionMultiplier * complexityMultiplier) * gstRate,
    );
    const max = Math.round(
      (area * (baseMax + substrateRate) * conditionMultiplier * complexityMultiplier) * gstRate,
    );

    return {
      area,
      min,
      max,
      baseMin,
      baseMax,
      conditionMultiplier,
      complexityMultiplier,
      substrateRate,
      gstRate,
      includeGst,
    };
  }, [roomSize, currentProduct, floorCondition, complexity, substrate, includeGst]);

  const handleCalculate = () => {
    if (estimateFrameRef.current) {
      cancelAnimationFrame(estimateFrameRef.current);
    }

    setHasCalculated(true);
    setEstimateAnimationKey((value) => value + 1);
    setEstimateDisplay({ min: 0, max: 0 });

    const targetMin = calc.area > 0 ? calc.min : 0;
    const targetMax = calc.area > 0 ? calc.max : 0;
    const duration = 950;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setEstimateDisplay({
        min: Math.round(targetMin * eased),
        max: Math.round(targetMax * eased),
      });

      if (progress < 1) {
        estimateFrameRef.current = requestAnimationFrame(tick);
      }
    };

    estimateFrameRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (hasCalculated) {
      setEstimateDisplay({ min: calc.min, max: calc.max });
    }
  }, [calc, hasCalculated]);

  useEffect(() => {
    return () => {
      if (estimateFrameRef.current) {
        cancelAnimationFrame(estimateFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const hasSeenIntro = window.localStorage.getItem(INTRO_STORAGE_KEY) === "true";

    if (hasSeenIntro) {
      return;
    }

    setShowIntro(true);
    document.body.style.overflow = "hidden";

    const fadeTimer = window.setTimeout(() => {
      setIntroFading(true);
    }, 1200);

    const hideTimer = window.setTimeout(() => {
      setShowIntro(false);
      setIntroFading(false);
      window.localStorage.setItem(INTRO_STORAGE_KEY, "true");
      document.body.style.overflow = "";
    }, 1800);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const ids = ["protocol", "services", "packages", "gallery", "locations", "guarantee", "pricing", "contact"];
    
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Point of intersection is 30% down the screen
          const triggerPoint = window.innerHeight * 0.3;
          const scrollPosition = window.scrollY + triggerPoint;
          
          let currentSection = "top";
          
          // Top of page
          if (window.scrollY < 100) {
            setActiveSection("top");
            ticking = false;
            return;
          }

          // Find the current section
          for (const id of ids) {
            const element = document.getElementById(id);
            if (element) {
              const rect = element.getBoundingClientRect();
              const elementTop = rect.top + window.scrollY;
              
              if (scrollPosition >= elementTop) {
                currentSection = id;
              }
            }
          }
          
          // Bottom of page detection
          if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
            currentSection = "contact";
          }
          
          setActiveSection(currentSection);
          ticking = false;
        });
        
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on mount
    setTimeout(handleScroll, 100);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (showEpoxyLayers || !layersRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowEpoxyLayers(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(layersRef.current);

    return () => observer.disconnect();
  }, [showEpoxyLayers]);

  // Bharsha-inspired cursor spotlight (.be-fx) & scroll reveal (.be-reveal)
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.(".be-fx") as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const revealEls = Array.from(document.querySelectorAll(".be-reveal"));
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-in"));
      return () => window.removeEventListener("pointermove", onPointerMove);
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      revealObserver.disconnect();
    };
  }, []);

  const jump = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen overflow-x-clip">
      {showIntro ? <IntroScreen fading={introFading} /> : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brandSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <div id="top" />
      <ScrollSpyNav active={activeSection} onJump={jump} />
      <header className="relative overflow-hidden">
        <picture className="pointer-events-none absolute inset-0 block h-full w-full">
          <source media="(min-width: 768px)" srcSet={heroBgDesktop} />
          <img
            src={heroBgMobile}
            alt="Seamless high-gloss ocean blue metallic epoxy flooring installed in a luxury Kolkata home by Bengal Epoxy"
            title="Luxury Metallic & Monocolor Epoxy Flooring in Kolkata | Bengal Epoxy"
            className="h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </picture>

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/36 to-black/62" />

        {/* Bharsha-inspired Ambient Right-Side Saffron Disc & Bottom-Left Dot Matrix */}
        <div
          className="pointer-events-none absolute -right-48 -top-44 h-[760px] w-[760px] rounded-full opacity-45 blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(255,187,2,0.36) 0%, rgba(224,106,18,0.28) 45%, transparent 72%)",
          }}
        />
        <div
          className="pointer-events-none absolute -left-16 bottom-6 h-80 w-80 opacity-35"
          style={{
            backgroundImage: "radial-gradient(rgba(255,187,2,0.55) 1.5px, transparent 2px)",
            backgroundSize: "18px 18px",
            maskImage: "radial-gradient(circle, #000 25%, transparent 72%)",
            WebkitMaskImage: "radial-gradient(circle, #000 25%, transparent 72%)",
          }}
        />

        <motion.div
          className="pointer-events-none absolute -top-20 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl hidden"
          style={{
            background:
              "conic-gradient(from 180deg, hsl(6 78% 45% / .35), hsl(48 90% 55% / .28), hsl(222 35% 12% / .12), hsl(42 92% 45% / .22))",
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-32 pt-20 sm:px-6 sm:pb-40 sm:pt-32">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div className="text-center lg:text-left">
              <div
                className="be-rise be-rise-1 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3.5 py-1 text-xs font-semibold shadow-xs backdrop-blur text-white/95"
                data-testid="tag-hero-eyebrow"
              >
                <span className="font-bengali">বাংলা ঐতিহ্য</span>
                <span className="opacity-60">×</span>
                <span>Modern luxury epoxy</span>
              </div>

              <h1
                className="be-rise be-rise-2 mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl text-white drop-shadow-lg"
                data-testid="heading-hero"
              >
                Floors that feel
                <span className="bg-gradient-to-r from-yellow-200 via-white to-emerald-200 bg-clip-text text-transparent drop-shadow-lg"> crafted</span> — glossy,
                durable, distinctly Bengal.
              </h1>

              <p
                className="be-rise be-rise-3 mt-5 mx-auto lg:mx-0 max-w-xl text-sm text-white/85 sm:text-base drop-shadow"
                data-testid="text-hero-subtitle"
              >Bengal Epoxy brings a premium epoxy flooring experience—metallic swirls, 3D prints, flex durability, and industrial strength—wrapped in subtle Bengali artistry.</p>

              <div className="be-rise be-rise-4 mt-7 flex flex-col gap-3 sm:flex-row sm:items-center justify-center lg:justify-start">
                <GlassmorphismButton href="#pricing" onClick={() => jump("pricing")} testid="button-hero-calc" />
                <a
                  href="/catalogue"
                  onClick={(e) => {
                    e.preventDefault();
                    setLocation("/catalogue");
                  }}
                  className="be-pulse-cta-orange group relative inline-flex h-11 items-center justify-center rounded-full border border-orange-300/65 bg-gradient-to-br from-[#E06A12] via-[#ff6b1a] to-[#CC5406] px-8 text-sm font-semibold text-white shadow-[0_18px_36px_-16px_rgba(204,84,6,0.82)] transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-0.5 hover:from-[#CC5406] hover:via-[#b84a05] hover:to-[#A84305] hover:shadow-[0_22px_44px_-16px_rgba(204,84,6,0.92)] active:scale-[0.98]"
                  data-testid="button-hero-catalogue"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>Open Catalogue</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:translate-x-1" />
                  </span>
                </a>
              </div>

              <div className="be-rise be-rise-5 mt-9 grid gap-3 grid-cols-1 sm:grid-cols-3">
                {[
                  { k: "finish", t: "Glossy finishes", s: "Epoxy depth & shine" },
                  { k: "prep", t: "Prep-first", s: "Long-lasting bond" },
                  { k: "local", t: "Bengal touch", s: "Alpona-inspired details" },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="be-fx be-alpona rounded-2xl border border-white/30 bg-white/10 p-4 shadow-xs backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-orange-200/50"
                    data-testid={`card-hero-metric-${x.k}`}
                  >
                    <div
                      className="relative z-10 text-sm font-semibold text-white"
                      data-testid={`text-hero-metric-${x.k}-title`}
                    >
                      {x.t}
                    </div>
                    <div
                      className="relative z-10 mt-1 text-xs text-white/75"
                      data-testid={`text-hero-metric-${x.k}-subtitle`}
                    >
                      {x.s}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative pt-12 lg:pt-0">
              <Suspense
                fallback={
                  <div className="mx-auto aspect-[4/3] w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.45)] backdrop-blur" />
                }
              >
                <HeroCard3D />
              </Suspense>
            </div>
          </div>
        </div>
      </header>

      <main className="relative">
        <div className="relative z-20 mx-auto -mb-6 max-w-6xl px-4 pt-4 sm:-mb-8 sm:px-6 sm:pt-5 lg:-mb-10">
          <div
            className="relative px-1 py-3 sm:px-2"
            data-testid="section-partner-logos-shell"
          >
            <div
              className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.34em] text-[#8b7662]"
              data-testid="text-partner-logos-label"
            >
              Trusted material brands
            </div>
            <div className="relative overflow-hidden rounded-[36px]" data-testid="section-partner-logos-marquee">
              <div className="pointer-events-none absolute -left-10 inset-y-1 z-10 w-36 rounded-full bg-[linear-gradient(90deg,rgba(246,241,234,0.99)_0%,rgba(246,241,234,0.94)_38%,rgba(246,241,234,0.72)_68%,transparent_100%)] blur-2xl" />
              <div className="pointer-events-none absolute -right-10 inset-y-1 z-10 w-36 rounded-full bg-[linear-gradient(270deg,rgba(246,241,234,0.99)_0%,rgba(246,241,234,0.94)_38%,rgba(246,241,234,0.72)_68%,transparent_100%)] blur-2xl" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-16 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25 blur-3xl" />
              <div
                className="relative flex w-max items-center gap-4 py-2 sm:gap-5"
                style={{ animation: "be-logo-marquee 26s linear infinite" }}
              >
                {marqueePartnerLogos.map((logo, index) => (
                  <div
                    key={`${logo.name}-${index}`}
                    className={`relative flex h-[72px] min-w-[132px] items-center justify-center rounded-[26px] border border-white/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.58),rgba(255,255,255,0.4))] px-5 shadow-[0_8px_22px_rgba(175,140,102,0.10),inset_0_1px_0_rgba(255,255,255,0.86)] backdrop-blur-md ${logo.cardClass ?? ""}`}
                    data-testid={`card-partner-logo-${index}`}
                  >
                    <div
                      className="pointer-events-none absolute inset-x-2 inset-y-1 rounded-full blur-3xl"
                      style={{
                        background: `radial-gradient(circle, ${logo.glow} 0%, transparent 78%)`,
                        animation: "be-logo-center-glow 26s linear infinite",
                        animationDelay: `-${(index * 26) / marqueePartnerLogos.length}s`,
                      }}
                    />
                    <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/95 to-transparent" />
                    <img
                      src={logo.src}
                      alt={`${logo.name} logo`}
                      className={`relative max-h-10 w-auto object-contain ${logo.width}`}
                      data-testid={`img-partner-logo-${index}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* The Bengal Standard: 7-Step Surface Preparation Protocol (Ephemeral Magic Wand Tracer) */}
        <section
          ref={protocolRef}
          id="protocol"
          className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
          onMouseLeave={() => {
            setProtocolPaused(false);
            setPinnedProtocolStep(null);
          }}
        >
          <SectionTitle
            eyebrow="প্রস্তুতি প্রণালী • Surface Engineering"
            title="The Bengal Standard: 7-Step Surface Protocol"
            subtitle="Why 80% of cheap epoxy floors fail in West Bengal: skipping moisture testing and diamond grinding. Here is our rigorous on-site preparation protocol before any resin is poured."
          />

          <div ref={protocolCircuitRef} className="relative mt-10">
            <ProtocolMagicBeam
              containerRef={protocolCircuitRef}
              cardRefs={protocolCardRefs}
              stepCount={surfaceProtocolSteps.length}
              paused={protocolPaused}
              pinnedStep={pinnedProtocolStep}
              onProgressUpdate={setProtocolBeam}
            />

            {/* Row 1 (Steps 01–04) */}
            <div className="be-reveal relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {surfaceProtocolSteps.slice(0, 4).map((s, idx) => {
                const isTouching =
                  (protocolPaused && pinnedProtocolStep === idx) ||
                  (!protocolPaused && protocolBeam.visible && protocolBeam.touchingStep === idx);
                const isPassed =
                  !protocolPaused && protocolBeam.visible && idx < protocolBeam.reachedStep;
                const isFinalHighlight = protocolBeam.visible && protocolBeam.isFinalPhase;

                return (
                  <div
                    key={s.step}
                    ref={(el) => {
                      protocolCardRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => {
                      setProtocolPaused(true);
                      setPinnedProtocolStep(idx);
                    }}
                    onClick={() => {
                      setProtocolPaused(true);
                      setPinnedProtocolStep(idx);
                    }}
                    className={
                      "be-fx group cursor-pointer relative rounded-3xl border bg-white/90 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 " +
                      (isFinalHighlight
                        ? "border-amber-300/85 shadow-[0_14px_30px_-18px_rgba(255,187,2,0.34)]"
                        : isTouching
                          ? "border-amber-400/90 shadow-[0_20px_42px_-18px_rgba(255,140,47,0.48)] -translate-y-1.5 scale-[1.015]"
                          : isPassed
                            ? "border-orange-300/75 shadow-sm"
                            : "border-border/60 shadow-xs hover:border-orange-300/60")
                    }
                    data-testid={`card-protocol-step-${idx}`}
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg font-bold transition-all duration-300 ${
                          isFinalHighlight
                            ? "bg-amber-100 text-amber-800"
                            : isTouching
                              ? "scale-110 -rotate-6 bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-[0_8px_20px_rgba(255,140,47,0.4)]"
                              : isPassed
                                ? "bg-orange-100 text-orange-700"
                                : "bg-orange-500/10 text-orange-600 group-hover:scale-105 group-hover:-rotate-6"
                        }`}
                      >
                        {s.step}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                          isFinalHighlight
                            ? "bg-amber-100/90 text-amber-900"
                            : "bg-orange-100/85 text-orange-800"
                        }`}
                      >
                        {s.badge}
                      </span>
                    </div>
                    <div className="relative z-10 mt-3">
                      <div className="text-xs font-semibold text-muted-foreground font-bengali">
                        {s.titleBn}
                      </div>
                      <h4 className="font-display text-base font-bold text-foreground">
                        {s.title}
                      </h4>
                      <p className="mt-2 text-xs leading-5 text-muted-foreground">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Row 2 (Steps 05–07) */}
            <div className="be-reveal relative z-10 mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {surfaceProtocolSteps.slice(4).map((s, sliceIdx) => {
                const idx = sliceIdx + 4;
                const isTouching =
                  (protocolPaused && pinnedProtocolStep === idx) ||
                  (!protocolPaused && protocolBeam.visible && protocolBeam.touchingStep === idx);
                const isPassed =
                  !protocolPaused && protocolBeam.visible && idx < protocolBeam.reachedStep;
                const isStep7Signature =
                  idx === 6 &&
                  ((protocolBeam.visible && protocolBeam.isFinalPhase) ||
                    (protocolPaused && pinnedProtocolStep === 6));
                const isFinalHighlight = protocolBeam.visible && protocolBeam.isFinalPhase;

                if (idx === 6) {
                  return (
                    <div
                      key={s.step}
                      ref={(el) => {
                        protocolCardRefs.current[idx] = el;
                      }}
                      onMouseEnter={() => {
                        setProtocolPaused(true);
                        setPinnedProtocolStep(idx);
                      }}
                      onClick={() => {
                        setProtocolPaused(true);
                        setPinnedProtocolStep(idx);
                      }}
                      className={
                        "group cursor-pointer relative rounded-3xl transition-all duration-500 hover:-translate-y-1 sm:col-span-2 lg:col-span-2 " +
                        (isStep7Signature
                          ? "be-conic-glow -translate-y-1.5 scale-[1.012] shadow-[0_26px_60px_-16px_rgba(255,140,47,0.45)]"
                          : "border border-orange-200/80 shadow-sm hover:border-amber-400/70")
                      }
                      data-testid={`card-protocol-step-${idx}`}
                    >
                      <div
                        className={
                          "relative overflow-hidden rounded-[calc(1.5rem-2px)] p-5 transition-all duration-500 " +
                          (isStep7Signature
                            ? "bg-gradient-to-br from-[#1f1209] via-[#140e09] to-[#27160b] text-white"
                            : "bg-gradient-to-br from-white/95 via-orange-50/50 to-amber-50/35 text-foreground backdrop-blur")
                        }
                      >
                        {/* Liquid-gold specular reflection swirl when Step 07 cures */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                            isStep7Signature ? "opacity-100" : "opacity-0"
                          }`}
                          style={{
                            background:
                              "radial-gradient(ellipse at 85% 12%, rgba(255,187,2,0.22), transparent 52%), radial-gradient(ellipse at 12% 92%, rgba(255,107,26,0.2), transparent 52%)",
                          }}
                        />

                        <div className="relative z-10 flex items-center justify-between">
                          <span
                            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg font-bold transition-all duration-500 ${
                              isStep7Signature
                                ? "scale-110 -rotate-3 bg-gradient-to-br from-[#ffe066] via-[#ffbb02] to-[#e06a12] text-[#140e09] shadow-[0_8px_24px_rgba(255,187,2,0.55)]"
                                : "bg-orange-500/10 text-orange-600 group-hover:scale-105 group-hover:-rotate-6"
                            }`}
                          >
                            {s.step}
                          </span>
                          <span
                            className={`rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider transition-all duration-500 ${
                              isStep7Signature
                                ? "bg-amber-400/15 text-amber-200 ring-1 ring-amber-400/45 shadow-[0_0_16px_rgba(255,187,2,0.25)]"
                                : "bg-orange-100/85 text-orange-800"
                            }`}
                          >
                            {isStep7Signature ? "Mirror-Cured • Handover Ready" : s.badge}
                          </span>
                        </div>

                        <div className="relative z-10 mt-3">
                          <div
                            className={`text-xs font-semibold font-bengali transition-colors duration-300 ${
                              isStep7Signature ? "text-orange-200/80" : "text-muted-foreground"
                            }`}
                          >
                            {s.titleBn}
                          </div>
                          <h4
                            className={`font-display text-base font-bold transition-colors duration-300 ${
                              isStep7Signature ? "text-white" : "text-foreground"
                            }`}
                          >
                            {s.title}
                          </h4>
                          <p
                            className={`mt-2 text-xs leading-5 transition-colors duration-300 ${
                              isStep7Signature ? "text-orange-100/75" : "text-muted-foreground"
                            }`}
                          >
                            {s.desc}
                          </p>

                          <div
                            className={`mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3 transition-colors duration-300 ${
                              isStep7Signature ? "border-amber-400/20" : "border-orange-200/70"
                            }`}
                          >
                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors duration-300 ${
                                isStep7Signature ? "text-amber-300" : "text-orange-700"
                              }`}
                            >
                              <Sparkles className="h-4 w-4" />
                              {isStep7Signature
                                ? "Obsidian Mirror Sealed — Ready for Your Space"
                                : "7-Step Quality Signed Off"}
                            </span>
                            <a
                              href="/catalogue"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setLocation("/catalogue");
                              }}
                              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300 ${
                                isStep7Signature
                                  ? "bg-gradient-to-r from-[#ffe066] via-[#ffbb02] to-[#ff8c2f] text-[#140e09] shadow-[0_8px_22px_rgba(255,187,2,0.4)] hover:brightness-105"
                                  : "bg-gradient-to-r from-[#ff7a1a] to-[#ff6b1a] text-white shadow-sm hover:brightness-105"
                              }`}
                              data-testid="button-protocol-catalogue"
                            >
                              <span>Explore Catalogue</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={s.step}
                    ref={(el) => {
                      protocolCardRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => {
                      setProtocolPaused(true);
                      setPinnedProtocolStep(idx);
                    }}
                    onClick={() => {
                      setProtocolPaused(true);
                      setPinnedProtocolStep(idx);
                    }}
                    className={
                      "be-fx group cursor-pointer relative rounded-3xl border bg-white/90 p-5 backdrop-blur transition-all duration-500 hover:-translate-y-1 " +
                      (isFinalHighlight
                        ? "border-amber-300/85 shadow-[0_14px_30px_-18px_rgba(255,187,2,0.34)]"
                        : isTouching
                          ? "border-amber-400/90 shadow-[0_20px_42px_-18px_rgba(255,140,47,0.48)] -translate-y-1.5 scale-[1.015]"
                          : isPassed
                            ? "border-orange-300/75 shadow-sm"
                            : "border-border/60 shadow-xs hover:border-orange-300/60")
                    }
                    data-testid={`card-protocol-step-${idx}`}
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg font-bold transition-all duration-300 ${
                          isFinalHighlight
                            ? "bg-amber-100 text-amber-800"
                            : isTouching
                              ? "scale-110 -rotate-6 bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-[0_8px_20px_rgba(255,140,47,0.4)]"
                              : isPassed
                                ? "bg-orange-100 text-orange-700"
                                : "bg-orange-500/10 text-orange-600 group-hover:scale-105 group-hover:-rotate-6"
                        }`}
                      >
                        {s.step}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                          isFinalHighlight
                            ? "bg-amber-100/90 text-amber-900"
                            : "bg-orange-100/85 text-orange-800"
                        }`}
                      >
                        {s.badge}
                      </span>
                    </div>
                    <div className="relative z-10 mt-3">
                      <div className="text-xs font-semibold text-muted-foreground font-bengali">
                        {s.titleBn}
                      </div>
                      <h4 className="font-display text-base font-bold text-foreground">
                        {s.title}
                      </h4>
                      <p className="mt-2 text-xs leading-5 text-muted-foreground">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="be-reveal mt-8 rounded-2xl border border-orange-200 bg-orange-50/70 p-4 text-center shadow-xs sm:p-5">
            <p className="text-xs sm:text-sm font-medium text-orange-950">
              ⚡ <strong>Our Guarantee to You:</strong> We will never pour epoxy over damp or unprepared concrete. If your slab moisture exceeds safe limits, we provide moisture-barrier remediation first.
            </p>
          </div>
        </section>

        <div ref={layersRef}>
          {showEpoxyLayers ? (
            <Suspense
              fallback={
                <div className="bg-background px-4 py-20 sm:px-6">
                  <div className="mx-auto h-[420px] w-full max-w-6xl rounded-[2rem] border border-border/60 bg-muted/30" />
                </div>
              }
            >
              <EpoxyLayers />
            </Suspense>
          ) : (
            <div className="bg-background px-4 py-20 sm:px-6">
              <div className="mx-auto h-[420px] w-full max-w-6xl rounded-[2rem] border border-border/60 bg-muted/30" />
            </div>
          )}
        </div>
        <section
          id="services"
          className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <SectionTitle
            eyebrow="সেবা • Services"
            title="Epoxy finishes & services, one by one"
            subtitle="Auto-slides through our epoxy systems and structural services—compare usage and benefits, then explore the full catalogue."
          />

          <div className="be-reveal">
            <ProductCarousel
              activeIndex={productIndex}
              onChange={setProductIndex}
              onViewCatalogue={() => setLocation("/catalogue")}
              onOpenFullscreen={setFullscreenImage}
            />
          </div>
        </section>

        {/* Dedicated Choose Your Package Section (Own Style & Animation) */}
        <section
          id="packages"
          className="relative overflow-hidden border-y border-orange-900/15 bg-[linear-gradient(180deg,#160f0a_0%,#21150d_55%,#140d08_100%)] py-16 text-[#f7efe7] sm:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(640px 360px at 18% 15%, rgba(255,187,2,0.09), transparent 65%)," +
                "radial-gradient(640px 360px at 84% 85%, rgba(224,106,18,0.12), transparent 65%)",
            }}
          />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="be-reveal mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-400/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="font-bengali">প্যাকেজ নির্বাচন • Choose Your Package</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                3 Execution Tiers for {products[productIndex]?.name}
              </h2>
              <p className="mt-3 text-sm text-white/70 sm:text-base">
                Pick a flooring system below to inspect its Essential, Signature, and Royal build
                specifications with transparent per-sq-ft rates.
              </p>
            </div>

            {/* Interactive System Switcher Pills */}
            <div className="be-reveal mt-8 flex flex-wrap items-center justify-center gap-2">
              {products.map((p, idx) => {
                const isSelected = idx === productIndex;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setProductIndex(idx)}
                    className={
                      "rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 " +
                      (isSelected
                        ? "bg-gradient-to-r from-[#ff7a1a] to-[#e06a12] text-white shadow-[0_8px_24px_-6px_rgba(255,122,26,0.55)]"
                        : "border border-white/15 bg-white/6 text-white/75 hover:border-amber-300/40 hover:bg-white/12 hover:text-white")
                    }
                    data-testid={`button-package-system-${p.key}`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>

            {/* Animated 3-Tier Cards */}
            {(() => {
              const activePkgProduct = products[productIndex] ?? products[0];
              return (
                <motion.div
                  key={activePkgProduct.key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-10 grid gap-6 md:grid-cols-3"
                >
                  {activePkgProduct.tiers.map((tier, tierIdx) => {
                    const isPopular = tier.isPopular;
                    const whatsappMsg = encodeURIComponent(
                      `Hi Bengal Epoxy, I would like to book the ${tier.name} (₹${tier.price}/sq ft) for ${activePkgProduct.name}. Please arrange a free site inspection and show me physical sample boards.`
                    );

                    const innerCard = (
                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: tierIdx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={
                          "be-fx relative flex h-full flex-col justify-between rounded-[1.5rem] p-6 sm:p-7 transition-all duration-300 " +
                          (isPopular
                            ? "bg-[#22160d] text-white"
                            : "border border-white/12 bg-white/[0.04] text-white hover:-translate-y-1 hover:border-amber-300/35 hover:bg-white/[0.07]")
                        }
                        data-testid={`card-tier-${activePkgProduct.key}-${tier.id}`}
                      >
                        {isPopular && (
                          <div className="mb-4 inline-flex w-max items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-300 to-orange-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#3c1604]">
                            ✦ Signature • Most Popular
                          </div>
                        )}

                        <div className="relative z-10">
                          <div className="flex items-center justify-between">
                            <span className="rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 text-xs font-semibold text-amber-200 font-bengali">
                              {tier.nameBn}
                            </span>
                            <span className="text-xs font-bold text-orange-300">
                              {tier.thickness}
                            </span>
                          </div>

                          <div className="mt-3 font-display text-xl font-bold text-white leading-snug">
                            {tier.name}
                          </div>
                          <div className="mt-1 text-xs text-white/65">
                            {tier.tagline}
                          </div>

                          <div className="mt-5 flex items-baseline gap-1.5 border-b border-white/10 pb-4">
                            <span className="font-display text-4xl font-extrabold text-amber-300">
                              ₹{tier.price}
                            </span>
                            <span className="text-xs font-medium text-white/60">/ sq ft</span>
                          </div>

                          {tier.highlight && (
                            <div className="mt-3 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 text-[11px] font-semibold text-amber-200">
                              {tier.highlight}
                            </div>
                          )}

                          <ul className="mt-4 space-y-2.5 text-xs text-white/80">
                            <li className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
                              <span><strong>Prep:</strong> {tier.prep}</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
                              <span><strong>Topcoat:</strong> {tier.topcoat}</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
                              <span><strong>Warranty:</strong> <span className="font-semibold text-white">{tier.warranty}</span></span>
                            </li>
                          </ul>
                        </div>

                        <div className="relative z-10 mt-6 border-t border-white/10 pt-4">
                          <a
                            href={`https://wa.me/919732990333?text=${whatsappMsg}`}
                            target="_blank"
                            rel="noreferrer"
                            className="block w-full"
                          >
                            <Button
                              className={
                                "w-full rounded-full text-xs font-semibold h-10 transition-all " +
                                (isPopular
                                  ? "be-shimmer bg-gradient-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] text-white shadow-md hover:brightness-105 border-0"
                                  : "border border-white/25 bg-white/10 text-white hover:bg-white/20")
                              }
                              data-testid={`button-tier-select-${activePkgProduct.key}-${tier.id}`}
                            >
                              {isPopular ? "Choose Signature Plan" : `Select ${tier.name}`}
                            </Button>
                          </a>
                        </div>
                      </motion.div>
                    );

                    if (isPopular) {
                      return (
                        <div key={tier.id} className="be-conic-glow rounded-[1.6rem] md:-translate-y-1.5">
                          {innerCard}
                        </div>
                      );
                    }
                    return <div key={tier.id}>{innerCard}</div>;
                  })}
                </motion.div>
              );
            })()}
          </div>
        </section>

        <section id="gallery" className="relative overflow-hidden py-16 sm:py-20">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(900px 520px at 10% 20%, hsl(42 92% 45% / .12), transparent 60%)," +
                "radial-gradient(900px 520px at 90% 10%, hsl(6 78% 45% / .10), transparent 62%)," +
                "linear-gradient(180deg, hsl(22 38% 97%), hsl(22 30% 95%))",
            }}
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle
              eyebrow="কাজের নমুনা • Gallery"
              title="Recent work, glossy stories"
              subtitle="A curated look at our recent flooring work across homes, shops, and industrial spaces in Kolkata and West Bengal."
            />

            <div className="be-reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {gallery.map((g) => (
                <article
                  key={g.id}
                  className="be-fx be-stat-bar be-alpona group relative overflow-hidden rounded-3xl border border-border/60 bg-white/75 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-[0_18px_36px_-24px_rgba(255,187,2,0.35)]"
                  data-testid={`card-gallery-${g.id}`}
                >
                  <div
                    onClick={() =>
                      setFullscreenImage({
                        src: g.image,
                        alt: g.alt,
                        title: g.title,
                        subtitle: `${g.subtitle} • ${g.location}`,
                        badge: "Project Showcase",
                      })
                    }
                    onContextMenu={(e) => e.preventDefault()}
                    className="relative cursor-zoom-in select-none overflow-hidden"
                  >
                    <img
                      src={g.image}
                      alt={g.alt}
                      title={g.imageTitle}
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                      style={{ WebkitUserDrag: "none", WebkitTouchCallout: "none", userSelect: "none" } as React.CSSProperties}
                      className="pointer-events-none h-56 w-full select-none object-cover transition duration-500 group-hover:scale-[1.04] sm:h-52"
                      data-testid={`img-gallery-${g.id}`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140b06]/75 via-[#140b06]/10 to-transparent opacity-80" />
                    <div className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/50 px-2.5 py-1 text-[10px] font-semibold text-white/90 opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3 text-amber-300" />
                      <span>Full Screen</span>
                    </div>
                    <div className="pointer-events-none absolute bottom-3 left-3 inline-flex rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur"
                      data-testid={`text-gallery-${g.id}-location`}>
                      {g.location}
                    </div>
                  </div>
                  <div className="space-y-3 p-4">
                    <div
                      className="text-sm font-semibold leading-6 text-foreground"
                      data-testid={`text-gallery-${g.id}-title`}
                    >
                      {g.title}
                    </div>
                    <div
                      className="text-xs font-medium text-orange-600"
                      data-testid={`text-gallery-${g.id}-subtitle`}
                    >
                      {g.subtitle}
                    </div>
                    <p
                      className="text-xs leading-6 text-muted-foreground"
                      data-testid={`text-gallery-${g.id}-description`}
                    >
                      {g.description}
                    </p>
                    <div
                      className="rounded-2xl border border-orange-100 bg-orange-50/70 px-3 py-2 text-[11px] leading-5 text-[#6b3410]"
                      data-testid={`text-gallery-${g.id}-keywords`}
                    >
                      {g.keywords}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="locations" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionTitle
            eyebrow="অবস্থান • Locations"
            title="Where we serve"
            subtitle="Expanding our premium epoxy flooring services across Kolkata, Kharagpur, Medinipur, Jhargram, and Bankura."
          />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {["Kolkata", "Kharagpur", "Medinipur", "Jhargram", "Bankura"].map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-xs"
              >
                <MapPin className="h-3.5 w-3.5 text-orange-600" />
                {city}
              </span>
            ))}
          </div>
          <div className="be-reveal relative mt-10">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="overflow-hidden rounded-2xl border-2 border-white shadow-xl sm:rounded-[2rem] sm:border-4 sm:shadow-2xl"
            >
              <img 
                src={serviceLocationsImg} 
                alt="Our Service Locations Across West Bengal" 
                className="aspect-[5/3] h-full w-full object-cover sm:aspect-auto"
                data-testid="img-service-locations"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
            <motion.div
              animate={{ scaleX: [0.92, 0.84, 0.92], opacity: [0.28, 0.16, 0.28] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mt-3 h-4 w-3/4 rounded-full bg-[#3b1c08]/35 blur-md"
              aria-hidden="true"
            />
          </div>
        </section>

        <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionTitle
            eyebrow="রিভিউ • Testimonials"
            title="Loved for finish & professionalism"
            subtitle="A few words from customers who wanted premium floors with a clean, trusted experience."
          />

          <div className="be-reveal mt-10 grid gap-4 lg:grid-cols-3">
            {testimonials.map((t, idx) => (
              <Card
                key={t.name}
                className="be-fx be-mandala-border rounded-3xl border-border/60 bg-white/75 p-6 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-[0_18px_36px_-24px_rgba(255,187,2,0.32)]"
                data-testid={`card-testimonial-${idx}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div
                      className="font-semibold"
                      data-testid={`text-testimonial-${idx}-name`}
                    >
                      {t.name}
                    </div>
                    <div
                      className="mt-1 flex items-center gap-2 text-xs text-muted-foreground"
                      data-testid={`text-testimonial-${idx}-location`}
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      {t.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-1" aria-hidden>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className={
                          "h-4 w-4 " +
                          (s < t.rating
                            ? "fill-secondary text-secondary"
                            : "text-muted")
                        }
                      />
                    ))}
                  </div>
                </div>
                <p
                  className="mt-4 text-sm text-foreground/85"
                  data-testid={`text-testimonial-${idx}-quote`}
                >
                  <Quote className="mr-2 inline h-4 w-4 opacity-60" />
                  {t.quote}
                </p>
              </Card>
            ))}
          </div>

          <TrustpilotReviewCollector />
        </section>

        {/* Tiered Written Guarantee Matrix */}
        <section id="guarantee" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionTitle
            eyebrow="লিখিত গ্যারান্টি • Written Guarantee"
            title="Backed by our signed written warranty"
            subtitle="Every Bengal Epoxy installation comes with an official, legal warranty certificate. Real contractor accountability across Kolkata and West Bengal."
          />

          <div className="be-reveal mt-10 grid gap-6 md:grid-cols-3">
            {guaranteeTiers.map((g, idx) => {
              const cardContent = (
                <Card
                  className={
                    "be-fx relative overflow-hidden rounded-3xl p-6 sm:p-8 backdrop-blur transition duration-300 " +
                    (g.highlight
                      ? "border-0 bg-white shadow-xl"
                      : "be-stat-bar border-border/60 bg-white/75 shadow-sm hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-[0_18px_36px_-24px_rgba(255,187,2,0.32)]")
                  }
                  data-testid={`card-guarantee-tier-${idx}`}
                >
                  {g.badge && (
                    <div className="absolute top-0 right-0 rounded-bl-2xl bg-gradient-to-r from-[#ffbb02] to-[#e06a12] px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-[#5a2203] shadow-xs">
                      {g.badge}
                    </div>
                  )}
                  <div className="relative z-10 flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-500/10 text-orange-600">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-display text-xl font-bold text-foreground">
                        {g.tier}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {g.suitableFor}
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-extrabold text-orange-600">
                      {g.duration}
                    </span>
                    <span className="text-sm font-semibold text-muted-foreground">
                      Written Warranty
                    </span>
                  </div>

                  <Separator className="my-5" />

                  <ul className="relative z-10 space-y-2.5 text-xs text-foreground/85">
                    {g.coverage.map((c, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative z-10 mt-6 pt-4 border-t border-border/50">
                    <div className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-orange-600" />
                      <span>Includes Stamped Official Certificate</span>
                    </div>
                  </div>
                </Card>
              );

              if (g.highlight) {
                return (
                  <div key={g.tier} className="be-conic-glow rounded-[1.6rem] scale-[1.02]">
                    {cardContent}
                  </div>
                );
              }
              return <div key={g.tier}>{cardContent}</div>;
            })}
          </div>
        </section>

        <section id="pricing" className="relative overflow-hidden py-16 sm:py-20">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(900px 520px at 15% 10%, hsl(6 78% 45% / .10), transparent 60%)," +
                "radial-gradient(900px 520px at 90% 30%, hsl(48 90% 55% / .10), transparent 62%)," +
                "linear-gradient(180deg, hsl(22 38% 97%), hsl(22 30% 95%))",
            }}
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle
              eyebrow="দাম • Pricing"
              title="Interactive cost calculator"
              subtitle="A simple estimate based on area, epoxy type, floor condition, and design complexity."
            />

            <div className="mt-10 grid gap-6 grid-cols-1 lg:grid-cols-[.9fr_1.1fr]">
              <Card className="be-mandala-border rounded-3xl border-border/60 bg-white/70 p-6 shadow-md backdrop-blur sm:p-8">
                <div
                  className="rounded-2xl border border-border/60 bg-white/75 p-4 shadow-sm sm:p-5"
                  data-testid="card-estimate-inline"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div
                        className="text-xs font-semibold text-muted-foreground"
                        data-testid="label-estimate"
                      >
                        Estimated price range
                      </div>
                      <motion.div
                        key={estimateAnimationKey}
                        initial={{ opacity: 0.72, y: 10, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-3 font-display text-3xl font-semibold"
                        data-testid="text-estimate"
                      >
                        {formatEstimateValue(hasCalculated ? estimateDisplay.min : 0)}{" "}
                        <span className="text-muted-foreground">–</span>{" "}
                        {formatEstimateValue(hasCalculated ? estimateDisplay.max : 0)}
                      </motion.div>
                      <div
                        className="mt-2 text-sm text-muted-foreground"
                        data-testid="text-estimate-caption"
                      >
                        {hasCalculated
                          ? `Based on ${calc.area || 0} sq ft • ${currentProduct.name}`
                          : `Ready for ${calc.area || 0} sq ft • ${currentProduct.name}`}
                      </div>
                    </div>
                    <motion.div
                      key={`estimate-icon-${estimateAnimationKey}`}
                      initial={{ rotate: -8, scale: 0.92, opacity: 0.8 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="grid h-12 w-12 place-items-center rounded-2xl border border-border/60 bg-white/70"
                      style={{
                        background:
                          "linear-gradient(135deg, hsl(" +
                          currentProduct.vibe.a +
                          " / .26), hsl(" +
                          currentProduct.vibe.b +
                          " / .18), hsl(" +
                          currentProduct.vibe.c +
                          " / .10))",
                      }}
                      aria-hidden
                    />
                  </div>
                </div>

                <div
                  className="mt-5 text-xs font-semibold text-muted-foreground"
                  data-testid="label-pricing-form"
                >
                  Your inputs
                </div>

                <div className="mt-5 grid gap-4">
                  <div>
                    <label
                      htmlFor="calc-room-size"
                      className="block text-sm font-semibold"
                      data-testid="label-room-size"
                    >
                      Enter Room Size (sq ft)
                    </label>
                    <Input
                      id="calc-room-size"
                      aria-label="Enter Room Size (sq ft)"
                      value={roomSize}
                      onChange={(e) => setRoomSize(e.target.value)}
                      inputMode="decimal"
                      className="mt-2 h-11 rounded-2xl"
                      placeholder="e.g. 450"
                      data-testid="input-room-size"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="calc-epoxy-type"
                      className="block text-sm font-semibold"
                      data-testid="label-epoxy-type"
                    >
                      Select Epoxy Type
                    </label>
                    <Select
                      value={epoxyType}
                      onValueChange={(v) => setEpoxyType(v as EpoxyKey)}
                    >
                      <SelectTrigger
                        id="calc-epoxy-type"
                        aria-label="Select Epoxy Type"
                        className="mt-2 h-11 rounded-2xl"
                        data-testid="select-epoxy-type"
                      >
                        <SelectValue placeholder="Choose a type" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map((p) => (
                          <SelectItem
                            key={p.key}
                            value={p.key}
                            data-testid={`option-epoxy-${p.key}`}
                          >
                            {p.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <div
                      className="text-sm font-semibold"
                      data-testid="label-floor-condition"
                    >
                      Condition of Floor
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[
                        { k: "new", t: "New" },
                        { k: "good", t: "Good" },
                        { k: "repair", t: "Needs repair" },
                      ].map((x) => {
                        const active = floorCondition === x.k;
                        return (
                          <button
                            key={x.k}
                            type="button"
                            onClick={() => setFloorCondition(x.k as any)}
                            className={
                              "rounded-2xl border px-3 py-3 text-xs font-semibold transition " +
                              (active
                                ? "border-foreground/20 bg-foreground/[0.03]"
                                : "border-border/60 bg-white/60 hover:bg-white")
                            }
                            data-testid={`button-floor-${x.k}`}
                          >
                            {x.t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div
                      className="text-sm font-semibold"
                      data-testid="label-complexity"
                    >
                      Design complexity
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[
                        { k: "simple", t: "Simple" },
                        { k: "medium", t: "Medium" },
                        { k: "high", t: "High" },
                      ].map((x) => {
                        const active = complexity === x.k;
                        return (
                          <button
                            key={x.k}
                            type="button"
                            onClick={() => setComplexity(x.k as any)}
                            className={
                              "rounded-2xl border px-3 py-3 text-xs font-semibold transition " +
                              (active
                                ? "border-foreground/20 bg-foreground/[0.03]"
                                : "border-border/60 bg-white/60 hover:bg-white")
                            }
                            data-testid={`button-complexity-${x.k}`}
                          >
                            {x.t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div
                      className="text-sm font-semibold"
                      data-testid="label-substrate"
                    >
                      Substrate Condition
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[
                        { k: "concrete", t: "Clean Slab", add: "+₹0" },
                        { k: "tiles", t: "Old Tiles", add: "+₹15/sqft" },
                        { k: "damp", t: "Damp/Crack", add: "+₹25/sqft" },
                      ].map((x) => {
                        const active = substrate === x.k;
                        return (
                          <button
                            key={x.k}
                            type="button"
                            onClick={() => setSubstrate(x.k as any)}
                            className={
                              "rounded-2xl border px-2.5 py-2.5 text-xs font-semibold transition " +
                              (active
                                ? "border-orange-500 bg-orange-50 text-orange-950 font-bold"
                                : "border-border/60 bg-white/60 hover:bg-white")
                            }
                            data-testid={`button-substrate-${x.k}`}
                          >
                            <div>{x.t}</div>
                            <div className="text-[10px] text-muted-foreground mt-0.5">{x.add}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-white/60 px-4 py-3">
                    <div>
                      <div className="text-xs font-semibold text-foreground">Include 18% GST (Tax Invoicing)</div>
                      <div className="text-[11px] text-muted-foreground">For commercial accounts & GST input tax credit</div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={includeGst}
                      aria-label="Include 18% GST (Tax Invoicing)"
                      onClick={() => setIncludeGst(!includeGst)}
                      className={
                        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out " +
                        (includeGst ? "bg-orange-600" : "bg-gray-300")
                      }
                      data-testid="button-toggle-gst"
                    >
                      <span
                        className={
                          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out " +
                          (includeGst ? "translate-x-5" : "translate-x-0")
                        }
                      />
                    </button>
                  </div>

                  <Button
                    type="button"
                    onClick={handleCalculate}
                    className="be-shimmer mt-2 h-11 rounded-full border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] text-white shadow-[0_14px_36px_rgba(249,115,22,0.28)] transition hover:border-orange-600 hover:brightness-105"
                    data-testid="button-calc-price"
                  >
                    Calculate My Price <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>

                <Separator className="my-6" />

                <div
                  className="rounded-2xl border border-border/60 bg-white/60 p-4"
                  data-testid="card-formula"
                >
                  <div
                    className="text-xs font-semibold text-muted-foreground"
                    data-testid="label-formula"
                  >
                    Formula breakdown
                  </div>
                  <div
                    className="mt-2 text-sm"
                    data-testid="text-formula"
                  >
                    Total = <span className="font-semibold">Area</span> ×{" "}
                    <span className="font-semibold">(Epoxy + Substrate)</span> ×{" "}
                    <span className="font-semibold">Condition</span> ×{" "}
                    <span className="font-semibold">Complexity</span>
                    {calc.includeGst ? " × 1.18 (GST)" : ""}
                  </div>
                  <div
                    className="mt-3 grid gap-1 text-xs text-muted-foreground"
                    data-testid="text-formula-details"
                  >
                    <div>
                      Condition multiplier:{" "}
                      <span className="font-semibold text-foreground">
                        {calc.conditionMultiplier.toFixed(2)}×
                      </span>
                    </div>
                    <div>
                      Complexity multiplier:{" "}
                      <span className="font-semibold text-foreground">
                        {calc.complexityMultiplier.toFixed(2)}×
                      </span>
                    </div>
                    <div>
                      Substrate preparation:{" "}
                      <span className="font-semibold text-foreground">
                        +₹{calc.substrateRate}/sq ft
                      </span>
                    </div>
                    <div>
                      GST status:{" "}
                      <span className="font-semibold text-foreground">
                        {calc.includeGst ? "18% GST Included" : "Standard Estimate (Ex-GST)"}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="grid gap-6">
                <Card className="be-mandala-border rounded-3xl border-border/60 bg-white/70 p-6 shadow-md backdrop-blur sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div
                        className="text-xs font-semibold text-muted-foreground"
                        data-testid="label-estimate-card"
                      >
                        Estimated price card
                      </div>
                      <div
                        className="mt-2 font-display text-xl font-semibold"
                        data-testid="text-estimate-card-title"
                      >
                        Compare finish bands
                      </div>
                      <div
                        className="mt-2 text-sm text-muted-foreground"
                        data-testid="text-estimate-card-body"
                      >
                        Use the finish options below to preview rate bands and switch pricing types instantly.
                      </div>
                    </div>
                    <div
                      className="grid h-12 w-12 place-items-center rounded-2xl border border-border/60 bg-white/70 text-orange-300"
                      aria-hidden
                    >
                      <Sparkles className="h-6 w-6" />
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="grid gap-3">
                    {products.map((p) => (
                      <div
                        key={p.key}
                        className="flex items-center justify-between rounded-2xl border border-border/60 bg-white/55 px-4 py-3"
                        data-testid={`row-example-${p.key}`}
                      >
                        <div>
                          <div
                            className="text-sm font-semibold"
                            data-testid={`text-example-${p.key}-name`}
                          >
                            {p.name}
                          </div>
                          <div
                            className="mt-1 text-xs text-muted-foreground"
                            data-testid={`text-example-${p.key}-range`}
                          >
                            ₹{p.priceRange.min} – ₹{p.priceRange.max} per sq ft
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEpoxyType(p.key)}
                          className="rounded-full border border-border/60 bg-white/70 px-3 py-2 text-xs font-semibold transition hover:bg-white"
                          data-testid={`button-example-select-${p.key}`}
                        >
                          Use
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="rounded-3xl border border-white/12 bg-[#16100c] p-6 text-white shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div
                        className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-200/75"
                        data-testid="label-pricing-note"
                      >
                        Site inspection & samples
                      </div>
                      <div
                        className="mt-2 font-display text-xl font-semibold text-white"
                        data-testid="text-pricing-note-title"
                      >
                        Touch real samples before you commit.
                      </div>
                      <p
                        className="mt-2 text-sm leading-7 text-white/70"
                        data-testid="text-pricing-note-body"
                      >
                        Moisture level, hairline cracks, and floor levelling can calibrate the final scope. We bring physical cured sample boards and digital moisture meters right to your doorstep anywhere across West Bengal.
                      </p>
                    </div>
                    <div
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5 text-orange-300"
                      aria-hidden
                    >
                      <Sparkles className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10">
                    <a
                      href={`https://wa.me/919732990333?text=${encodeURIComponent(
                        `Hi Bengal Epoxy, I calculated my ${calc.area} sq ft floor for ${currentProduct.name} (Estimate: ₹${formatEstimateValue(calc.min)} - ₹${formatEstimateValue(calc.max)}). I would like to book a free site moisture test and inspect physical sample boards at my location.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="block w-full"
                      data-testid="link-calc-sample-board"
                    >
                      <Button className="w-full h-11 rounded-full border-0 bg-[#ea580c] text-white font-semibold shadow-md transition hover:bg-[#c2410c]">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Book Free Moisture Test & Physical Sample Board
                      </Button>
                    </a>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-16 sm:py-20">
          <div className="absolute inset-0 bg-[#140e09]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(900px 520px at 78% 22%, hsl(24 95% 54% / .14), transparent 36%)," +
                "radial-gradient(760px 460px at 16% 82%, hsl(171 75% 40% / .10), transparent 34%)," +
                "linear-gradient(180deg, rgba(20,14,9,0.98), rgba(17,12,8,1))",
            }}
          />
          <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:60px_60px]" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-[.95fr_1fr] lg:items-center">
              <div className="relative order-1 h-[380px] sm:h-[460px]" data-testid="card-blog-section-hero-visual">
                <div className="absolute left-0 top-0 h-[320px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#1b1410] shadow-[0_28px_80px_rgba(0,0,0,0.28)] sm:h-[390px]">
                  <img
                    src={blogSectionImage}
                    alt={featuredBlogPost.title}
                    className="h-full w-full object-cover"
                    data-testid="img-blog-section-featured"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(12,10,9,0.36)_0%,transparent_55%,rgba(249,115,22,0.2)_100%)]" />
                </div>
                <Card
                  className="absolute bottom-0 right-4 w-[240px] rounded-3xl border border-white/12 bg-[#241912]/82 p-5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.2)] backdrop-blur-xl"
                  data-testid="card-blog-section-trend"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-300" data-testid="text-blog-section-trend-title">
                    {featuredBlogPost.trendLabel}
                  </div>
                  <div className="mt-2 text-sm leading-7 text-white/74" data-testid="text-blog-section-trend-body">
                    {featuredBlogPost.trendText}
                  </div>
                </Card>
              </div>

              <div className="order-2">
                <div
                  className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-orange-300"
                  data-testid="text-blog-section-eyebrow"
                >
                  <span className="h-px w-10 bg-orange-400" />
                  Blog & Articles
                </div>
                <div
                  className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl"
                  data-testid="text-blog-section-title"
                >
                  Stories, guides, and real flooring insights below the price conversation.
                </div>
                <p
                  className="mt-4 max-w-2xl text-sm leading-8 text-white/68 sm:text-base"
                  data-testid="text-blog-section-subtitle"
                >From middle-class homes in Kolkata to modern interiors — discover how epoxy flooring is transforming spaces across West Bengal. Strong, glossy, and built to last.</p>
                <div
                  className="mt-2 text-sm italic text-teal-300/85"
                  data-testid="text-blog-section-bengali-line"
                >বাংলার ঘরে ঘরে এখন আরও স্মার্ট, ঝকঝকে, টেকসই মেঝের গল্প।</div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    className="be-shimmer h-11 rounded-full border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] px-6 text-white shadow-[0_14px_36px_rgba(249,115,22,0.28)] transition hover:border-orange-600 hover:brightness-105"
                    data-testid="button-blog-read"
                  >
                    <a
                      href={`/blog/${featuredBlogPost.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setLocation(`/blog/${featuredBlogPost.slug}`);
                      }}
                    >
                      Read Blog
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      setLocation("/blog");
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/6 px-6 text-sm font-semibold text-white transition hover:border-teal-300/50 hover:bg-white/10"
                    data-testid="button-blog-view-all"
                  >
                    View All Blogs
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <div ref={contactRef} />
          <SectionTitle
            eyebrow="যোগাযোগ • Contact"
            title="Let’s plan your floor"
            subtitle="Message us for a quick estimate, a free site visit, or design guidance."
          />

          <div className="mt-10 grid gap-6 grid-cols-1 lg:grid-cols-[.9fr_1.1fr]">
            <Card className="be-mandala-border rounded-3xl border-border/60 bg-white/70 p-6 shadow-md backdrop-blur sm:p-8">
              <div
                className="text-xs font-semibold text-muted-foreground"
                data-testid="label-contact-details"
              >
                Bengal Epoxy
              </div>

              <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
                <div
                  className="flex items-center gap-3 rounded-2xl border border-border/60 bg-white/60 p-4 cursor-pointer hover:bg-white/80 transition-colors"
                  data-testid="row-contact-phone"
                  onClick={() => window.location.href = 'tel:+919732990333'}
                >
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"
                    aria-hidden
                  >
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div
                      className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
                      data-testid="text-contact-phone-label"
                    >
                      Phone
                    </div>
                    <div
                      className="text-sm font-semibold text-foreground"
                      data-testid="text-contact-phone"
                    >+91 9732990333</div>
                  </div>
                </div>

                <div
                  className="flex items-center gap-3 rounded-2xl border border-border/60 bg-white/60 p-4"
                  data-testid="row-contact-email"
                >
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-foreground/5 text-foreground"
                    aria-hidden
                  >
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div
                      className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
                      data-testid="text-contact-email-label"
                    >
                      Email
                    </div>
                    <div
                      className="text-sm font-semibold text-foreground truncate"
                      data-testid="text-contact-email"
                    >hello@bengalepoxy.com</div>
                  </div>
                </div>

                <div
                  className="flex items-center gap-3 rounded-2xl border border-border/60 bg-white/60 p-4 sm:col-span-2 lg:col-span-1"
                  data-testid="row-contact-area"
                >
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-foreground/5 text-foreground"
                    aria-hidden
                  >
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div
                      className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
                      data-testid="text-contact-area-label"
                    >
                      Studio &amp; Service Areas
                    </div>
                    <div
                      className="text-sm font-semibold text-foreground"
                      data-testid="text-contact-area"
                    >
                      Office: Jhargram, West Bengal • Serving Kolkata, Kharagpur, Medinipur, Jhargram &amp; Bankura
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  className="block"
                  href="https://wa.me/919732990333"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="link-whatsapp"
                >
                  <Button
                    className="be-shimmer relative h-11 w-full overflow-hidden rounded-full border border-white/20 bg-linear-to-r from-orange-400/70 via-orange-500/75 to-amber-400/70 text-white shadow-[0_14px_40px_rgba(249,115,22,0.34)] backdrop-blur-xl transition hover:border-white/35 hover:brightness-105"
                    data-testid="button-whatsapp"
                  >
                    <span className="absolute inset-0 bg-white/10" />
                    <span className="absolute inset-[1px] rounded-full border border-white/12" />
                    <span className="relative z-10 flex items-center justify-center">
                      <MessageCircle className="mr-2 h-4 w-4 animate-pulse" />
                      Chat on WhatsApp
                    </span>
                  </Button>
                </a>

                <a
                  className="block"
                  href="mailto:hello@bengalepoxy.com?subject=Bengal%20Epoxy%20Inquiry"
                  data-testid="link-email"
                >
                  <Button
                    variant="secondary"
                    className="h-11 w-full rounded-full"
                    data-testid="button-email"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email Inquiry
                  </Button>
                </a>

                <a
                  href="https://wa.me/919732990333?text=Hi%20Bengal%20Epoxy,%20I%20would%20like%20to%20request%20a%20free%20site%20visit%20for%20my%20property."
                  target="_blank"
                  rel="noreferrer"
                  className="block"
                  data-testid="link-site-visit"
                >
                  <Button
                    variant="outline"
                    className="h-11 w-full rounded-full border border-border/70 bg-white/70 px-5 text-sm font-semibold shadow-xs backdrop-blur transition hover:bg-white"
                    data-testid="button-site-visit"
                  >
                    Request Free Site Visit
                  </Button>
                </a>
              </div>

              <div
                className="mt-6 rounded-2xl border border-border/60 bg-white/60 p-4"
                data-testid="card-local-note"
              >
                <div
                  className="text-xs font-semibold text-muted-foreground"
                  data-testid="label-local-note"
                >
                  Locally connected
                </div>
                <div
                  className="mt-2 text-sm font-bengali"
                  data-testid="text-local-note"
                >
                  কলকাতার আবহে—পরিষ্কার কাজ, পরিষ্কার কথা।
                </div>
              </div>

              <div
                className="mt-7 flex items-center justify-center gap-4"
                data-testid="row-social-links"
              >
                <a
                  href="https://www.linkedin.com/in/bengal-epoxy/"
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full border border-border/60 bg-white/80 text-[#0A66C2] shadow-[0_10px_24px_rgba(10,102,194,0.16)] transition hover:-translate-y-0.5 hover:bg-white"
                  aria-label="LinkedIn"
                  data-testid="link-social-linkedin"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/bengalepoxy.co/"
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full border border-border/60 bg-white/80 text-[#E4405F] shadow-[0_10px_24px_rgba(228,64,95,0.16)] transition hover:-translate-y-0.5 hover:bg-white"
                  aria-label="Instagram"
                  data-testid="link-social-instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://www.facebook.com/BengalEpoxy"
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full border border-border/60 bg-white/80 text-[#1877F2] shadow-[0_10px_24px_rgba(24,119,242,0.16)] transition hover:-translate-y-0.5 hover:bg-white"
                  aria-label="Facebook"
                  data-testid="link-social-facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </Card>

            <Card className="be-mandala-border rounded-3xl border-border/60 bg-[#111111] p-6 text-white shadow-md sm:p-8">
              <div className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-orange-300" data-testid="badge-faq">
                FAQ
              </div>

              <div className="mt-4">
                <div className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl" data-testid="text-faq-title">
                  Epoxy flooring <span className="text-orange-400">questions</span> answered
                </div>
                <div className="mt-2 text-sm text-white/60" data-testid="text-faq-subtitle">
                  Everything customers ask us most — available in English and বাংলা.
                </div>
              </div>

              <div className="mt-6 inline-flex rounded-full border border-white/10 bg-white/5 p-1" data-testid="toggle-faq-language">
                <button
                  type="button"
                  onClick={() => {
                    setFaqLang("en");
                    setOpenFaqIndex(0);
                  }}
                  className={
                    "rounded-full px-4 py-2 text-sm font-semibold transition " +
                    (faqLang === "en" ? "bg-orange-500 text-white shadow-sm" : "text-white/65 hover:text-white")
                  }
                  data-testid="button-faq-language-en"
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFaqLang("bn");
                    setOpenFaqIndex(0);
                  }}
                  className={
                    "rounded-full px-4 py-2 text-sm font-semibold transition " +
                    (faqLang === "bn" ? "bg-orange-500 text-white shadow-sm" : "text-white/65 hover:text-white")
                  }
                  data-testid="button-faq-language-bn"
                >
                  বাংলা
                </button>
              </div>

              <div className="mt-6 space-y-3" data-testid="list-faq">
                {paginatedFaqItems.map((item, index) => {
                  const globalIndex = faqStartIndex + index;
                  const isOpen = openFaqIndex === index;
                  const content = item[faqLang];

                  return (
                    <div
                      key={content.q}
                      className={
                        "overflow-hidden rounded-2xl border transition-all duration-300 " +
                        (isOpen
                          ? "border-orange-500/60 bg-orange-500/10"
                          : "border-white/10 bg-white/[0.03]")
                      }
                      data-testid={`card-faq-${globalIndex}`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5"
                        data-testid={`button-faq-toggle-${globalIndex}`}
                      >
                        <span className="font-display text-lg text-orange-400/80">{String(globalIndex + 1).padStart(2, "0")}</span>
                        <span className="flex-1 text-sm font-semibold leading-6 text-white sm:text-[15px]">{content.q}</span>
                        <span
                          className={
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 " +
                            (isOpen
                              ? "border-orange-500 bg-orange-500 text-white rotate-45"
                              : "border-white/15 text-white/60")
                          }
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>

                      <div
                        className={
                          "grid transition-[grid-template-rows] duration-300 ease-out " +
                          (isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")
                        }
                      >
                        <div className="overflow-hidden">
                          <div
                            className="px-4 pb-5 text-sm leading-7 text-white/70 sm:px-5 [&_strong]:font-semibold [&_strong]:text-orange-300 [&_ul]:mt-3 [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_li::marker]:text-orange-400"
                            data-testid={`text-faq-answer-${globalIndex}`}
                            dangerouslySetInnerHTML={{ __html: content.a }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-center gap-2" data-testid="pagination-faq">
                {Array.from({ length: totalFaqPages }, (_, index) => {
                  const page = index + 1;
                  const isActive = currentFaqPage === page;

                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => {
                        setCurrentFaqPage(page);
                        setOpenFaqIndex(0);
                      }}
                      className={
                        "flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-all " +
                        (isActive
                          ? "border-orange-500 bg-orange-500 text-white shadow-[0_8px_30px_rgba(249,115,22,0.28)]"
                          : "border-white/10 bg-white/[0.03] text-white/70 hover:border-orange-500/40 hover:text-white")
                      }
                      data-testid={`button-faq-page-${page}`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>
              </Card>
            </div>
          </section>

          <footer className="relative overflow-hidden border-t border-white/10 bg-[#0a0908] text-[#f7efe7]">
            <div className="h-[3px] w-full bg-gradient-to-r from-[#ffbb02] via-white to-[#e06a12]" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(249,115,22,0.14),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(255,255,255,0.07),transparent_24%)]" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:linear-gradient(rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:52px_68px]" />

            <div className="relative mx-auto max-w-[1440px] px-4 pt-12 pb-4 sm:px-6 sm:pt-16">
              <div className="grid gap-10 border-b border-white/10 pb-10 sm:pb-12 lg:grid-cols-[1.25fr_.75fr_.75fr_.9fr_.75fr]">
                <div className="max-w-sm">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-orange-300" data-testid="text-footer-eyebrow">
                    Bengal-first flooring craft
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <img
                      src={logoImg}
                      alt="Bengal Epoxy Logo"
                      className="h-11 w-11 rounded-full border border-orange-300/25 bg-[#1b1410] object-contain p-0.5"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="font-display text-3xl font-semibold leading-[1.02] text-white sm:text-[2.4rem]" data-testid="text-footer-brand">
                      Bengal <span className="align-top text-sm font-medium uppercase tracking-[0.38em] text-white/56">Epoxy</span>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/62" data-testid="text-footer-tagline">
                    Premium epoxy floors for homes, retail spaces, studios, and industrial sites across Kolkata and West Bengal.
                  </p>
                  <div className="mt-4 text-sm italic text-[#d6c4b6]" data-testid="text-footer-bengali-line">
                    কলকাতার মেঝেতে টেকসই কারুকাজ, আধুনিক ফিনিশ।
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/42" data-testid="text-footer-nav-title">
                    Quick Links
                  </div>
                  <div className="mt-4 grid gap-3 text-sm text-white/72">
                    <a
                      href="/catalogue"
                      onClick={(e) => {
                        e.preventDefault();
                        setLocation("/catalogue");
                      }}
                      className="transition hover:text-orange-300"
                      data-testid="link-footer-catalogue"
                    >
                      Catalogue
                    </a>
                    <a
                      href="/blog"
                      onClick={(e) => {
                        e.preventDefault();
                        setLocation("/blog");
                      }}
                      className="transition hover:text-orange-300"
                      data-testid="link-footer-blog"
                    >
                      Blog &amp; Insights
                    </a>
                    <a
                      href="#gallery"
                      onClick={(e) => {
                        e.preventDefault();
                        jump("gallery");
                      }}
                      className="transition hover:text-orange-300"
                      data-testid="link-footer-gallery"
                    >
                      Gallery
                    </a>
                    <a
                      href="#pricing"
                      onClick={(e) => {
                        e.preventDefault();
                        jump("pricing");
                      }}
                      className="transition hover:text-orange-300"
                      data-testid="link-footer-pricing"
                    >
                      Pricing
                    </a>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        jump("contact");
                      }}
                      className="transition hover:text-orange-300"
                      data-testid="link-footer-contact"
                    >
                      Contact
                    </a>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/42" data-testid="text-footer-solutions-title">
                    Surfaces
                  </div>
                  <div className="mt-4 grid gap-3 text-sm text-white/72" data-testid="list-footer-surfaces">
                    <div>Living rooms &amp; homes</div>
                    <div>Studios &amp; cafés</div>
                    <div>Retail &amp; showrooms</div>
                    <div>Industrial flooring</div>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/42" data-testid="text-footer-contact-title">
                    Reach us
                  </div>
                  <div className="mt-4 grid gap-3 text-sm text-white/72">
                    <a href="tel:+919732990333" className="inline-flex items-center gap-2 transition hover:text-orange-300" data-testid="link-footer-phone">
                      <Phone className="h-4 w-4 text-orange-300" />
                      +91 97329 90333
                    </a>
                    <a href="https://wa.me/919732990333?text=Hi%20Bengal%20Epoxy,%20I%20want%20to%20know%20more%20about%20your%20flooring%20options." target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-orange-300" data-testid="link-footer-whatsapp">
                      <MessageCircle className="h-4 w-4 text-orange-300" />
                      WhatsApp consultation
                    </a>
                    <a href="mailto:hello@bengalepoxy.com" className="inline-flex items-center gap-2 transition hover:text-orange-300" data-testid="link-footer-email">
                      <Mail className="h-4 w-4 text-orange-300" />
                      hello@bengalepoxy.com
                    </a>
                    <div className="inline-flex items-start gap-2 text-white/55" data-testid="text-footer-location">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" />
                      Studio: Jhargram • Serving Kolkata, Kharagpur, Medinipur, Jhargram &amp; Bankura
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/42" data-testid="text-footer-social-title">
                    Follow
                  </div>
                  <div className="mt-4 grid gap-3 text-sm text-white/72">
                    <a href="https://www.instagram.com/bengalepoxy.co/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-orange-300" data-testid="link-footer-instagram">
                      <Instagram className="h-4 w-4 text-orange-300" />
                      Instagram
                    </a>
                    <a href="https://www.facebook.com/BengalEpoxy" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-orange-300" data-testid="link-footer-facebook">
                      <Facebook className="h-4 w-4 text-orange-300" />
                      Facebook
                    </a>
                    <a href="https://www.linkedin.com/in/bengal-epoxy/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-orange-300" data-testid="link-footer-linkedin">
                      <Linkedin className="h-4 w-4 text-orange-300" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative mx-auto max-w-7xl">
                <BengalEpoxyWatermark variant="footer" />
              </div>

              <div className="flex w-full flex-col gap-2 border-t border-white/10 pt-4 text-xs text-white/42 sm:flex-row sm:items-center sm:justify-between">
                <div data-testid="text-footer-rights">
                  © {new Date().getFullYear()} Bengal Epoxy. Crafted for Kolkata and West Bengal.
                </div>
                <div data-testid="text-footer-note">
                  Design consultations, site visits, and custom finish recommendations available.
                </div>
              </div>
            </div>
          </footer>
      </main>

      <ProtectedImageLightbox
        image={fullscreenImage}
        onClose={() => setFullscreenImage(null)}
      />
    </div>
  );
}
