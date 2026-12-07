import basicEpoxyImg from "@assets/basic_01_1772258452805.webp";
import metallicEpoxyImg from "@assets/metalic_1771958042522.webp";
import threeDEpoxyImg from "@assets/3d_high_gloss_5_mm_epoxy_floor_1778089080134.webp";
import flakeEpoxyImg from "@assets/flake_1771958116552.webp";
import sandEpoxyImg from "@assets/sand_color_1771958276048.webp";
import industrialEpoxyImg from "@assets/industrial_6mm_epoxy_floor_1778087447566.webp";
import customRustGoldImg from "@assets/coustomize_high_gloss_rust_with_gold_epoxy_floor_1778089032682.webp";
import sandtoneEntranceImg from "@assets/sandtone_home_entarance_epoxy_floor_1778089042331.webp";
import warehouseEpoxyImg from "@assets/industrial_epoxy_flooring_kolkata_1778089065897.webp";
import lineartEpoxyImg from "@assets/lineart_epoxy_floor_1778003057349.webp";
import riverTableImg from "@/assets/book/river-table.webp";
import beforeRoomImg from "@/assets/book/before-room.jpg";
import concreteBeforeImg from "@assets/concret_1773334642895.webp";
import epoxyAfterImg from "@assets/after_1778003343959.webp";
import monoB1Img from "@/assets/monocolor/b1.webp";
import monoB2Img from "@/assets/monocolor/b2.webp";
import monoB3Img from "@/assets/monocolor/b3.webp";
import monoB4Img from "@/assets/monocolor/b4.webp";
import monoB5Img from "@/assets/monocolor/b5.webp";
import monoB6Img from "@/assets/monocolor/b6.webp";
import monoB7Img from "@/assets/monocolor/b7.webp";
import monoB8Img from "@/assets/monocolor/b8.webp";
import monoB9Img from "@/assets/monocolor/b9.webp";
import monoB10Img from "@/assets/monocolor/b10.webp";
import monoB11Img from "@/assets/monocolor/b11.webp";
import monoB12Img from "@/assets/monocolor/b12.webp";
import monoB13Img from "@/assets/monocolor/b13.webp";
import monoB14Img from "@/assets/monocolor/b14.webp";
import monoB15Img from "@/assets/monocolor/b15.webp";
import monoB16Img from "@/assets/monocolor/b16.webp";
import monoB17Img from "@/assets/monocolor/b17.webp";
import monoB18Img from "@/assets/monocolor/b18.webp";
import monoB19Img from "@/assets/monocolor/b19.webp";
import monoB20Img from "@/assets/monocolor/b20.webp";
import flowM1Img from "@/assets/metallic-flow/m1.webp";
import flowM2Img from "@/assets/metallic-flow/m2.webp";
import flowM3Img from "@/assets/metallic-flow/m3.webp";
import flowM4Img from "@/assets/metallic-flow/m4.webp";
import flowM5Img from "@/assets/metallic-flow/m5.webp";
import flowM6Img from "@/assets/metallic-flow/m6.webp";
import flowM7Img from "@/assets/metallic-flow/m7.webp";
import flowM8Img from "@/assets/metallic-flow/m8.webp";
import flowM9Img from "@/assets/metallic-flow/m9.webp";
import flowM10Img from "@/assets/metallic-flow/m10.webp";
import flowM11Img from "@/assets/metallic-flow/m11.webp";
import flowM12Img from "@/assets/metallic-flow/m12.webp";
import flowM13Img from "@/assets/metallic-flow/m13.webp";
import flowM14Img from "@/assets/metallic-flow/m14.webp";
import flowM15Img from "@/assets/metallic-flow/m15.webp";
import flowM16Img from "@/assets/metallic-flow/m16.webp";
import flowM17Img from "@/assets/metallic-flow/m17.webp";
import flowM18Img from "@/assets/metallic-flow/m18.webp";
import flowM19Img from "@/assets/metallic-flow/m19.webp";
import flowM20Img from "@/assets/metallic-flow/m20.webp";
import flowM21Img from "@/assets/metallic-flow/m21.webp";

export const BEFORE_AFTER_IMAGES = {
  before: beforeRoomImg,
  after: epoxyAfterImg,
};

export type ProductCategory =
  | "All"
  | "Monocolor Seamless"
  | "Smoky Swirl"
  | "Flawless Flow"
  | "Marble-Inspired"
  | "Granular & Quartz Texture"
  | "Color Flakes"
  | "Glitter Shimmer"
  | "Premium Pearl"
  | "3D Depth"
  | "Fully Customized";

export type ColorFamily =
  | "All"
  | "Blue / Gold"
  | "Black / Gold"
  | "White / Ivory"
  | "Warm Earth / Rust"
  | "Grey / Slate"
  | "Green / Sage"
  | "Purple / Amethyst"
  | "Multi-Color / Custom";

export type PlaceCategory =
  | "All"
  | "Living Room & Foyer"
  | "Bedroom & Studio"
  | "Puja & Courtyard"
  | "Bathroom & Balcony"
  | "Kitchen & Dining"
  | "Commercial & Showroom"
  | "Factory & Warehouse"
  | "Garage & Parking";

export type UseCaseCategory =
  | "All"
  | "Seamless Luxury"
  | "Anti-Slip Wet Grip"
  | "Heavy Impact & Forklift"
  | "Stain & Chemical Proof"
  | "Bespoke Art & Branding";

export type FinishCategory =
  | "All"
  | "Mirror Gloss"
  | "Satin Matte"
  | "Velvet Pearl"
  | "Textured Anti-Slip"
  | "Glitter Shimmer"
  | "Standard Vinyl"
  | "UV Vinyl";

export type SortOption =
  | "popular"
  | "code"
  | "variant"
  | "price-low"
  | "price-high"
  | "thickness"
  | "color"
  | "place";

export interface ThicknessOption {
  label: string;
  mm: number;
  pricePerSqFt: number;
  note: string;
}

export interface FinishOption {
  label: FinishCategory;
  delta: number;
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface CatalogProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  badge: string;
  shortProblemSolved: string;
  description: string;
  fullDescription: string;
  image?: string;
  bgGradient: string;
  isGlitter?: boolean;
  rating: number;
  colorFamily: Exclude<ColorFamily, "All">;
  places: Exclude<PlaceCategory, "All">[];
  useCase: Exclude<UseCaseCategory, "All">;
  bestFor: string[];
  cureTime: string;
  warranty: string;
  uvRating: string;
  antiSlip: string;
  durability: string;
  designCode?: string;
  primaryHex?: string;
  variant?: "High Gloss" | "Mid Gloss" | "Matte Finish" | "Textured" | "Glitter";
  searchTags?: string[];
  thicknessOptions: ThicknessOption[];
  finishOptions: FinishOption[];
  colorSwatches: ColorSwatch[];
}

export interface SpecializedService {
  id: string;
  title: string;
  subtitle: string;
  problemSolved: string;
  description: string;
  idealFor: string[];
  rateBand: string;
  turnaround: string;
  keyBenefit: string;
  image?: string;
}

export const CATEGORIES: { name: ProductCategory; hint: string }[] = [
  { name: "All", hint: "Every architectural & industrial resin system" },
  { name: "Monocolor Seamless", hint: "Dust-free uniform floors without grout lines" },
  { name: "Smoky Swirl", hint: "Soft misty depth that hides everyday foot marks" },
  { name: "Flawless Flow", hint: "Glass-smooth self-leveling flatness for effortless mopping" },
  { name: "Marble-Inspired", hint: "Grout-free stone veining without cracking or stains" },
  { name: "Granular & Quartz Texture", hint: "High-grip R11/R12 traction for wet zones & ramps" },
  { name: "Color Flakes", hint: "Impact-absorbing speckled broadcast that masks wear" },
  { name: "Glitter Shimmer", hint: "Sparkling micro-flake finish for feature rooms & salons" },
  { name: "Premium Pearl", hint: "Luminous pearlescent sheen for serene luxury interiors" },
  { name: "3D Depth", hint: "Encapsulated custom illusions under crystal armor" },
  { name: "Fully Customized", hint: "Bespoke Bengali Alpona motifs, logos & tailored tints" },
];

export const COLOR_FAMILIES: ColorFamily[] = [
  "All",
  "White / Ivory",
  "Warm Earth / Rust",
  "Grey / Slate",
  "Green / Sage",
  "Blue / Gold",
  "Purple / Amethyst",
  "Black / Gold",
  "Multi-Color / Custom",
];

/** Curated Top 12 showcase IDs displayed by default under "All" (fills 2-col, 3-col, and 4-col grids with zero blank slots) */
export const TOP_ALL_DESIGN_IDS: string[] = [
  "flow-m1",
  "flow-m6",
  "flow-m18",
  "mono-b14",
  "mono-b20",
  "mono-b5",
  "smoky-graphite",
  "marble-black-onyx",
  "granular-quartz-grip",
  "flakes-granite",
  "3d-optical-depth",
  "custom-alpona-fusion",
];

export const PLACE_CATEGORIES: PlaceCategory[] = [
  "All",
  "Living Room & Foyer",
  "Bedroom & Studio",
  "Puja & Courtyard",
  "Bathroom & Balcony",
  "Kitchen & Dining",
  "Commercial & Showroom",
  "Factory & Warehouse",
  "Garage & Parking",
];

export const USE_CASE_CATEGORIES: UseCaseCategory[] = [
  "All",
  "Seamless Luxury",
  "Anti-Slip Wet Grip",
  "Heavy Impact & Forklift",
  "Stain & Chemical Proof",
  "Bespoke Art & Branding",
];

export const FINISH_CATEGORIES: FinishCategory[] = [
  "All",
  "Mirror Gloss",
  "Satin Matte",
  "Velvet Pearl",
  "Textured Anti-Slip",
  "Glitter Shimmer",
  "Standard Vinyl",
  "UV Vinyl",
];

interface MonocolorDesignSpec {
  code: string;
  name: string;
  hex: string;
  badge: string;
  image: string;
  colorFamily: Exclude<ColorFamily, "All">;
  places: Exclude<PlaceCategory, "All">[];
  useCase: Exclude<UseCaseCategory, "All">;
  problemSolved: string;
  description: string;
  bestFor: string[];
  rating: number;
  heavyDuty?: boolean;
  defaultFinish?: FinishCategory;
  searchTags: string[];
}

const MONO_SEAMLESS_SPECS: MonocolorDesignSpec[] = [
  {
    code: "B1",
    name: "Pure Glossy White Seamless",
    hex: "#F7F8FA",
    badge: "Minimalist Bright",
    image: monoB1Img,
    colorFamily: "White / Ivory",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Bedroom & Studio"],
    useCase: "Seamless Luxury",
    problemSolved: "Maximizes daylight bounce without dusty marble joints",
    description:
      "Ultra-clean pure glossy white monolithic epoxy floor ideal for minimalist living rooms, art galleries, and sunlit studios.",
    bestFor: ["Minimalist living rooms", "Art galleries", "Creative studios"],
    rating: 4.9,
    searchTags: ["b1", "pure white", "gloss white", "#f7f8fa", "minimalist", "gallery", "living"],
  },
  {
    code: "B2",
    name: "Warm Ivory Seamless",
    hex: "#EDE6D6",
    badge: "Warm Residential",
    image: monoB2Img,
    colorFamily: "White / Ivory",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Commercial & Showroom"],
    useCase: "Seamless Luxury",
    problemSolved: "Replaces stark clinical white with inviting Bengali home warmth",
    description:
      "Soft sunlit ivory seamless epoxy coating crafted for elegant residential living spaces, reading lounges, and sunlit galleries.",
    bestFor: ["Residential foyers", "Living lounges", "Modern galleries"],
    rating: 4.9,
    searchTags: ["b2", "warm ivory", "ivory", "#ede6d6", "residential", "lounge", "foyer"],
  },
  {
    code: "B3",
    name: "Soft Beige Seamless",
    hex: "#C8B093",
    badge: "Cozy Neutral",
    image: monoB3Img,
    colorFamily: "Warm Earth / Rust",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Commercial & Showroom"],
    useCase: "Seamless Luxury",
    problemSolved: "Camouflages light dust while warming natural wood furnishings",
    description:
      "Balanced sand-beige monocolor floor delivering effortless calm and continuous grout-free sweep across apartments and lounges.",
    bestFor: ["Living rooms", "Private lounges", "Boutique interiors"],
    rating: 4.8,
    searchTags: ["b3", "soft beige", "beige", "#c8b093", "residential", "neutral", "lounge"],
  },
  {
    code: "B4",
    name: "Light Concrete Grey Seamless",
    hex: "#B4B7BA",
    badge: "Architectural Slab",
    image: monoB4Img,
    colorFamily: "Grey / Slate",
    places: ["Commercial & Showroom", "Living Room & Foyer", "Kitchen & Dining"],
    useCase: "Stain & Chemical Proof",
    problemSolved: "Gives microcement elegance with zero concrete dusting or oil staining",
    description:
      "Clean architectural light concrete-grey resin built for contemporary homes, laundry utility rooms, and sleek workspaces.",
    bestFor: ["Workspaces", "Laundry & utility", "Contemporary homes"],
    rating: 4.8,
    defaultFinish: "Satin Matte",
    searchTags: ["b4", "light concrete grey", "concrete", "grey", "#b4b7ba", "utility", "laundry", "workspace"],
  },
  {
    code: "B5",
    name: "Charcoal Grey Seamless",
    hex: "#4B4E53",
    badge: "Urban Contemporary",
    image: monoB5Img,
    colorFamily: "Grey / Slate",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Bedroom & Studio"],
    useCase: "Seamless Luxury",
    problemSolved: "Hides daily shoe scuffs and frames designer interiors crisply",
    description:
      "Deep balanced charcoal-grey monocolor floor tailored for urban apartments, contemporary galleries, and modern studios.",
    bestFor: ["Urban residences", "Art galleries", "Architectural offices"],
    rating: 4.9,
    defaultFinish: "Satin Matte",
    searchTags: ["b5", "charcoal grey", "charcoal", "dark grey", "#4b4e53", "urban", "contemporary"],
  },
  {
    code: "B6",
    name: "Deep Graphite Seamless",
    hex: "#35383B",
    badge: "Gallery Contrast",
    image: monoB6Img,
    colorFamily: "Grey / Slate",
    places: ["Commercial & Showroom", "Living Room & Foyer", "Bedroom & Studio"],
    useCase: "Seamless Luxury",
    problemSolved: "Eliminates harsh glare while accentuating warm wood and stone decor",
    description:
      "Sophisticated low-glare graphite monocolor epoxy surface favored by architectural showrooms and upscale urban villas.",
    bestFor: ["Galleries", "Urban villas", "Design studios"],
    rating: 4.9,
    defaultFinish: "Satin Matte",
    searchTags: ["b6", "deep graphite", "graphite", "slate", "#35383b", "gallery", "urban"],
  },
  {
    code: "B7",
    name: "Satin Black Seamless",
    hex: "#222426",
    badge: "Obsidian Sanctuary",
    image: monoB7Img,
    colorFamily: "Black / Gold",
    places: ["Bedroom & Studio", "Living Room & Foyer", "Commercial & Showroom"],
    useCase: "Seamless Luxury",
    problemSolved: "Delivers velvety low-reflection dark tone resistant to marks",
    description:
      "Sleek satin-black seamless epoxy floor creating tranquil drama for primary bedrooms, private lounges, and creative studios.",
    bestFor: ["Master bedrooms", "Private lounges", "Media rooms"],
    rating: 4.9,
    defaultFinish: "Satin Matte",
    searchTags: ["b7", "satin black", "black", "dark", "#222426", "bedroom", "lounge"],
  },
  {
    code: "B8",
    name: "Warm Sand Seamless",
    hex: "#CBB69D",
    badge: "Kitchen Shield",
    image: monoB8Img,
    colorFamily: "Warm Earth / Rust",
    places: ["Kitchen & Dining", "Living Room & Foyer"],
    useCase: "Stain & Chemical Proof",
    problemSolved: "Resists turmeric, oil splatters, and hot spills with zero grout lines",
    description:
      "Warm sand-toned monocolor coating engineered specifically for open-plan kitchens, dining halls, and high-traffic family interiors.",
    bestFor: ["Open kitchens", "Dining spaces", "Family lounges"],
    rating: 4.8,
    searchTags: ["b8", "warm sand", "sand", "turmeric proof", "#cbb69d", "kitchen", "dining"],
  },
  {
    code: "B9",
    name: "Greige Study & Office Seamless",
    hex: "#9C968E",
    badge: "Executive Calm",
    image: monoB9Img,
    colorFamily: "Grey / Slate",
    places: ["Bedroom & Studio", "Commercial & Showroom", "Living Room & Foyer"],
    useCase: "Seamless Luxury",
    problemSolved: "Handles rolling office chairs smoothly without floor scratches",
    description:
      "Tailored grey-beige tone formulated for quiet focus in home offices, private libraries, and executive consultation cabins.",
    bestFor: ["Home offices", "Private libraries", "Study spaces"],
    rating: 4.8,
    defaultFinish: "Satin Matte",
    searchTags: ["b9", "greige", "taupe", "#9c968e", "home office", "library", "study", "chair safe"],
  },
  {
    code: "B10",
    name: "Cool Silver Grey Seamless",
    hex: "#8A9197",
    badge: "Loft Finish",
    image: monoB10Img,
    colorFamily: "Grey / Slate",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Commercial & Showroom"],
    useCase: "Stain & Chemical Proof",
    problemSolved: "Brightens industrial brick and loft interiors without stark coldness",
    description:
      "Balanced cool silver-grey (#8A9197) monolithic coat ideal for airy lofts, brick-accent studios, workspaces, and laundry zones.",
    bestFor: ["Loft living", "Modern workspaces", "Creative studios"],
    rating: 4.8,
    searchTags: ["b10", "cool silver grey", "silver grey", "#8a9197", "loft", "studio", "laundry"],
  },
  {
    code: "B11",
    name: "Muted Sage Green Seamless",
    hex: "#8F9779",
    badge: "Biophilic Calm",
    image: monoB11Img,
    colorFamily: "Green / Sage",
    places: ["Bedroom & Studio", "Living Room & Foyer", "Puja & Courtyard"],
    useCase: "Seamless Luxury",
    problemSolved: "Pairs serene foliage hues with waterproof indoor-outdoor durability",
    description:
      "Restful muted sage-green (#8F9779) seamless epoxy finish designed for tranquil study rooms, botanical sunrooms, and biophilic homes.",
    bestFor: ["Tranqil studies", "Sunrooms", "Biophilic interiors"],
    rating: 4.9,
    defaultFinish: "Satin Matte",
    searchTags: ["b11", "muted sage green", "sage green", "green", "#8f9779", "biophilic", "study", "sunroom"],
  },
  {
    code: "B12",
    name: "Deep Industrial Blue Seamless",
    hex: "#1E3A5F",
    badge: "Studio & Workshop",
    image: monoB12Img,
    colorFamily: "Blue / Gold",
    places: ["Bedroom & Studio", "Commercial & Showroom", "Factory & Warehouse"],
    useCase: "Heavy Impact & Forklift",
    problemSolved: "Resists heavy workbench impact, solvent drops, and continuous foot traffic",
    description:
      "Rich deep industrial blue (#1E3A5F) thick-build coat for makerspaces, design workshops, tech hubs, and busy commercial bays.",
    bestFor: ["Creative studios", "Workshops", "Commercial interiors"],
    rating: 4.9,
    heavyDuty: true,
    defaultFinish: "Satin Matte",
    searchTags: ["b12", "deep industrial blue", "deep blue", "navy", "#1e3a5f", "workshop", "studio", "commercial"],
  },
  {
    code: "B13",
    name: "Clean Light Blue Seamless",
    hex: "#A2C2E8",
    badge: "Hygienic Anti-Microbial",
    image: monoB13Img,
    colorFamily: "Blue / Gold",
    places: ["Bedroom & Studio", "Commercial & Showroom", "Living Room & Foyer"],
    useCase: "Stain & Chemical Proof",
    problemSolved: "Provides non-porous germ-free cleaning with calming pastel cheer",
    description:
      "Hygienic light sky-blue (#A2C2E8) seamless epoxy coating ideal for clinics, pediatric wards, nurseries, kids rooms, and schools.",
    bestFor: ["Clinics & healthcare", "Kids rooms", "Classrooms & creches"],
    rating: 4.8,
    searchTags: ["b13", "clean light blue", "light blue", "sky blue", "#a2c2e8", "healthcare", "pediatric", "kids", "school"],
  },
  {
    code: "B14",
    name: "Heritage Terracotta Seamless",
    hex: "#C35232",
    badge: "Bengal Heritage",
    image: monoB14Img,
    colorFamily: "Warm Earth / Rust",
    places: ["Puja & Courtyard", "Kitchen & Dining", "Bathroom & Balcony", "Living Room & Foyer"],
    useCase: "Seamless Luxury",
    problemSolved: "Captures classic Bengal red-oxide warmth with zero cracking or damp chalking",
    description:
      "Earthy terracotta (#C35232) seamless floor celebrating heritage Bengali courtyards, brick arches, dining halls, and covered terraces.",
    bestFor: ["Heritage dining halls", "Puja courtyards", "Covered terraces"],
    rating: 5.0,
    searchTags: ["b14", "terracotta", "red oxide", "bengal heritage", "#c35232", "dining", "courtyard", "terrace"],
  },
  {
    code: "B15",
    name: "Cream-Coloured Seamless",
    hex: "#FFFDD0",
    badge: "Open-Plan Glow",
    image: monoB15Img,
    colorFamily: "White / Ivory",
    places: ["Kitchen & Dining", "Living Room & Foyer"],
    useCase: "Stain & Chemical Proof",
    problemSolved: "Resists kitchen grease while brightening open dining spaces continuously",
    description:
      "Crisp warm cream-coloured (#FFFDD0) high-build epoxy coat crafted for luxury modular kitchens, dining islands, and bright living areas.",
    bestFor: ["Modular kitchens", "Dining areas", "Open-plan homes"],
    rating: 4.8,
    searchTags: ["b15", "cream-coloured", "cream", "#fffdd0", "kitchen", "dining", "open plan"],
  },
  {
    code: "B16",
    name: "Minimalist Bone Neutral Seamless",
    hex: "#E5E0D8",
    badge: "Architectural Bone",
    image: monoB16Img,
    colorFamily: "White / Ivory",
    places: ["Living Room & Foyer", "Bedroom & Studio"],
    useCase: "Seamless Luxury",
    problemSolved: "Creates serene gallery continuity across indoor-balcony transitions",
    description:
      "Warm bone-white (#E5E0D8) seamless epoxy coating engineered for peaceful minimalist living rooms, sunlit apartments, and lounges.",
    bestFor: ["Minimalist living rooms", "Balcony-linked halls", "Quiet lounges"],
    rating: 4.9,
    defaultFinish: "Satin Matte",
    searchTags: ["b16", "minimalist living-room", "bone", "off white", "#e5e0d8", "living room", "minimalist"],
  },
  {
    code: "B17",
    name: "Contemporary Retail Slate Seamless",
    hex: "#3A3D40",
    badge: "Showroom Tough",
    image: monoB17Img,
    colorFamily: "Grey / Slate",
    places: ["Commercial & Showroom", "Garage & Parking"],
    useCase: "Stain & Chemical Proof",
    problemSolved: "Withstands heavy commercial footfall while spotlighting retail displays",
    description:
      "Rich retail-charcoal (#3A3D40) wear-resistant epoxy system designed specifically for fashion boutiques, lifestyle stores, and showrooms.",
    bestFor: ["Retail boutiques", "Brand showrooms", "Commercial lobbies"],
    rating: 4.9,
    heavyDuty: true,
    defaultFinish: "Satin Matte",
    searchTags: ["b17", "retail-store", "boutique", "showroom", "#3a3d40", "commercial", "charcoal"],
  },
  {
    code: "B18",
    name: "Small Workshop Slate Seamless",
    hex: "#4F585E",
    badge: "Workshop Armor",
    image: monoB18Img,
    colorFamily: "Grey / Slate",
    places: ["Factory & Warehouse", "Garage & Parking", "Bedroom & Studio"],
    useCase: "Heavy Impact & Forklift",
    problemSolved: "Shrugs off dropped tools, grease, and heavy bench loads effortlessly",
    description:
      "Rugged slate-blue grey (#4F585E) high-impact seamless coating tailored for makerspaces, fabrication studios, and home workshops.",
    bestFor: ["Makerspaces", "Craft workshops", "Tool garages"],
    rating: 4.9,
    heavyDuty: true,
    defaultFinish: "Satin Matte",
    searchTags: ["b18", "small workshop", "workshop slate", "#4f585e", "makerspace", "garage", "artisan"],
  },
  {
    code: "B19",
    name: "Clean Utility Off-White Seamless",
    hex: "#EFECE7",
    badge: "Detergent Proof",
    image: monoB19Img,
    colorFamily: "White / Ivory",
    places: ["Bathroom & Balcony", "Kitchen & Dining"],
    useCase: "Stain & Chemical Proof",
    problemSolved: "Prevents detergent damp stains and mold in wet utility & laundry spaces",
    description:
      "Bright waterproof off-white (#EFECE7) seamless epoxy system built for laundry rooms, wet utility counters, and domestic back-of-house areas.",
    bestFor: ["Laundry rooms", "Utility corridors", "Wet pantries"],
    rating: 4.8,
    defaultFinish: "Satin Matte",
    searchTags: ["b19", "clean utility-room", "off-white", "#efece7", "laundry", "utility", "waterproof"],
  },
  {
    code: "B20",
    name: "Royal Sapphire Blue Seamless",
    hex: "#0B3C5D",
    badge: "Signature Lounge",
    image: monoB20Img,
    colorFamily: "Blue / Gold",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Commercial & Showroom"],
    useCase: "Seamless Luxury",
    problemSolved: "Pairs regal Prussian-blue depth with scratch-resistant everyday usability",
    description:
      "Prestigious royal sapphire-blue (#0B3C5D) monolithic resin floor designed for private libraries, executive suites, and statement lounges.",
    bestFor: ["Private libraries", "Executive lounges", "Statement studies"],
    rating: 5.0,
    searchTags: ["b20", "royal blue", "sapphire", "prussian blue", "#0b3c5d", "library", "lounge"],
  },
];

function buildMonocolorProduct(spec: MonocolorDesignSpec): CatalogProduct {
  const isHeavy = Boolean(spec.heavyDuty);
  return {
    id: `mono-${spec.code.toLowerCase()}`,
    name: `${spec.name} (${spec.code})`,
    category: "Monocolor Seamless",
    badge: spec.badge,
    shortProblemSolved: spec.problemSolved,
    description: spec.description,
    fullDescription: `${spec.description} Engineered with diamond substrate grinding, moisture-barrier priming, and high-solids ${spec.hex} uniform resin pour for seamless durability.`,
    image: spec.image,
    bgGradient: `linear-gradient(135deg, ${spec.hex} 0%, #1c1917 140%)`,
    rating: spec.rating,
    colorFamily: spec.colorFamily,
    places: spec.places,
    useCase: spec.useCase,
    bestFor: spec.bestFor,
    cureTime: isHeavy ? "36 hrs heavy foot/tool traffic" : "24 hrs light foot traffic",
    warranty: isHeavy ? "5-year commercial wear bond" : "4-year color & adhesion shield",
    uvRating: "4.8 / 5 (UV Stabilized)",
    antiSlip: spec.defaultFinish === "Satin Matte" ? "R10 Satin Grip" : "R9–R10 Option",
    durability: isHeavy ? "16+ yrs heavy studio/retail" : "12+ yrs residential luxury",
    designCode: spec.code,
    primaryHex: spec.hex,
    variant: spec.defaultFinish === "Satin Matte" ? "Matte Finish" : "High Gloss",
    searchTags: spec.searchTags,
    thicknessOptions: isHeavy
      ? [
          { label: "5.0 mm", mm: 5.0, pricePerSqFt: 165, note: "5mm Industrial warehouse coat" },
          { label: "6.0 mm", mm: 6.0, pricePerSqFt: 185, note: "6mm Heavy workshop impact" },
        ]
      : [
          { label: "3.0 mm", mm: 3.0, pricePerSqFt: 120, note: "Standard 3mm monocolor self-level" },
        ],
    finishOptions:
      spec.defaultFinish === "Satin Matte"
        ? [
            { label: "Satin Matte", delta: 0 },
            { label: "Mirror Gloss", delta: 10 },
          ]
        : [
            { label: "Mirror Gloss", delta: 0 },
            { label: "Satin Matte", delta: 10 },
          ],
    colorSwatches: [
      { name: `${spec.code} Exact (${spec.hex})`, hex: spec.hex },
      { name: "Warm Ivory Trim", hex: "#EDE6D6" },
      { name: "Charcoal Border", hex: "#3A3D40" },
    ],
  };
}

const MONO_SEAMLESS_PRODUCTS: CatalogProduct[] = MONO_SEAMLESS_SPECS.map(buildMonocolorProduct);

interface MetallicFlowDesignSpec {
  code: string;
  name: string;
  variant: "High Gloss" | "Mid Gloss" | "Matte Finish";
  primaryHex: string;
  secondaryHex: string;
  image: string;
  colorFamily: Exclude<ColorFamily, "All">;
  places: Exclude<PlaceCategory, "All">[];
  badge: string;
  problemSolved: string;
  description: string;
  bestFor: string[];
  rating: number;
  searchTags: string[];
}

const METALLIC_FLOW_SPECS: MetallicFlowDesignSpec[] = [
  {
    code: "M1",
    name: "Black & Liquid Gold Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#141416",
    secondaryHex: "#D4AF37",
    image: flowM1Img,
    colorFamily: "Black / Gold",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Bedroom & Studio"],
    badge: "Flagship Luxury",
    problemSolved: "Transforms uneven slabs into mirror obsidian with flowing gold movement",
    description:
      "Rich molten gold and deep obsidian metallic swirl self-leveling into a mirror-bright glass finish for flagship living halls.",
    bestFor: ["Penthouse foyers", "Living halls", "Luxury showrooms"],
    rating: 5.0,
    searchTags: ["m1", "m1-hg", "black gold", "liquid gold", "high gloss", "obsidian", "living room"],
  },
  {
    code: "M2",
    name: "Charcoal & Silver Metallic Flow",
    variant: "Mid Gloss",
    primaryHex: "#464B50",
    secondaryHex: "#C0C6CC",
    image: flowM2Img,
    colorFamily: "Grey / Slate",
    places: ["Bedroom & Studio", "Commercial & Showroom", "Living Room & Foyer"],
    badge: "Satin Metallic",
    problemSolved: "Softens glare in sunlit home offices while disguising rolling chair marks",
    description:
      "Sophisticated charcoal and brushed silver metallic flow cured in a balanced mid-gloss sheen for modern studios and cabins.",
    bestFor: ["Architectural studies", "Executive offices", "Contemporary bedrooms"],
    rating: 4.9,
    searchTags: ["m2", "m2-mg", "charcoal silver", "mid gloss", "study", "office", "grey"],
  },
  {
    code: "M3",
    name: "White & Pearl Metallic Flow",
    variant: "Matte Finish",
    primaryHex: "#EAE6DF",
    secondaryHex: "#C7B8A5",
    image: flowM3Img,
    colorFamily: "White / Ivory",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Puja & Courtyard"],
    badge: "Non-Reflective Pearl",
    problemSolved: "Delivers serene alabaster cloud swirls without overhead light glare",
    description:
      "Subtle natural pearl and alabaster white metallic waves finished in a velvet non-reflective matte topcoat.",
    bestFor: ["Airy living halls", "Serene bedrooms", "Yoga & wellness studios"],
    rating: 4.9,
    searchTags: ["m3", "m3-mf", "white pearl", "matte finish", "alabaster", "ivory", "calm"],
  },
  {
    code: "M4",
    name: "Ocean Blue & Silver Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#0F5278",
    secondaryHex: "#B5CDD8",
    image: flowM4Img,
    colorFamily: "Blue / Gold",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Bathroom & Balcony"],
    badge: "Coastal Depth",
    problemSolved: "Creates radiant deep-water luminance over damp-prone ground-floor slabs",
    description:
      "Deep ocean-teal blue and liquid silver pigments swirling into a dramatic mirror high-gloss flow.",
    bestFor: ["Living lounges", "Boutique spas", "Luxury dining halls"],
    rating: 5.0,
    searchTags: ["m4", "m4-hg", "ocean blue", "silver", "teal", "high gloss", "water depth"],
  },
  {
    code: "M5",
    name: "Deep Navy & Copper Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#132B47",
    secondaryHex: "#B87333",
    image: flowM5Img,
    colorFamily: "Blue / Gold",
    places: ["Living Room & Foyer", "Kitchen & Dining", "Commercial & Showroom"],
    badge: "Nocturne Copper",
    problemSolved: "Pairs rich midnight navy depth with warm oxidized copper highlights",
    description:
      "Hand-troweled midnight navy base laced with burnished metallic copper rivers sealed under diamond-clear gloss.",
    bestFor: ["Dining halls", "Executive lounges", "Designer homes"],
    rating: 4.9,
    searchTags: ["m5", "m5-hg", "deep navy", "copper", "high gloss", "dining", "navy blue"],
  },
  {
    code: "M6",
    name: "Emerald Green & Gold Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#0F5E44",
    secondaryHex: "#D4AF37",
    image: flowM6Img,
    colorFamily: "Green / Sage",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Puja & Courtyard"],
    badge: "Royal Emerald",
    problemSolved: "Turns ordinary concrete into vibrant jewel-toned gemstone marble",
    description:
      "Lustrous emerald green and metallic gold veins flowing continuously in a deep optical high-gloss pour.",
    bestFor: ["Signature libraries", "Living rooms", "Boutique hospitality"],
    rating: 5.0,
    searchTags: ["m6", "m6-hg", "emerald green", "gold", "high gloss", "green", "library"],
  },
  {
    code: "M7",
    name: "Sea Green & Charcoal Metallic Flow",
    variant: "Mid Gloss",
    primaryHex: "#1F5F5B",
    secondaryHex: "#2A3033",
    image: flowM7Img,
    colorFamily: "Green / Sage",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Commercial & Showroom"],
    badge: "Lagoon Mid-Gloss",
    problemSolved: "Balances organic coastal greens with low-glare everyday livability",
    description:
      "Sea-green lagoon swirls grounded by dark charcoal plumes in a resilient satin mid-gloss architectural finish.",
    bestFor: ["Family lounges", "Studios", "Sunrooms"],
    rating: 4.9,
    searchTags: ["m7", "m7-mg", "sea green", "charcoal", "mid gloss", "teal green"],
  },
  {
    code: "M8",
    name: "Bronze & Black Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#4A331C",
    secondaryHex: "#18181A",
    image: flowM8Img,
    colorFamily: "Black / Gold",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Commercial & Showroom"],
    badge: "Warm Obsidian",
    problemSolved: "Brings dark espresso-bronze richness that hides daily footmarks cleanly",
    description:
      "Warm antique bronze waves drifting through deep jet-black metallic resin in a flawless mirror coat.",
    bestFor: ["Private lounges", "Luxury villas", "Boutique lobbies"],
    rating: 4.9,
    searchTags: ["m8", "m8-hg", "bronze", "black", "high gloss", "espresso", "dark bronze"],
  },
  {
    code: "M9",
    name: "Oxidized Copper & Rust Metallic Flow",
    variant: "Matte Finish",
    primaryHex: "#8B442A",
    secondaryHex: "#437C74",
    image: flowM9Img,
    colorFamily: "Warm Earth / Rust",
    places: ["Living Room & Foyer", "Puja & Courtyard", "Commercial & Showroom"],
    badge: "Artisan Patina",
    problemSolved: "Replicates weathered patina metal in a slip-conscious non-reflective matte seal",
    description:
      "Earthy oxidized verdigris patina and warm rust-copper veins poured seamless in a zero-glare matte armor coat.",
    bestFor: ["Art galleries", "Heritage homes", "Boutique cafes"],
    rating: 5.0,
    searchTags: ["m9", "m9-mf", "oxidized copper", "rust", "patina", "matte finish", "verdigris"],
  },
  {
    code: "M10",
    name: "Amethyst & Gold Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#4E2A84",
    secondaryHex: "#D4AF37",
    image: flowM10Img,
    colorFamily: "Purple / Amethyst",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Commercial & Showroom"],
    badge: "Home Cinema Glow",
    problemSolved: "Adds jewel-grade theatrical drama without acoustic-harsh tiles",
    description:
      "Deep royal amethyst purple swirled with molten champagne-gold rivers for home theatres, bars, and feature halls.",
    bestFor: ["Home theatres", "Cocktail lounges", "Luxury suites"],
    rating: 5.0,
    searchTags: ["m10", "m10-hg", "amethyst", "purple", "gold", "high gloss", "home theatre"],
  },
  {
    code: "M11",
    name: "Sage & Liquid Platinum Metallic Flow",
    variant: "Matte Finish",
    primaryHex: "#7A8A6E",
    secondaryHex: "#D1D5D8",
    image: flowM11Img,
    colorFamily: "Green / Sage",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Puja & Courtyard"],
    badge: "Botanical Matte",
    problemSolved: "Calms bright sunrooms with earthy sage mist and non-slip matte texture",
    description:
      "Soft botanical sage green and liquid platinum ribbons finished in a completely glare-free matte topcoat.",
    bestFor: ["Biophilic lounges", "Sunrooms", "Quiet libraries"],
    rating: 4.9,
    searchTags: ["m11", "m11-mf", "sage", "platinum", "green", "matte finish", "botanical"],
  },
  {
    code: "M12",
    name: "Burnt Amber & Gold Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#8C4716",
    secondaryHex: "#E0A838",
    image: flowM12Img,
    colorFamily: "Warm Earth / Rust",
    places: ["Living Room & Foyer", "Kitchen & Dining", "Commercial & Showroom"],
    badge: "Amber Mirror",
    problemSolved: "Warm glowing amber depth hides timber dust and complements teak wood",
    description:
      "Rich burnt-amber resin veined with sunlit metallic gold in a liquid-glass high-gloss finish for warm lounges.",
    bestFor: ["Game lounges", "Wood-accent villas", "Showrooms"],
    rating: 5.0,
    searchTags: ["m12", "m12-hg", "burnt amber", "amber gold", "high gloss", "warm amber"],
  },
  {
    code: "M13",
    name: "Copper & Pewter Mid-Gloss Flow",
    variant: "Mid Gloss",
    primaryHex: "#7D4B32",
    secondaryHex: "#6D7278",
    image: flowM13Img,
    colorFamily: "Warm Earth / Rust",
    places: ["Kitchen & Dining", "Living Room & Foyer", "Commercial & Showroom"],
    badge: "Balanced Satin",
    problemSolved: "Resists dining spills and chair abrasion without mirror reflection glare",
    description:
      "Warm burnished copper and cool pewter mineral clouds balanced in a clean satin mid-gloss finish.",
    bestFor: ["Dining rooms", "Modern kitchens", "Warm workspaces"],
    rating: 4.9,
    searchTags: ["m13", "m13-mg", "copper pewter", "mid gloss", "dining", "warm grey"],
  },
  {
    code: "M14",
    name: "Copper & Pewter High-Gloss Flow",
    variant: "High Gloss",
    primaryHex: "#8A4F30",
    secondaryHex: "#7A7E85",
    image: flowM14Img,
    colorFamily: "Warm Earth / Rust",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Kitchen & Dining"],
    badge: "Mirror Copper",
    problemSolved: "Reflects warm interior lighting seamlessly across large open halls",
    description:
      "Rich metallic copper and pewter waves poured at gallery clarity for high-impact residential foyers and libraries.",
    bestFor: ["Grand living halls", "Private libraries", "Luxury reception rooms"],
    rating: 5.0,
    searchTags: ["m14", "m14-hg", "copper pewter", "high gloss", "mirror gloss", "library"],
  },
  {
    code: "M15",
    name: "Charcoal & Tin Matte Metallic Flow",
    variant: "Matte Finish",
    primaryHex: "#3E4246",
    secondaryHex: "#8C9298",
    image: flowM15Img,
    colorFamily: "Grey / Slate",
    places: ["Bedroom & Studio", "Living Room & Foyer", "Commercial & Showroom"],
    badge: "Graphite Matte",
    problemSolved: "Prevents glare in media & billiards rooms while hiding traffic scuffs",
    description:
      "Dark slate-charcoal and brushed tin metallic swirls finished in a serene architectural non-reflective matte.",
    bestFor: ["Media & games rooms", "Master bedrooms", "Design studios"],
    rating: 4.9,
    searchTags: ["m15", "m15-mf", "charcoal tin", "matte finish", "dark grey", "games room"],
  },
  {
    code: "M16",
    name: "Titanium & Steel Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#5B636B",
    secondaryHex: "#B8C0C8",
    image: flowM16Img,
    colorFamily: "Grey / Slate",
    places: ["Commercial & Showroom", "Living Room & Foyer", "Garage & Parking"],
    badge: "Industrial Chrome",
    problemSolved: "Combines heavy wear strength with sleek liquid-titanium showroom style",
    description:
      "Cool titanium and liquid steel metallic currents locked under high-build UV-resistant gloss armor.",
    bestFor: ["Corporate receptions", "Auto showrooms", "Loft residences"],
    rating: 4.9,
    searchTags: ["m16", "m16-hg", "titanium steel", "high gloss", "silver grey", "commercial"],
  },
  {
    code: "M17",
    name: "Platinum & Slate Mid-Gloss Flow",
    variant: "Mid Gloss",
    primaryHex: "#7E858C",
    secondaryHex: "#434A52",
    image: flowM17Img,
    colorFamily: "Grey / Slate",
    places: ["Commercial & Showroom", "Bedroom & Studio", "Living Room & Foyer"],
    badge: "Boardroom Satin",
    problemSolved: "Handles conference chairs cleanly with crisp low-glare platinum movement",
    description:
      "Light platinum silver ribboned across deep slate grey pigments in a durable mid-gloss studio coat.",
    bestFor: ["Boardrooms", "Studio offices", "Contemporary apartments"],
    rating: 4.8,
    searchTags: ["m17", "m17-mg", "platinum slate", "mid gloss", "boardroom", "grey"],
  },
  {
    code: "M18",
    name: "Apricot & Coral Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#D97A54",
    secondaryHex: "#E8B878",
    image: flowM18Img,
    colorFamily: "Warm Earth / Rust",
    places: ["Living Room & Foyer", "Kitchen & Dining", "Puja & Courtyard"],
    badge: "Bengal Terracotta Glow",
    problemSolved: "Infuses arched Bengali interiors with glowing coral warmth and zero grout",
    description:
      "Radiant apricot, terracotta coral, and peach shimmer flowing in a lustrous high-gloss mirror resin pour.",
    bestFor: ["Heritage villas", "Bright dining spaces", "Feature living halls"],
    rating: 5.0,
    searchTags: ["m18", "m18-hg", "apricot coral", "peach", "terracotta", "high gloss", "heritage"],
  },
  {
    code: "M19",
    name: "Jade & Gold Mid-Gloss Flow",
    variant: "Mid Gloss",
    primaryHex: "#1E5C45",
    secondaryHex: "#D4AF37",
    image: flowM19Img,
    colorFamily: "Green / Sage",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Bedroom & Studio"],
    badge: "Jade Mineral",
    problemSolved: "Captures authentic carved-jade veining with warm satin touch",
    description:
      "Deep forest jade and warm metallic gold pigments swirling in an understated satin mid-gloss finish.",
    bestFor: ["Quiet lounges", "Library suites", "Wellness studios"],
    rating: 4.9,
    searchTags: ["m19", "m19-mg", "jade gold", "green", "mid gloss", "jade"],
  },
  {
    code: "M20",
    name: "Amethyst & Silver Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#59358C",
    secondaryHex: "#C8CDD4",
    image: flowM20Img,
    colorFamily: "Purple / Amethyst",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Commercial & Showroom"],
    badge: "Violet Shimmer",
    problemSolved: "Delivers dramatic violet-silver depth for creative & boutique floors",
    description:
      "Luminous amethyst violet and crisp liquid-silver swirls finished in a jewel-bright optical high-gloss pour.",
    bestFor: ["Design salons", "Penthouse living rooms", "Creative studios"],
    rating: 4.9,
    searchTags: ["m20", "m20-hg", "amethyst silver", "purple", "violet", "high gloss"],
  },
  {
    code: "M21",
    name: "Crimson & Gold Metallic Flow",
    variant: "High Gloss",
    primaryHex: "#7D1E1E",
    secondaryHex: "#D4AF37",
    image: flowM21Img,
    colorFamily: "Warm Earth / Rust",
    places: ["Living Room & Foyer", "Puja & Courtyard", "Commercial & Showroom"],
    badge: "Sindoor Gold",
    problemSolved: "Celebrates bold vermilion-crimson luxury without stain-prone stone upkeep",
    description:
      "Dramatic crimson red and liquid gold pigments flowing together in a regal high-gloss Bengal signature floor.",
    bestFor: ["Festive foyers", "Boutique showrooms", "Grand lounges"],
    rating: 5.0,
    searchTags: ["m21", "m21-hg", "crimson gold", "red gold", "sindoor", "high gloss", "luxury"],
  },
];

function buildMetallicFlowProduct(spec: MetallicFlowDesignSpec): CatalogProduct {
  const finishByVariant: Record<MetallicFlowDesignSpec["variant"], FinishOption[]> = {
    "High Gloss": [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Velvet Pearl", delta: 10 },
      { label: "Satin Matte", delta: 15 },
    ],
    "Mid Gloss": [
      { label: "Velvet Pearl", delta: 0 },
      { label: "Mirror Gloss", delta: 15 },
      { label: "Satin Matte", delta: 10 },
    ],
    "Matte Finish": [
      { label: "Satin Matte", delta: 0 },
      { label: "Velvet Pearl", delta: 10 },
      { label: "Mirror Gloss", delta: 15 },
    ],
  };

  const baseRates =
    spec.variant === "High Gloss"
      ? [195, 235, 280]
      : spec.variant === "Mid Gloss"
        ? [180, 220, 265]
        : [175, 210, 255];

  return {
    id: `flow-${spec.code.toLowerCase()}`,
    name: `${spec.name} (${spec.code})`,
    category: "Flawless Flow",
    badge: `${spec.badge} • ${spec.variant}`,
    shortProblemSolved: spec.problemSolved,
    description: spec.description,
    fullDescription: `${spec.description} Installed with diamond slab profiling, moisture vapor primer, hand-swirled metallic base pour, and protective ${spec.variant.toLowerCase()} polyurethane wear shield.`,
    image: spec.image,
    bgGradient: `linear-gradient(135deg, ${spec.primaryHex} 0%, ${spec.secondaryHex} 100%)`,
    rating: spec.rating,
    colorFamily: spec.colorFamily,
    places: spec.places,
    useCase: "Seamless Luxury",
    bestFor: spec.bestFor,
    cureTime: "48 hrs full metallic cure",
    warranty: "5-year UV & clarity shield",
    uvRating: "5.0 / 5 (UV Shield)",
    antiSlip: spec.variant === "Matte Finish" ? "R10–R11 Grip" : "R9–R10 Option",
    durability: "18+ yrs UV stable",
    designCode: spec.code,
    primaryHex: spec.primaryHex,
    variant: spec.variant,
    searchTags: spec.searchTags,
    thicknessOptions: [
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: baseRates[2], note: "5mm Flow pattern pour" },
    ],
    finishOptions: finishByVariant[spec.variant],
    colorSwatches: [
      { name: `${spec.code} Primary`, hex: spec.primaryHex },
      { name: "Metallic Accent", hex: spec.secondaryHex },
      { name: "Obsidian Seal", hex: "#140e09" },
    ],
  };
}

const METALLIC_FLOW_PRODUCTS: CatalogProduct[] = METALLIC_FLOW_SPECS.map(
  buildMetallicFlowProduct,
);

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "mono-pure",
    name: "Pure Seamless Monocolor",
    category: "Monocolor Seamless",
    badge: "Dust-Free Solid",
    shortProblemSolved: "Eliminates cracked tile grout & concrete dusting",
    description:
      "A clean, uniform monolithic resin floor built for utility rooms, clinics, kitchens, and clean commercial interiors.",
    fullDescription:
      "Replaces porous concrete and dirty tile joints with a washable, bacteria-resistant single sheet of uniform pigment sealed for daily domestic or commercial wear.",
    image: basicEpoxyImg,
    bgGradient: "linear-gradient(135deg, #e7dfd3 0%, #cfc4b4 100%)",
    rating: 4.8,
    colorFamily: "White / Ivory",
    places: ["Kitchen & Dining", "Commercial & Showroom", "Bedroom & Studio"],
    useCase: "Stain & Chemical Proof",
    bestFor: ["Utility rooms", "Clinics", "Clean retail shops"],
    cureTime: "24 hrs foot traffic",
    warranty: "4-year adhesion warranty",
    uvRating: "4.6 / 5",
    antiSlip: "R9–R10 Option",
    durability: "12+ yrs domestic & light retail",
    thicknessOptions: [
      { label: "3.0 mm", mm: 3.0, pricePerSqFt: 120, note: "Standard 3mm monocolor self-level" },
    ],
    finishOptions: [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Satin Matte", delta: 10 },
    ],
    colorSwatches: [
      { name: "Ivory Howrah", hex: "#e7dfd3" },
      { name: "Pebble Grey", hex: "#9da3a8" },
      { name: "Terracotta Sand", hex: "#c78663" },
    ],
  },
  {
    id: "mono-industrial-6mm",
    name: "Heavy-Duty 5mm–6mm Industrial Monocolor",
    category: "Monocolor Seamless",
    badge: "Forklift Rated",
    shortProblemSolved: "Handles forklifts, oil spills & >60 N/mm² loads",
    description:
      "High-build 5mm to 6mm self-leveling screed and monocolor armor engineered for factories, warehouses, and auto workshops.",
    fullDescription:
      "Built with diamond floor grinding, solvent-free vapor primer, quartz-filled screed body coat, and chemical-resistant topcoat for continuous heavy machinery.",
    image: industrialEpoxyImg,
    bgGradient: "linear-gradient(135deg, #64748b 0%, #334155 100%)",
    rating: 4.9,
    colorFamily: "Grey / Slate",
    places: ["Factory & Warehouse", "Garage & Parking"],
    useCase: "Heavy Impact & Forklift",
    bestFor: ["Factories", "Warehouses", "Auto workshops"],
    cureTime: "48 hrs heavy load",
    warranty: "7-year structural bond",
    uvRating: "4.7 / 5",
    antiSlip: "R10 Industrial",
    durability: "20+ yrs industrial load",
    thicknessOptions: [
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 165, note: "5mm Industrial warehouse coat" },
      { label: "6.0 mm", mm: 6.0, pricePerSqFt: 185, note: "6mm Forklift & heavy machinery" },
    ],
    finishOptions: [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Satin Matte", delta: 10 },
    ],
    colorSwatches: [
      { name: "RAL 7035 Grey", hex: "#c5c9c7" },
      { name: "Safety Green", hex: "#3d7a5a" },
      { name: "Factory Slate", hex: "#5a636a" },
    ],
  },
  ...MONO_SEAMLESS_PRODUCTS,
  {
    id: "smoky-graphite",
    name: "Smoky Graphite & Silver Drift",
    category: "Smoky Swirl",
    badge: "Masks Scuffs",
    shortProblemSolved: "Camouflages foot traffic & subfloor imperfections",
    description:
      "Soft misty metallic-smoke layers suspended in clear resin for dramatic movement without harsh contrast.",
    fullDescription:
      "Hand-feathered charcoal, pewter, and silver smoke pigments create depth that naturally hides dust and daily shoe marks in high-traffic living areas and salons.",
    image: metallicEpoxyImg,
    bgGradient: "linear-gradient(135deg, #3f3f46 0%, #18181b 60%, #09090b 100%)",
    rating: 4.9,
    colorFamily: "Black / Gold",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Bedroom & Studio"],
    useCase: "Seamless Luxury",
    bestFor: ["Living rooms", "Salons", "Creative studios"],
    cureTime: "48 hrs full cure",
    warranty: "5-year gloss & bond",
    uvRating: "4.9 / 5",
    antiSlip: "R9–R10 Shield",
    durability: "15+ yrs high traffic",
    thicknessOptions: [
      { label: "2.5 mm", mm: 2.5, pricePerSqFt: 165, note: "Standard smoky" },
      { label: "3.5 mm", mm: 3.5, pricePerSqFt: 205, note: "Deep mist layer" },
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 250, note: "Ultra-mirror build" },
    ],
    finishOptions: [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Satin Matte", delta: 15 },
    ],
    colorSwatches: [
      { name: "Smoke Charcoal", hex: "#383b40" },
      { name: "Copper Mist", hex: "#8c5638" },
      { name: "Pearl Fog", hex: "#b8bdc2" },
    ],
  },
  {
    id: "flow-rust-gold",
    name: "Rust & Gold Flawless Flow",
    category: "Flawless Flow",
    badge: "Zero-Ripple Pour",
    shortProblemSolved: "Corrects uneven slabs into glass-flat luxury",
    description:
      "Self-leveling flawless pour blending oxidized rust copper and molten gold veins with mirror-grade optical clarity.",
    fullDescription:
      "Designed to level minor substrate dips into a liquid-glass surface that reflects architectural lighting cleanly and wipes dry in seconds.",
    image: customRustGoldImg,
    bgGradient: "linear-gradient(135deg, #7c2d12 0%, #9a3412 50%, #451a03 100%)",
    rating: 5.0,
    colorFamily: "Warm Earth / Rust",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Bedroom & Studio"],
    useCase: "Seamless Luxury",
    bestFor: ["Boutique lobbies", "Master suites", "Designer homes"],
    cureTime: "48 hrs full cure",
    warranty: "5-year UV-stable coat",
    uvRating: "5.0 / 5 (UV Shield)",
    antiSlip: "R9–R10 Coat",
    durability: "18+ yrs UV stable",
    thicknessOptions: [
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 265, note: "5mm Flow pattern gallery pour" },
    ],
    finishOptions: [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Satin Matte", delta: 20 },
    ],
    colorSwatches: [
      { name: "Rust & Gold", hex: "#9e4822" },
      { name: "Amber Charcoal", hex: "#4a3328" },
      { name: "Champagne Vein", hex: "#d6b376" },
    ],
  },
  {
    id: "flow-warehouse-bay",
    name: "High-Bay Safety Flawless Flow",
    category: "Flawless Flow",
    badge: "Zone Marked",
    shortProblemSolved: "Brightens dark bays & resists tyre/chemical wear",
    description:
      "Light-reflective self-leveling flow system with integrated safety aisle striping for logistics and pharma hubs.",
    fullDescription:
      "Turns dusty concrete aisles into bright, high-reflectivity work zones with abrasion-proof bay striping and chemical spill protection.",
    image: warehouseEpoxyImg,
    bgGradient: "linear-gradient(135deg, #cbd5e1 0%, #64748b 100%)",
    rating: 4.8,
    colorFamily: "Grey / Slate",
    places: ["Factory & Warehouse", "Garage & Parking", "Commercial & Showroom"],
    useCase: "Stain & Chemical Proof",
    bestFor: ["Logistics hubs", "Pharma storage", "Service bays"],
    cureTime: "36 hrs operational",
    warranty: "5-year abrasion warranty",
    uvRating: "4.7 / 5",
    antiSlip: "R10 Gloss",
    durability: "15+ yrs bay traffic",
    thicknessOptions: [
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 175, note: "5mm Flow pattern factory coat" },
    ],
    finishOptions: [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Satin Matte", delta: 15 },
    ],
    colorSwatches: [
      { name: "Cool Silver", hex: "#b2b8be" },
      { name: "Cleanroom White", hex: "#eef0f2" },
      { name: "Bay Blue", hex: "#365f82" },
    ],
  },
  ...METALLIC_FLOW_PRODUCTS,
  {
    id: "marble-carrara",
    name: "White Carrara Marble",
    category: "Marble-Inspired",
    badge: "Zero Stain Stone",
    shortProblemSolved: "Italian marble elegance without porosity or repolishing",
    description:
      "Seamless white resin base infused with delicate grey mineral veining replicating classic Italian Carrara marble.",
    fullDescription:
      "Unlike natural marble that stains with turmeric, coffee, or acid cleaners, this non-porous resin marble reflects ambient light while staying 100% stain-proof.",
    bgGradient: "radial-gradient(circle at 20% 30%, #ffffff 0%, #f1f5f9 55%, #cbd5e1 100%)",
    rating: 4.9,
    colorFamily: "White / Ivory",
    places: ["Living Room & Foyer", "Bedroom & Studio", "Commercial & Showroom"],
    useCase: "Seamless Luxury",
    bestFor: ["Master bedrooms", "Living rooms", "Clinics & boutiques"],
    cureTime: "48 hrs full cure",
    warranty: "5-year non-yellowing",
    uvRating: "4.9 / 5 (UV Shield)",
    antiSlip: "R9 Gloss",
    durability: "15+ yrs stain immune",
    thicknessOptions: [
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 270, note: "5mm Deep stone pour" },
    ],
    finishOptions: [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Satin Matte", delta: 15 },
    ],
    colorSwatches: [
      { name: "Carrara White", hex: "#f4f6f8" },
      { name: "Warm Statuario", hex: "#ebe6dc" },
      { name: "Silver Vein", hex: "#cfd6dc" },
    ],
  },
  {
    id: "marble-lapis-geode",
    name: "Lapis Lazuli Geode",
    category: "Marble-Inspired",
    badge: "Best Seller",
    shortProblemSolved: "Turns living spaces into statement gemstone centerpieces",
    description:
      "Royal blue liquid gem simulation with metallic gold mineral veins sealed beneath crystal polyaspartic armor.",
    fullDescription:
      "Hand-layered cobalt, ultramarine, and gold metallic pigments recreate natural lapis lazuli geode depth with zero grout lines.",
    bgGradient: "radial-gradient(circle at 30% 30%, #3b82f6 0%, #1e3a8a 50%, #0f172a 90%)",
    rating: 4.9,
    colorFamily: "Blue / Gold",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Bedroom & Studio"],
    useCase: "Seamless Luxury",
    bestFor: ["Penthouse foyers", "Living rooms", "Boutique hotels"],
    cureTime: "48 hrs full cure",
    warranty: "5-year UV shield",
    uvRating: "5.0 / 5 (UV Shield)",
    antiSlip: "R10 Rating",
    durability: "15+ yrs high impact",
    thicknessOptions: [
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 295, note: "5mm Deep mineral pour" },
    ],
    finishOptions: [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Satin Matte", delta: 15 },
    ],
    colorSwatches: [
      { name: "Lapis & Gold", hex: "#1e3a8a" },
      { name: "Hooghly Teal", hex: "#0f5f5c" },
      { name: "Black Onyx", hex: "#18181b" },
    ],
  },
  {
    id: "marble-black-onyx",
    name: "Black Onyx Gold River",
    category: "Marble-Inspired",
    badge: "Luxury Masterpiece",
    shortProblemSolved: "Delivers dramatic dark stone polish without hairline cracks",
    description:
      "Jet-black metallic onyx resin split by a molten gold river vein for VIP lounges and executive interiors.",
    fullDescription:
      "Deep obsidian base pigments accented with hand-poured gold veining and protected by a scratch-resistant polyaspartic topcoat.",
    bgGradient: "linear-gradient(135deg, #09090b 0%, #18181b 52%, #b45309 100%)",
    rating: 5.0,
    colorFamily: "Black / Gold",
    places: ["Living Room & Foyer", "Commercial & Showroom", "Bedroom & Studio"],
    useCase: "Seamless Luxury",
    bestFor: ["VIP lounges", "Executive suites", "Showrooms"],
    cureTime: "48 hrs full cure",
    warranty: "5-year gloss & bond",
    uvRating: "5.0 / 5",
    antiSlip: "R9 Gloss",
    durability: "15+ yrs heavy residential",
    thicknessOptions: [
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 305, note: "5mm Signature onyx build" },
    ],
    finishOptions: [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Satin Matte", delta: 15 },
    ],
    colorSwatches: [
      { name: "Onyx & Gold", hex: "#18181b" },
      { name: "Copper Vein", hex: "#7c2d12" },
      { name: "Silver Streak", hex: "#3f3f46" },
    ],
  },
  {
    id: "granular-quartz-grip",
    name: "Anti-Slip Quartz Texture",
    category: "Granular & Quartz Texture",
    badge: "Wet-Zone Grip",
    shortProblemSolved: "Prevents dangerous wet-floor slips in baths & kitchens",
    description:
      "Micro-textured colored quartz resin engineered for bathrooms, commercial kitchens, ramps, and wash areas.",
    fullDescription:
      "Natural silica and colored quartz aggregates create comfortable R11/R12 underfoot traction even under soapy water or kitchen oil without trapping grime.",
    image: sandEpoxyImg,
    bgGradient: "linear-gradient(135deg, #c7ae8e 0%, #8c6d46 100%)",
    rating: 4.8,
    colorFamily: "Warm Earth / Rust",
    places: ["Bathroom & Balcony", "Kitchen & Dining", "Garage & Parking"],
    useCase: "Anti-Slip Wet Grip",
    bestFor: ["Bathrooms", "Commercial kitchens", "Ramps & wash zones"],
    cureTime: "24 hrs light traffic",
    warranty: "4-year waterproof bond",
    uvRating: "4.8 / 5",
    antiSlip: "R11–R12 High Grip",
    durability: "15+ yrs wet areas",
    thicknessOptions: [
      { label: "3.0 mm", mm: 3.0, pricePerSqFt: 140, note: "3mm Granular quartz grip" },
    ],
    finishOptions: [
      { label: "Textured Anti-Slip", delta: 0 },
      { label: "Satin Matte", delta: 10 },
    ],
    colorSwatches: [
      { name: "River Sand", hex: "#c7ae8e" },
      { name: "Desert Ochre", hex: "#b88958" },
      { name: "Basalt Grey", hex: "#64676b" },
    ],
  },
  {
    id: "granular-sandtone-terrace",
    name: "Sandtone Entrance & Terrace",
    category: "Granular & Quartz Texture",
    badge: "Weather Shield",
    shortProblemSolved: "Stops monsoon moss, fading & porch tile popping",
    description:
      "UV-stable stone-texture resin crafted for home entrances, verandas, and covered outdoor walkways.",
    fullDescription:
      "Blends warmly with brick, stone, and timber facades while resisting Bengal monsoon moisture, sun fade, and heavy foot scuffing.",
    image: sandtoneEntranceImg,
    bgGradient: "linear-gradient(135deg, #d6c2a5 0%, #9a7452 100%)",
    rating: 4.8,
    colorFamily: "Warm Earth / Rust",
    places: ["Bathroom & Balcony", "Puja & Courtyard", "Living Room & Foyer"],
    useCase: "Anti-Slip Wet Grip",
    bestFor: ["Home entrances", "Verandas", "Covered terraces"],
    cureTime: "24 hrs walk-ready",
    warranty: "5-year UV & weather shield",
    uvRating: "5.0 / 5 (Outdoor UV)",
    antiSlip: "R11 Textured",
    durability: "15+ yrs semi-outdoor",
    thicknessOptions: [
      { label: "3.0 mm", mm: 3.0, pricePerSqFt: 150, note: "3mm Weather-shield granular" },
    ],
    finishOptions: [
      { label: "Textured Anti-Slip", delta: 0 },
      { label: "Satin Matte", delta: 10 },
    ],
    colorSwatches: [
      { name: "Sandstone Cream", hex: "#d6c2a5" },
      { name: "Warm Clay", hex: "#b57f5c" },
      { name: "Stone Ash", hex: "#8e887f" },
    ],
  },
  {
    id: "flakes-granite",
    name: "Full-Broadcast Color Flakes",
    category: "Color Flakes",
    badge: "Tyre & Drop Proof",
    shortProblemSolved: "Hides dirt, hot-tyre marks & dropped tool impacts",
    description:
      "Decorative multi-tone vinyl flakes broadcast into flexible epoxy and locked under a tough satin clear coat.",
    fullDescription:
      "Delivers speckled terrazzo-like character with superior slip resistance and effortless oil, grease, and scuff resistance for garages, corridors, and clinics.",
    image: flakeEpoxyImg,
    bgGradient: "linear-gradient(135deg, #1e3a8a 0%, #475569 60%, #0f172a 100%)",
    rating: 4.8,
    colorFamily: "Grey / Slate",
    places: ["Garage & Parking", "Commercial & Showroom", "Factory & Warehouse"],
    useCase: "Heavy Impact & Forklift",
    bestFor: ["Garages", "Parking decks", "Corridors & clinics"],
    cureTime: "24 h foot · 72 h vehicles",
    warranty: "5-year wear warranty",
    uvRating: "4.7 / 5",
    antiSlip: "R10–R11 Texture",
    durability: "18+ yrs vehicle & foot",
    thicknessOptions: [
      { label: "3.0 mm", mm: 3.0, pricePerSqFt: 165, note: "3mm Full-broadcast flake coat" },
    ],
    finishOptions: [
      { label: "Textured Anti-Slip", delta: 0 },
      { label: "Satin Matte", delta: 15 },
    ],
    colorSwatches: [
      { name: "Granite Mix", hex: "#767a80" },
      { name: "Blue Flake", hex: "#35537a" },
      { name: "Sandstone Flake", hex: "#c8b39a" },
    ],
  },
  {
    id: "glitter-midnight-gold",
    name: "Midnight Gold Glitter Shimmer",
    category: "Glitter Shimmer",
    badge: "Sparkle Feature",
    shortProblemSolved: "Creates high-glam ambient sparkle under boutique lights",
    description:
      "Suspended ultra-fine metallic glitter flakes encapsulated beneath crystal-clear high-gloss armor.",
    fullDescription:
      "Engineered for beauty salons, jewelry showrooms, cafés, and feature bedrooms that want subtle jewel-like sparkle without rough exposed flakes.",
    bgGradient: "radial-gradient(circle at 35% 35%, #78350f 0%, #1c1917 55%, #09090b 100%)",
    isGlitter: true,
    rating: 4.9,
    colorFamily: "Black / Gold",
    places: ["Commercial & Showroom", "Bedroom & Studio", "Living Room & Foyer"],
    useCase: "Seamless Luxury",
    bestFor: ["Salons & spas", "Jewelry boutiques", "Feature lounges"],
    cureTime: "48 hrs full cure",
    warranty: "5-year clarity seal",
    uvRating: "4.9 / 5",
    antiSlip: "R9–R10 Gloss",
    durability: "15+ yrs scratch sealed",
    thicknessOptions: [
      { label: "2.5 mm", mm: 2.5, pricePerSqFt: 175, note: "Fine shimmer" },
      { label: "3.5 mm", mm: 3.5, pricePerSqFt: 215, note: "Deep sparkle" },
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 265, note: "Luxury flood coat" },
    ],
    finishOptions: [
      { label: "Glitter Shimmer", delta: 0 },
      { label: "Mirror Gloss", delta: 15 },
    ],
    colorSwatches: [
      { name: "Gold on Obsidian", hex: "#b45309" },
      { name: "Rose Champagne", hex: "#be7c7c" },
      { name: "Silver Stardust", hex: "#71717a" },
    ],
  },
  {
    id: "pearl-jamuna-satin",
    name: "Jamuna Satin Premium Pearl",
    category: "Premium Pearl",
    badge: "Velvet Luster",
    shortProblemSolved: "Softens glare while brightening calm bedrooms & spas",
    description:
      "Silky pearlescent pigment suspension offering a serene, warm mother-of-pearl glow without harsh mirror glare.",
    fullDescription:
      "Combines micro-mica pearl suspension with a velvety satin polyurethane seal that feels warm underfoot and resists scratches in tranquil spaces.",
    bgGradient: "radial-gradient(circle at 30% 25%, #fffbeb 0%, #e7e5e4 55%, #d6d3d1 100%)",
    rating: 4.9,
    colorFamily: "White / Ivory",
    places: ["Bedroom & Studio", "Living Room & Foyer", "Commercial & Showroom"],
    useCase: "Seamless Luxury",
    bestFor: ["Master bedrooms", "Wellness studios", "Reception lounges"],
    cureTime: "48 hrs full cure",
    warranty: "5-year non-yellowing",
    uvRating: "5.0 / 5 (UV Shield)",
    antiSlip: "R10 Satin Grip",
    durability: "15+ yrs low-glare coat",
    thicknessOptions: [
      { label: "2.5 mm", mm: 2.5, pricePerSqFt: 170, note: "Bedroom serene" },
      { label: "3.5 mm", mm: 3.5, pricePerSqFt: 210, note: "Deep pearl" },
      { label: "4.5 mm", mm: 4.5, pricePerSqFt: 255, note: "Executive lounge" },
    ],
    finishOptions: [
      { label: "Velvet Pearl", delta: 0 },
      { label: "Mirror Gloss", delta: 10 },
    ],
    colorSwatches: [
      { name: "Jamuna Pearl", hex: "#ece9e2" },
      { name: "Mishti Rose Pearl", hex: "#dfc1bc" },
      { name: "Champagne Silk", hex: "#e4d4b7" },
    ],
  },
  {
    id: "3d-optical-depth",
    name: "3D High-Gloss Optical Floor",
    category: "3D Depth",
    badge: "Optical Depth",
    shortProblemSolved: "Transforms ordinary rooms into unforgettable 3D experiences",
    description:
      "High-definition custom murals sealed over budget-friendly Standard Vinyl or fade-proof UV Vinyl beneath crystal optical resin.",
    fullDescription:
      "Pairs moisture-barrier priming and either cost-effective Standard Vinyl or high-durability UV Vinyl artwork sealed under a 3mm or 5mm crystal optical flood coat.",
    image: threeDEpoxyImg,
    bgGradient: "linear-gradient(135deg, #0e7490 0%, #155e75 50%, #0f172a 100%)",
    rating: 4.9,
    colorFamily: "Blue / Gold",
    places: ["Commercial & Showroom", "Bathroom & Balcony", "Living Room & Foyer"],
    useCase: "Bespoke Art & Branding",
    bestFor: ["Feature rooms", "Cafés & hotels", "Kids' spaces"],
    cureTime: "72 hrs multi-stage",
    warranty: "5-year clarity guarantee",
    uvRating: "4.9 / 5",
    antiSlip: "R10 Clear Coat",
    durability: "15+ yrs optical armor",
    thicknessOptions: [
      { label: "3.0 mm", mm: 3.0, pricePerSqFt: 215, note: "3mm Optical clear flood" },
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 320, note: "5mm Deep parallax lens" },
    ],
    finishOptions: [
      { label: "Standard Vinyl", delta: 0 },
      { label: "UV Vinyl", delta: 55 },
    ],
    colorSwatches: [
      { name: "Lagoon Blue", hex: "#1b7a9c" },
      { name: "3D Monochrome", hex: "#374151" },
      { name: "Emerald Reef", hex: "#0f5f5c" },
    ],
  },
  {
    id: "custom-alpona-fusion",
    name: "Bengali Alpona & Bespoke Inlay",
    category: "Fully Customized",
    badge: "Signature Craft",
    shortProblemSolved: "Permanent cultural art or brand logos sealed in resin",
    description:
      "Hand-crafted Bengali Alpona motifs, brass/gold linework, or custom brand inlays protected under polyaspartic glass.",
    fullDescription:
      "Traditional hand-drawn Alpona and bespoke architectural linework sealed permanently so heritage patterns never fade, chip, or wash away.",
    image: lineartEpoxyImg,
    bgGradient: "radial-gradient(circle at 50% 50%, #7f1d1d 0%, #450a0a 60%, #09090b 100%)",
    rating: 5.0,
    colorFamily: "Multi-Color / Custom",
    places: ["Puja & Courtyard", "Living Room & Foyer", "Commercial & Showroom"],
    useCase: "Bespoke Art & Branding",
    bestFor: ["Puja rooms", "Heritage courtyards", "Flagship entrances"],
    cureTime: "72 hrs artisan pour",
    warranty: "5-year UV & moisture seal",
    uvRating: "5.0 / 5 (UV Fortified)",
    antiSlip: "R10–R11 Option",
    durability: "Lifetime cultural craft",
    thicknessOptions: [
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 310, note: "5mm Custom Alpona spread" },
      { label: "6.0 mm", mm: 6.0, pricePerSqFt: 365, note: "6mm Bespoke gallery build" },
    ],
    finishOptions: [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Velvet Pearl", delta: 15 },
    ],
    colorSwatches: [
      { name: "Sindoor & Gold", hex: "#7f1d1d" },
      { name: "Ivory & Copper", hex: "#d99a55" },
      { name: "Custom Brand Tint", hex: "#0f5f5c" },
    ],
  },
  {
    id: "custom-river-decor",
    name: "Custom River Table & Counter Pour",
    category: "Fully Customized",
    badge: "Deep-Pour 50mm",
    shortProblemSolved: "Transforms raw wood slabs & counters into heirloom pieces",
    description:
      "Bubble-free, food-safe deep-pour epoxy resin systems for dining river tables, reception desks, and custom counters.",
    fullDescription:
      "Slow-cure crystal clear or custom-tinted pours up to 50 mm per pass paired with walnut/teak timber or bespoke stone inlays.",
    image: riverTableImg,
    bgGradient: "linear-gradient(135deg, #451a03 0%, #1e3a8a 65%, #0f172a 100%)",
    rating: 4.9,
    colorFamily: "Multi-Color / Custom",
    places: ["Kitchen & Dining", "Commercial & Showroom", "Living Room & Foyer"],
    useCase: "Bespoke Art & Branding",
    bestFor: ["Dining tables", "Reception counters", "Bar tops"],
    cureTime: "72 hrs demould · 14d full",
    warranty: "5-year clarity & heat coat",
    uvRating: "5.0 / 5 (Non-Yellowing)",
    antiSlip: "Food-Safe Counter Coat",
    durability: "Heirloom furniture grade",
    thicknessOptions: [
      { label: "5.0 mm", mm: 5.0, pricePerSqFt: 295, note: "5mm Bespoke pour" },
      { label: "6.0 mm", mm: 6.0, pricePerSqFt: 340, note: "6mm Deep river cast" },
    ],
    finishOptions: [
      { label: "Mirror Gloss", delta: 0 },
      { label: "Satin Matte", delta: 15 },
    ],
    colorSwatches: [
      { name: "Sapphire & Walnut", hex: "#1d4ed8" },
      { name: "Smoky Amber", hex: "#92400e" },
      { name: "Crystal Clear", hex: "#cbd5e1" },
    ],
  },
];

export const SPECIALIZED_SERVICES: SpecializedService[] = [
  {
    id: "srv-waterproofing",
    title: "Waterproofing & Damp Barrier",
    subtitle: "Structural Moisture Protection",
    problemSolved: "Stops roof seepage, bathroom leaks & saltpetre peeling",
    description:
      "Multi-coat elastomeric PU & epoxy vapor-barrier membranes that seal hairline roof cracks, sunken bathroom slabs, and damp ground-floor concrete before tiling or resin pours.",
    idealFor: ["Terraces & roofs", "Sunken bathrooms", "Basement walls & damp slabs"],
    rateBand: "₹65 – ₹110 / sq.ft",
    turnaround: "2–3 days curing",
    keyBenefit: "Prevents blistering, efflorescence & ceiling damp patches",
    image: sandtoneEntranceImg,
  },
  {
    id: "srv-esd-antistatic",
    title: "Anti-Static (ESD) Flooring",
    subtitle: "Controlled Static Dissipation",
    problemSolved: "Protects sensitive electronics & cleanrooms from static sparks",
    description:
      "Conductive copper-grid grounding paired with static-dissipative epoxy topcoats engineered to meet international 10⁶–10⁹ Ω resistance standards.",
    idealFor: ["Server & data rooms", "Electronics assembly", "Pharma & diagnostic labs"],
    rateBand: "₹180 – ₹280 / sq.ft",
    turnaround: "3–4 days certified install",
    keyBenefit: "Verified earthing grid + seamless chemical-resistant surface",
    image: warehouseEpoxyImg,
  },
  {
    id: "srv-concrete-polishing",
    title: "Concrete Polishing & Densification",
    subtitle: "Diamond-Honed Architectural Slab",
    problemSolved: "Turns dusty raw concrete into zero-peel satin stone",
    description:
      "Multi-stage planetary diamond grinding with lithium silicate densifiers that harden concrete pores from within—creating a natural sheen that never peels or flakes.",
    idealFor: ["Warehouses & bays", "Basements & parking", "Industrial lofts & showrooms"],
    rateBand: "₹55 – ₹95 / sq.ft",
    turnaround: "1–3 days dust-free grind",
    keyBenefit: "Zero coating delamination, low maintenance & forklift tough",
    image: concreteBeforeImg,
  },
];

export type BudgetBand = "all" | "economy" | "premium" | "luxury";

export interface WizardMatchResult {
  product: CatalogProduct;
  reason: string;
  matchedCriteriaCount: number;
}

const ROOM_TO_PLACE: Record<string, Exclude<PlaceCategory, "All">> = {
  living: "Living Room & Foyer",
  puja: "Puja & Courtyard",
  kitchen: "Kitchen & Dining",
  bathroom: "Bathroom & Balcony",
  bedroom: "Bedroom & Studio",
  commercial: "Commercial & Showroom",
  garage: "Garage & Parking",
  industrial: "Factory & Warehouse",
};

const VIBE_TO_CATEGORIES: Record<string, Exclude<ProductCategory, "All">[]> = {
  luxe: ["Marble-Inspired", "Flawless Flow"],
  heritage: ["Fully Customized"],
  minimalist: ["Marble-Inspired", "Premium Pearl", "Monocolor Seamless"],
  smoky: ["Smoky Swirl", "Glitter Shimmer"],
  terrazzo: ["Color Flakes"],
  rugged: ["Granular & Quartz Texture", "Monocolor Seamless"],
  optical: ["3D Depth"],
};

export function matchWizardProduct(
  room: string,
  vibe: string,
  budget: BudgetBand,
): WizardMatchResult {
  const targetPlace = ROOM_TO_PLACE[room];
  const preferredCategories = VIBE_TO_CATEGORIES[vibe] ?? [];

  let bestProduct = CATALOG_PRODUCTS[0];
  let bestScore = -1;

  for (const product of CATALOG_PRODUCTS) {
    const baseRate = product.thicknessOptions[0].pricePerSqFt;
    let score = 0;

    if (targetPlace && product.places.includes(targetPlace)) {
      score += 4;
    }
    if (preferredCategories.includes(product.category)) {
      score += 4;
    }

    if (budget === "all") {
      score += 1;
    } else if (budget === "economy" && baseRate <= 150) {
      score += 3;
    } else if (budget === "premium" && baseRate > 150 && baseRate <= 230) {
      score += 3;
    } else if (budget === "luxury" && baseRate > 230) {
      score += 3;
    }

    if (score > bestScore) {
      bestScore = score;
      bestProduct = product;
    }
  }

  const baseRate = bestProduct.thicknessOptions[0].pricePerSqFt;
  const reasons: string[] = [];
  if (targetPlace && bestProduct.places.includes(targetPlace)) {
    reasons.push(`Built for ${targetPlace}`);
  }
  if (preferredCategories.includes(bestProduct.category)) {
    reasons.push(`${bestProduct.category} look`);
  }
  if (budget !== "all") {
    reasons.push(`Starts at ₹${baseRate}/sq.ft`);
  }

  return {
    product: bestProduct,
    reason: reasons.length > 0 ? reasons.join(" • ") : bestProduct.shortProblemSolved,
    matchedCriteriaCount: bestScore,
  };
}
