import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Calculator,
  Check,
  Columns,
  Droplets,
  Filter,
  Grid,
  Layers,
  Maximize2,
  MessageSquare,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from "lucide-react";
import { useLocation } from "wouter";
import { buildBreadcrumbSchema, useRouteSeo } from "@/lib/seo";
import {
  ProtectedImageLightbox,
  type ProtectedLightboxImage,
} from "@/components/ProtectedImageLightbox";
import { BookHeroSection } from "@/components/catalog/BookHeroSection";
import { BengalEpoxyWatermark } from "@/components/catalog/BengalEpoxyWatermark";
import {
  CompareSystemsModal,
  getConfiguredDetails,
  ProductInspectModal,
  ProductPreviewVisual,
  QuoteCartDrawer,
  type CartItem,
  type SelectedOptionsMap,
} from "@/components/catalog/CatalogModals";
import {
  BEFORE_AFTER_IMAGES,
  CATALOG_PRODUCTS,
  CATEGORIES,
  COLOR_FAMILIES,
  FINISH_CATEGORIES,
  matchWizardProduct,
  PLACE_CATEGORIES,
  SPECIALIZED_SERVICES,
  TOP_ALL_DESIGN_IDS,
  USE_CASE_CATEGORIES,
  type BudgetBand,
  type CatalogProduct,
  type ColorFamily,
  type FinishCategory,
  type PlaceCategory,
  type ProductCategory,
  type SortOption,
  type UseCaseCategory,
} from "@/pages/catalog-data";
import logoImg from "@assets/Screenshot_2026-04-05_174356_1775577488474.webp";

function getDefaultSelections(): SelectedOptionsMap {
  const initial: SelectedOptionsMap = {};
  for (const product of CATALOG_PRODUCTS) {
    initial[product.id] = { thicknessIdx: 0, finishIdx: 0, colorIdx: 0 };
  }
  return initial;
}

const SERVICE_ICONS: Record<string, typeof Droplets> = {
  "srv-waterproofing": Droplets,
  "srv-esd-antistatic": Zap,
  "srv-concrete-polishing": ShieldCheck,
};

export default function CatalogPage() {
  const [, setLocation] = useLocation();

  // Navigation & Modal State
  const [inspectProductId, setInspectProductId] = useState<string | null>(null);
  const [inspectArea, setInspectArea] = useState<number>(350);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Smart Buyer's Guide State
  const [wizardRoom, setWizardRoom] = useState<string>("living");
  const [wizardVibe, setWizardVibe] = useState<string>("luxe");
  const [wizardBudget, setWizardBudget] = useState<BudgetBand>("all");

  // Catalogue Filter & Sort State
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [filterColor, setFilterColor] = useState<ColorFamily>("All");
  const [filterPlace, setFilterPlace] = useState<PlaceCategory>("All");
  const [filterUseCase, setFilterUseCase] = useState<UseCaseCategory>("All");
  const [filterFinish, setFilterFinish] = useState<FinishCategory>("All");
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);
  const [selections, setSelections] = useState<SelectedOptionsMap>(getDefaultSelections);

  // Before/After Slider State
  const baSliderRef = useRef<HTMLDivElement>(null);
  const baDraggingRef = useRef(false);
  const [baPercent, setBaPercent] = useState<number>(50);
  const [baSliderWidth, setBaSliderWidth] = useState<number>(896);
  const [fullscreenImage, setFullscreenImage] = useState<ProtectedLightboxImage | null>(null);

  // Instant Room Cost Estimator State
  const [calcProductId, setCalcProductId] = useState<string>(CATALOG_PRODUCTS[0].id);
  const [calcArea, setCalcArea] = useState<number>(450);
  const [calcCondition, setCalcCondition] = useState<"New" | "Good" | "Needs Repair">("Good");

  useRouteSeo({
    title: "Bengal Epoxy | Architectural Surfaces & Systems Catalogue",
    description:
      "Explore Bengal Epoxy's resin flooring catalogue: Metallic Flow, 3D Optical UV Vinyl, Seamless Monocolor, Granular Terrazzo, ESD Anti-Static & Heavy-Duty Industrial Epoxy across Kolkata & West Bengal.",
    canonicalPath: "/catalogue",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Catalogue", path: "/catalogue" },
        ]),
        {
          "@type": "CollectionPage",
          name: "Bengal Epoxy Architectural Surfaces & Systems Catalogue",
          url: "https://bengalepoxy.com/catalogue",
          isPartOf: { "@id": "https://bengalepoxy.com/#website" },
          about: { "@id": "https://bengalepoxy.com/#brand" },
          publisher: { "@id": "https://bengalepoxy.com/#organization" },
        },
      ],
    },
  });

  // Global Escape handler for modals/drawers
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (fullscreenImage) setFullscreenImage(null);
      else if (inspectProductId) setInspectProductId(null);
      else if (isCompareOpen) setIsCompareOpen(false);
      else if (isCartOpen) setIsCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreenImage, inspectProductId, isCompareOpen, isCartOpen]);

  // Before/After mouse/touch release & width tracking listeners
  useEffect(() => {
    const syncWidth = () => {
      if (baSliderRef.current) {
        setBaSliderWidth(baSliderRef.current.clientWidth);
      }
    };
    syncWidth();
    window.addEventListener("resize", syncWidth);

    const stopDrag = () => {
      baDraggingRef.current = false;
    };
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("touchend", stopDrag);
    return () => {
      window.removeEventListener("resize", syncWidth);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchend", stopDrag);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const updateOption = (
    productId: string,
    field: "thicknessIdx" | "finishIdx" | "colorIdx",
    value: number,
  ) => {
    setSelections((prev) => ({
      ...prev,
      [productId]: {
        ...(prev[productId] ?? { thicknessIdx: 0, finishIdx: 0, colorIdx: 0 }),
        [field]: value,
      },
    }));
  };

  const toggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), productId];
      }
      return [...prev, productId];
    });
  };

  const addToCart = (product: CatalogProduct, area = 450, rateOverride?: number) => {
    const { thickness, finish, color, unitPrice } = getConfiguredDetails(
      product,
      selections[product.id],
    );
    const rate = rateOverride ?? unitPrice;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.thicknessLabel === thickness.label &&
          item.finishLabel === finish.label &&
          item.colorName === color.name &&
          item.rateSqFt === rate,
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, areaSqFt: area } : item,
        );
      }
      return [
        ...prev,
        {
          product,
          thicknessLabel: thickness.label,
          finishLabel: finish.label,
          colorName: color.name,
          rateSqFt: rate,
          areaSqFt: area,
        },
      ];
    });
    setIsCartOpen(true);
  };

  // Wizard Match
  const wizardMatch = useMemo(
    () => matchWizardProduct(wizardRoom, wizardVibe, wizardBudget),
    [wizardRoom, wizardVibe, wizardBudget],
  );

  const isDefaultAllTopView =
    activeCategory === "All" &&
    searchQuery.trim() === "" &&
    filterColor === "All" &&
    filterPlace === "All" &&
    filterUseCase === "All" &&
    filterFinish === "All" &&
    !showAllInAllTab;

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CATALOG_PRODUCTS.filter((item) => {
      if (isDefaultAllTopView && !TOP_ALL_DESIGN_IDS.includes(item.id)) {
        return false;
      }

      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.shortProblemSolved.toLowerCase().includes(q) ||
        item.useCase.toLowerCase().includes(q) ||
        item.colorFamily.toLowerCase().includes(q) ||
        (item.variant?.toLowerCase().includes(q) ?? false) ||
        (item.designCode?.toLowerCase().includes(q) ?? false) ||
        (item.primaryHex?.toLowerCase().includes(q) ?? false) ||
        item.places.some((p) => p.toLowerCase().includes(q)) ||
        item.bestFor.some((b) => b.toLowerCase().includes(q)) ||
        item.colorSwatches.some(
          (s) => s.name.toLowerCase().includes(q) || s.hex.toLowerCase().includes(q),
        ) ||
        (item.searchTags?.some((t) => t.toLowerCase().includes(q)) ?? false);

      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesColor = filterColor === "All" || item.colorFamily === filterColor;
      const matchesPlace = filterPlace === "All" || item.places.includes(filterPlace);
      const matchesUseCase = filterUseCase === "All" || item.useCase === filterUseCase;
      const matchesFinish =
        filterFinish === "All" ||
        item.finishOptions.some((f) => f.label === filterFinish);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesColor &&
        matchesPlace &&
        matchesUseCase &&
        matchesFinish
      );
    });

    const variantOrder = (item: CatalogProduct) => {
      const v = item.variant ?? item.finishOptions[0]?.label ?? "";
      if (v === "High Gloss" || v === "Mirror Gloss") return 1;
      if (v === "Mid Gloss" || v === "Velvet Pearl") return 2;
      if (v === "Matte Finish" || v === "Satin Matte") return 3;
      return 4;
    };

    return [...list].sort((a, b) => {
      const detailsA = getConfiguredDetails(a, selections[a.id]);
      const detailsB = getConfiguredDetails(b, selections[b.id]);

      if (sortBy === "code") {
        const prefixA = a.designCode?.[0] ?? "Z";
        const prefixB = b.designCode?.[0] ?? "Z";
        if (prefixA !== prefixB) return prefixA.localeCompare(prefixB);
        const numA = a.designCode ? parseInt(a.designCode.replace(/\D/g, ""), 10) : 9999;
        const numB = b.designCode ? parseInt(b.designCode.replace(/\D/g, ""), 10) : 9999;
        if (numA !== numB) return numA - numB;
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "variant") {
        const va = variantOrder(a);
        const vb = variantOrder(b);
        if (va !== vb) return va - vb;
        return a.colorFamily.localeCompare(b.colorFamily);
      }
      if (sortBy === "price-low") return detailsA.unitPrice - detailsB.unitPrice;
      if (sortBy === "price-high") return detailsB.unitPrice - detailsA.unitPrice;
      if (sortBy === "thickness") return detailsB.thickness.mm - detailsA.thickness.mm;
      if (sortBy === "color") return a.colorFamily.localeCompare(b.colorFamily);
      if (sortBy === "place") return (a.places[0] ?? "").localeCompare(b.places[0] ?? "");
      if (isDefaultAllTopView) {
        return TOP_ALL_DESIGN_IDS.indexOf(a.id) - TOP_ALL_DESIGN_IDS.indexOf(b.id);
      }
      return b.rating - a.rating;
    });
  }, [
    searchQuery,
    activeCategory,
    filterColor,
    filterPlace,
    filterUseCase,
    filterFinish,
    sortBy,
    selections,
    isDefaultAllTopView,
  ]);

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.name === activeCategory) ?? CATEGORIES[0],
    [activeCategory],
  );

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    activeCategory !== "All" ||
    filterColor !== "All" ||
    filterPlace !== "All" ||
    filterUseCase !== "All" ||
    filterFinish !== "All";

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setFilterColor("All");
    setFilterPlace("All");
    setFilterUseCase("All");
    setFilterFinish("All");
  };

  const inspectProduct = useMemo(
    () => CATALOG_PRODUCTS.find((p) => p.id === inspectProductId) ?? null,
    [inspectProductId],
  );

  const comparedProducts = useMemo(
    () =>
      compareIds
        .map((id) => CATALOG_PRODUCTS.find((p) => p.id === id))
        .filter((p): p is CatalogProduct => Boolean(p)),
    [compareIds],
  );

  // Calculator Derived Values
  const calcProduct = useMemo(
    () => CATALOG_PRODUCTS.find((p) => p.id === calcProductId) ?? CATALOG_PRODUCTS[0],
    [calcProductId],
  );
  const calcDetails = getConfiguredDetails(calcProduct, selections[calcProduct.id]);
  const calcPrepCost = 35;
  const calcRepairCost = calcCondition === "Needs Repair" ? 20 : 0;
  const calcTotalRate = calcDetails.unitPrice + calcPrepCost + calcRepairCost;
  const calcTotalAmount = calcTotalRate * calcArea;

  const updateBeforeAfterPosition = (clientX: number) => {
    const slider = baSliderRef.current;
    if (!slider) return;
    const rect = slider.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setBaPercent((x / rect.width) * 100);
  };

  const anyModalOpen = Boolean(inspectProductId) || isCompareOpen || isCartOpen;

  return (
    <div className="min-h-screen bg-background pb-16 text-foreground md:pb-0">
      {/* 1. SCROLL-TO-OPEN 3D BOOK HERO */}
      <BookHeroSection isModalOpen={anyModalOpen} />

      {/* 2. SMART BUYER'S GUIDE ("Which Floor Belongs in Your Space?") */}
      <section
        id="guided-finder"
        className="border-b border-border/70 bg-gradient-to-b from-[#fffaf5] to-background py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl space-y-6 px-3 sm:px-6 lg:px-8">
          <div className="space-y-2 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-600 sm:text-[11px]">
              <Sparkles className="h-3 w-3" />
              Smart Buyer&apos;s Guide
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Which Floor Belongs in Your Space?
            </h2>
            <p className="mx-auto max-w-xl text-xs leading-6 text-muted-foreground sm:text-sm">
              Select your room type, aesthetic vibe, and target budget to discover the ideal epoxy
              system engineered for your slab.
            </p>
          </div>

          <div className="relative overflow-hidden space-y-6 rounded-[2rem] border border-orange-400/25 bg-gradient-to-br from-[#1b120c] via-[#140e09] to-[#23150c] p-5 text-[#f7efe7] shadow-[0_24px_65px_rgba(20,14,9,0.28)] sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_0%,rgba(249,115,22,0.16),transparent_42%),radial-gradient(circle_at_90%_100%,rgba(255,187,2,0.08),transparent_42%)]"
            />
            <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="wizard-room"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-orange-200/90"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#ff6b1a] text-[9px] text-white shadow-sm">
                    1
                  </span>
                  <span>Target Room / Space</span>
                </label>
                <select
                  id="wizard-room"
                  value={wizardRoom}
                  onChange={(e) => setWizardRoom(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/8 px-3 py-2.5 text-xs font-medium text-white shadow-xs transition focus:border-orange-400 focus:bg-white/12 focus:outline-none"
                >
                  <option className="bg-[#140e09] text-white" value="living">
                    Living Room &amp; Penthouse Foyer
                  </option>
                  <option className="bg-[#140e09] text-white" value="puja">
                    Heritage Puja Room / Courtyard
                  </option>
                  <option className="bg-[#140e09] text-white" value="bedroom">
                    Master Bedroom / Studio
                  </option>
                  <option className="bg-[#140e09] text-white" value="bathroom">
                    Bathroom / Balcony / Wet Terrace
                  </option>
                  <option className="bg-[#140e09] text-white" value="kitchen">
                    Kitchen &amp; Dining Counter
                  </option>
                  <option className="bg-[#140e09] text-white" value="commercial">
                    Commercial / Cafe / Showroom
                  </option>
                  <option className="bg-[#140e09] text-white" value="garage">
                    Garage / Parking Bay
                  </option>
                  <option className="bg-[#140e09] text-white" value="industrial">
                    Factory / Warehouse
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wizard-vibe"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-orange-200/90"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#ff6b1a] text-[9px] text-white shadow-sm">
                    2
                  </span>
                  <span>Desired Vibe &amp; Style</span>
                </label>
                <select
                  id="wizard-vibe"
                  value={wizardVibe}
                  onChange={(e) => setWizardVibe(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/8 px-3 py-2.5 text-xs font-medium text-white shadow-xs transition focus:border-orange-400 focus:bg-white/12 focus:outline-none"
                >
                  <option className="bg-[#140e09] text-white" value="luxe">
                    Marble-Inspired &amp; Flawless Flow
                  </option>
                  <option className="bg-[#140e09] text-white" value="smoky">
                    Smoky Swirl &amp; Glitter Shimmer
                  </option>
                  <option className="bg-[#140e09] text-white" value="heritage">
                    Fully Customized Bengali Alpona / River
                  </option>
                  <option className="bg-[#140e09] text-white" value="minimalist">
                    Clean Monocolor &amp; Premium Pearl
                  </option>
                  <option className="bg-[#140e09] text-white" value="terrazzo">
                    Impact-Proof Color Flakes
                  </option>
                  <option className="bg-[#140e09] text-white" value="rugged">
                    Granular Anti-Slip / Heavy Industrial
                  </option>
                  <option className="bg-[#140e09] text-white" value="optical">
                    3D Optical Depth Mural
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wizard-budget"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-orange-200/90"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#ff6b1a] text-[9px] text-white shadow-sm">
                    3
                  </span>
                  <span>Target Budget Band</span>
                </label>
                <select
                  id="wizard-budget"
                  value={wizardBudget}
                  onChange={(e) => setWizardBudget(e.target.value as BudgetBand)}
                  className="w-full rounded-xl border border-white/15 bg-white/8 px-3 py-2.5 text-xs font-medium text-white shadow-xs transition focus:border-orange-400 focus:bg-white/12 focus:outline-none"
                >
                  <option className="bg-[#140e09] text-white" value="all">
                    Any Rate Band (Best Fit Overall)
                  </option>
                  <option className="bg-[#140e09] text-white" value="economy">
                    Economy (Under ₹150 / sq.ft)
                  </option>
                  <option className="bg-[#140e09] text-white" value="premium">
                    Premium (₹150 – ₹230 / sq.ft)
                  </option>
                  <option className="bg-[#140e09] text-white" value="luxury">
                    Luxury Ultra-Build (₹230+ / sq.ft)
                  </option>
                </select>
              </div>
            </div>

            {(() => {
              const matched = wizardMatch.product;
              const matchedDetails = getConfiguredDetails(matched, selections[matched.id]);

              return (
                <div className="relative z-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-orange-400/25 bg-white/[0.06] p-4 shadow-inner backdrop-blur-md sm:flex-row">
                  <div className="flex items-center gap-3.5">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-orange-300/35 shadow-sm">
                      <ProductPreviewVisual product={matched} />
                    </div>
                    <div className="space-y-0.5 text-left">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-300">
                        Recommended Match • {matched.category}
                      </span>
                      <h4 className="font-display text-base font-semibold text-white sm:text-lg">
                        {matched.name}
                      </h4>
                      <p className="text-[11px] text-white/70">{wizardMatch.reason}</p>
                      <div className="flex items-center gap-2 pt-0.5 text-xs font-semibold">
                        <span className="font-display text-orange-300">
                          ₹{matchedDetails.unitPrice} / sq.ft
                        </span>
                        <span className="text-white/35">•</span>
                        <span className="text-white/85">{matchedDetails.thickness.label}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex w-full items-center gap-2 sm:w-auto">
                    <button
                      type="button"
                      onClick={() => setInspectProductId(matched.id)}
                      className="flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:border-orange-300/50 hover:bg-white/15 sm:flex-none"
                    >
                      Inspect Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(matched, 450)}
                      className="be-shimmer flex-1 rounded-full border border-orange-400/75 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-105 sm:flex-none"
                    >
                      Add to Quote
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* 3. COMPLETE SURFACE SYSTEMS CATALOGUE */}
      <main
        id="catalogue"
        className="mx-auto w-full max-w-7xl flex-grow space-y-6 px-3 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="space-y-2 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-600 sm:text-[11px]">
            Problem-Solving Surface Collection
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Bengal Epoxy Systems Catalogue
          </h2>
          <p className="mx-auto max-w-xl text-xs leading-6 text-muted-foreground sm:text-sm">
            {activeCategoryMeta.hint} — configure thickness and finish directly on any card or
            compare systems side by side.
          </p>
        </div>

        {/* Search, Filter Toggle, Sort, Compare & Cart Toolbar */}
        <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-border/80 bg-white/85 p-3 shadow-xs backdrop-blur sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by shade, code, color hex, or room (e.g. Terracotta, B14, Library, Sage, Laundry)..."
              className="w-full rounded-xl border border-border bg-[#fbf5ef] py-2 pl-9 pr-3 text-xs font-medium text-foreground focus:border-orange-500 focus:outline-none"
              data-testid="input-catalog-search"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:justify-end">
            <button
              type="button"
              onClick={() => setIsFilterOpen((v) => !v)}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-semibold transition ${
                isFilterOpen || hasActiveFilters
                  ? "border-orange-400 bg-orange-50 text-[#7a2f0a]"
                  : "border-border bg-[#fbf5ef] text-foreground/80 hover:border-orange-300"
              }`}
              data-testid="button-toggle-filters"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-orange-600" />
              <span>Filter by Color, Place &amp; Use</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="rounded-xl border border-border bg-[#fbf5ef] px-2.5 py-2 text-[11px] font-medium text-foreground focus:outline-none"
              data-testid="select-catalog-sort"
            >
              <option value="popular">Sort: Top Curated / Popular</option>
              <option value="code">Design Code (B1–B20, M1–M21)</option>
              <option value="color">Sort by Color (A–Z)</option>
              <option value="variant">Sort by Variant (Gloss → Matte)</option>
              <option value="price-low">Sort by Rate: Low to High</option>
              <option value="price-high">Sort by Rate: High to Low</option>
              <option value="thickness">Thickness: Thickest First</option>
              <option value="place">Room / Place (A–Z)</option>
            </select>

            {compareIds.length > 0 && (
              <button
                type="button"
                onClick={() => setIsCompareOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#140e09] px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-[#2a1d13]"
                data-testid="button-open-compare"
              >
                <Columns className="h-3.5 w-3.5 text-orange-300" />
                <span>Compare ({compareIds.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-[11px] font-semibold text-[#6d2b04] transition hover:bg-orange-100"
              data-testid="button-open-cart"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-orange-600" />
              <span>Quote Cart ({cartItems.length})</span>
            </button>
          </div>
        </div>

        {/* Collapsible Filter Drawer (Category, Color, Place, Use Case, Finish) */}
        {isFilterOpen && (
          <div className="space-y-4 rounded-2xl border border-orange-200/70 bg-white p-4 shadow-md sm:p-6">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-semibold text-foreground sm:text-base">
                <Filter className="h-3.5 w-3.5 text-orange-600" />
                Refine Specifications (Color, Place, Use Case &amp; Finish)
              </h3>
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] font-medium text-muted-foreground underline hover:text-orange-600"
              >
                Reset All
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-5">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#6d2b04]">Category</label>
                <select
                  value={activeCategory}
                  onChange={(e) => setActiveCategory(e.target.value as ProductCategory)}
                  className="w-full rounded-xl border border-border bg-[#fbf5ef] px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#6d2b04]">
                  Color Palette
                </label>
                <select
                  value={filterColor}
                  onChange={(e) => setFilterColor(e.target.value as ColorFamily)}
                  className="w-full rounded-xl border border-border bg-[#fbf5ef] px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                >
                  {COLOR_FAMILIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#6d2b04]">
                  For Place / Room
                </label>
                <select
                  value={filterPlace}
                  onChange={(e) => setFilterPlace(e.target.value as PlaceCategory)}
                  className="w-full rounded-xl border border-border bg-[#fbf5ef] px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                >
                  {PLACE_CATEGORIES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#6d2b04]">Use Case</label>
                <select
                  value={filterUseCase}
                  onChange={(e) => setFilterUseCase(e.target.value as UseCaseCategory)}
                  className="w-full rounded-xl border border-border bg-[#fbf5ef] px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                >
                  {USE_CASE_CATEGORIES.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-[#6d2b04]">Finish</label>
                <select
                  value={filterFinish}
                  onChange={(e) => setFilterFinish(e.target.value as FinishCategory)}
                  className="w-full rounded-xl border border-border bg-[#fbf5ef] px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                >
                  {FINISH_CATEGORIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* 10 Renamed Problem-Solving Category Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setActiveCategory(cat.name)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-all ${
                  active
                    ? "be-shimmer border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] text-white shadow-sm"
                    : "border border-border bg-white text-foreground/80 hover:border-orange-300"
                }`}
                data-testid={`filter-category-${cat.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            {isDefaultAllTopView ? (
              <>
                Showing{" "}
                <strong className="text-foreground">
                  Top {TOP_ALL_DESIGN_IDS.length} Curated Designs
                </strong>{" "}
                across categories (out of {CATALOG_PRODUCTS.length} total systems)
              </>
            ) : (
              <>
                Showing <strong className="text-foreground">{filteredProducts.length}</strong> of{" "}
                {CATALOG_PRODUCTS.length} systems
              </>
            )}
            {compareIds.length > 0 && (
              <span className="ml-2 text-orange-600">
                • {compareIds.length}/3 selected for comparison
              </span>
            )}
          </span>
          <div className="flex items-center gap-3">
            {activeCategory === "All" && !hasActiveFilters && (
              <button
                type="button"
                onClick={() => setShowAllInAllTab((prev) => !prev)}
                className="font-semibold text-orange-600 hover:underline"
                data-testid="button-toggle-all-top10"
              >
                {showAllInAllTab
                  ? `Show Top ${TOP_ALL_DESIGN_IDS.length} Curated Only`
                  : `Browse All ${CATALOG_PRODUCTS.length} Designs`}
              </button>
            )}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-orange-600 hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="space-y-3 rounded-[2rem] border border-dashed border-orange-200 bg-white py-14 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-orange-400" />
            <h3 className="font-display text-lg font-semibold text-foreground">
              No Epoxy Systems Match Your Filters
            </h3>
            <p className="mx-auto max-w-md text-xs text-muted-foreground">
              Try resetting your color, room, or finish filters to browse all 10 categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-orange-500 px-4 py-1.5 text-xs font-semibold text-white"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const { safeSel, thickness, finish, unitPrice } = getConfiguredDetails(
                product,
                selections[product.id],
              );
              const isCompared = compareIds.includes(product.id);

              return (
                <div
                  key={product.id}
                  onClick={() => setInspectProductId(product.id)}
                  className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-white/90 shadow-[0_14px_40px_rgba(23,15,8,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_22px_55px_rgba(23,15,8,0.1)] sm:rounded-[1.5rem]"
                  data-testid={`card-product-${product.id}`}
                >
                  <div>
                    {/* Visual Header: keep top Badge & Thickness pills on image, zero bottom category/rating overlay */}
                    <div
                      onClick={(e) => {
                        if (product.image) {
                          e.stopPropagation();
                          setFullscreenImage({
                            src: product.image,
                            alt: product.name,
                            title: product.name,
                            subtitle: `${product.category} • ${thickness.label}`,
                            badge: product.badge,
                          });
                        }
                      }}
                      onContextMenu={(e) => e.preventDefault()}
                      className={`group/img relative flex h-28 w-full select-none flex-col justify-start overflow-hidden bg-[#f4e5d8] p-1.5 sm:h-44 sm:p-2.5 ${
                        product.image ? "cursor-zoom-in" : ""
                      }`}
                    >
                      <div className="absolute inset-0">
                        <ProductPreviewVisual
                          product={product}
                          className="transition duration-500 group-hover/img:scale-105"
                        />
                      </div>
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#140b06]/45 to-transparent" />

                      <div className="relative z-10 flex items-center justify-between gap-1">
                        <span className="max-w-[92px] truncate rounded-full border border-orange-300/30 bg-[#1c110a]/85 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-orange-200 backdrop-blur-md sm:max-w-none sm:px-2.5 sm:text-[9px]">
                          {product.badge}
                        </span>
                        <span className="shrink-0 rounded-full bg-white/95 px-1.5 py-0.5 text-[8px] font-bold text-[#401707] shadow sm:px-2 sm:text-[9px]">
                          {thickness.label}
                        </span>
                      </div>
                    </div>

                    {/* Category & Rating Strip Directly Below Image */}
                    <div className="flex items-center justify-between gap-1 border-b border-orange-100/80 bg-[#fbf5ef]/75 px-2.5 py-1 text-[9px] sm:px-4 sm:py-1.5 sm:text-[10px]">
                      <span className="truncate font-semibold text-foreground/85">
                        {product.category}
                      </span>
                      <span className="flex shrink-0 items-center gap-1 font-bold text-orange-600 sm:gap-1.5">
                        {product.image && (
                          <Maximize2
                            className="h-2.5 w-2.5 text-orange-500/75 sm:h-3 sm:w-3"
                            aria-hidden="true"
                          />
                        )}
                        ★ {product.rating}
                      </span>
                    </div>

                    {/* Title, Problem Solved & Options */}
                    <div className="space-y-1.5 p-2.5 sm:space-y-2 sm:p-4">
                      <div>
                        <h3 className="truncate font-display text-[13px] font-semibold leading-tight text-foreground transition-colors group-hover:text-orange-600 sm:text-lg">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 line-clamp-2 text-[10px] font-medium leading-tight text-orange-700 sm:line-clamp-none sm:text-[11px]">
                          {product.shortProblemSolved}
                        </p>
                      </div>

                      <p className="hidden text-[11px] leading-snug text-muted-foreground sm:line-clamp-2">
                        {product.description}
                      </p>

                      {/* Inline Thickness & Finish Options */}
                      <div
                        className="space-y-1.5 border-t border-border/70 pt-1.5 sm:space-y-2 sm:pt-2.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground sm:text-[9px]">
                            Thickness
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {product.thicknessOptions.map((opt, idx) => (
                              <button
                                key={opt.label}
                                type="button"
                                onClick={() => updateOption(product.id, "thicknessIdx", idx)}
                                className={`rounded-md border px-1.5 py-0.5 text-[9px] font-semibold transition sm:text-[10px] ${
                                  idx === safeSel.thicknessIdx
                                    ? "border-orange-500 bg-orange-50 text-[#7a2f0a]"
                                    : "border-border bg-white text-muted-foreground hover:bg-orange-50/40"
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground sm:text-[9px]">
                            Finish
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {product.finishOptions.map((opt, idx) => (
                              <button
                                key={opt.label}
                                type="button"
                                onClick={() => updateOption(product.id, "finishIdx", idx)}
                                className={`rounded-md border px-1.5 py-0.5 text-[9px] font-semibold transition sm:text-[10px] ${
                                  idx === safeSel.finishIdx
                                    ? "border-[#140e09] bg-[#140e09] text-white"
                                    : "border-border bg-white text-muted-foreground hover:bg-orange-50/40"
                                }`}
                              >
                                {opt.label === "Textured Anti-Slip"
                                  ? "Anti-Slip"
                                  : opt.label === "Glitter Shimmer"
                                    ? "Glitter"
                                    : opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Metadata: Design Code + Swatch + Variant + Best Places */}
                      <div className="flex flex-wrap items-center gap-1 pt-0.5">
                        {product.primaryHex && product.designCode && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-white px-1.5 py-0.5 font-mono text-[8px] font-semibold text-foreground/85 sm:text-[9px]">
                            <span
                              className="h-2 w-2 rounded-full border border-black/15"
                              style={{ backgroundColor: product.primaryHex }}
                            />
                            {product.designCode}
                          </span>
                        )}
                        {product.variant && (
                          <span className="rounded-md border border-orange-200 bg-orange-50/80 px-1.5 py-0.5 text-[8px] font-semibold text-orange-800 sm:text-[9px]">
                            {product.variant}
                          </span>
                        )}
                        {product.places.slice(0, 2).map((place) => (
                          <span
                            key={place}
                            className="hidden rounded-md bg-[#fbf5ef] px-1.5 py-0.5 text-[9px] font-medium text-[#6d2b04] sm:inline-flex"
                          >
                            {place}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div
                    className="flex flex-col items-stretch gap-1.5 border-t border-border/70 px-2.5 pb-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-1 sm:px-4 sm:pb-3.5 sm:pt-2.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-baseline justify-between sm:block">
                      <span className="text-[8px] font-bold uppercase tracking-widest text-muted-foreground sm:block">
                        Rate
                      </span>
                      <span className="font-display text-sm font-bold text-orange-600 sm:text-base">
                        ₹{unitPrice}{" "}
                        <span className="font-sans text-[8px] font-normal text-muted-foreground sm:text-[9px]">
                          / sq.ft
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-1 sm:justify-end">
                      <button
                        type="button"
                        onClick={() => toggleCompare(product.id)}
                        title="Compare this system"
                        className={`rounded-full border px-1.5 py-0.5 text-[9px] font-semibold transition sm:px-2 sm:py-1 sm:text-[10px] ${
                          isCompared
                            ? "border-[#140e09] bg-[#140e09] text-white"
                            : "border-border bg-white text-foreground/80 hover:bg-orange-50"
                        }`}
                        data-testid={`button-compare-${product.id}`}
                      >
                        {isCompared ? "✓ Compare" : "Compare"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setInspectProductId(product.id)}
                        className="rounded-full bg-[#fbf5ef] px-2 py-0.5 text-[9px] font-semibold text-[#6d2b04] hover:bg-orange-100 sm:px-2.5 sm:py-1 sm:text-[10px]"
                      >
                        Inspect
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(product, 450)}
                        title="Add to quote cart"
                        className="rounded-full bg-orange-500 p-1 text-white shadow-sm hover:bg-orange-600 sm:p-1.5"
                        data-testid={`button-add-cart-${product.id}`}
                      >
                        <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Adaptive Filler Card when any filter/category leaves empty trailing grid columns */}
            {(() => {
              const count = filteredProducts.length;
              const rem2 = count % 2;
              const rem3 = count % 3;
              const rem4 = count % 4;
              if (rem2 === 0 && rem3 === 0 && rem4 === 0) return null;

              const spanClass = [
                rem2 === 1 ? "flex col-span-1" : "hidden",
                rem3 === 1
                  ? "lg:flex lg:col-span-2"
                  : rem3 === 2
                    ? "lg:flex lg:col-span-1"
                    : "lg:hidden",
                rem4 === 1
                  ? "xl:flex xl:col-span-3"
                  : rem4 === 2
                    ? "xl:flex xl:col-span-2"
                    : rem4 === 3
                      ? "xl:flex xl:col-span-1"
                      : "xl:hidden",
              ].join(" ");

              return (
                <div
                  className={`${spanClass} flex-col justify-between overflow-hidden rounded-2xl border border-orange-300/30 bg-[linear-gradient(145deg,#1d120a_0%,#2b1a0e_55%,#130b06_100%)] p-3.5 text-white shadow-[0_14px_40px_rgba(23,15,8,0.12)] sm:rounded-[1.5rem] sm:p-6`}
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-200">
                      <Sparkles className="h-3 w-3" />
                      Custom Shade Studio
                    </span>
                    <h3 className="font-display text-base font-semibold leading-snug text-white sm:text-xl">
                      Don&apos;t see your exact shade or floor size?
                    </h3>
                    <p className="text-[11px] leading-relaxed text-white/75 sm:text-xs">
                      We custom-tint metallic swirls, monocolor RAL shades, Alpona inlays, and 3D
                      artwork on-site across Kolkata, Kharagpur, Medinipur, Jhargram &amp; Bankura.
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
                    <a
                      href="https://wa.me/919732990333?text=Hello%20Bengal%20Epoxy!%20I%20would%20like%20a%20custom%20shade%20or%20free%20site%20visit."
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3.5 py-1.5 text-[10px] font-semibold text-white shadow transition hover:bg-orange-400 sm:px-4 sm:py-2 sm:text-xs"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Request Custom Shade
                    </a>
                    <button
                      type="button"
                      onClick={() => scrollToSection("calculator")}
                      className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-white/20 sm:px-3.5 sm:py-2 sm:text-xs"
                    >
                      Estimate Cost
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {activeCategory === "All" && !hasActiveFilters && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setShowAllInAllTab((prev) => !prev)}
              className="rounded-full border border-orange-300 bg-white px-6 py-2.5 text-xs font-semibold text-[#6d2b04] shadow-xs transition hover:border-orange-500 hover:bg-orange-50"
              data-testid="button-bottom-toggle-all-designs"
            >
              {showAllInAllTab
                ? `Collapse to Top ${TOP_ALL_DESIGN_IDS.length} Curated Designs`
                : `View All ${CATALOG_PRODUCTS.length} Epoxy Designs & Shades →`}
            </button>
          </div>
        )}
      </main>

      {/* 4. MONOLITHIC TRANSFORMATION (Before/After Drag Slider + 5-Layer System) */}
      <section
        id="craft-story"
        className="relative overflow-hidden bg-[#140e09] py-14 text-[#f7efe7] sm:py-16"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(249,115,22,0.14),transparent_34%),radial-gradient(circle_at_85%_80%,rgba(255,184,77,0.08),transparent_28%)]" />
        <div className="relative mx-auto max-w-6xl space-y-8 px-3 sm:px-6 lg:px-8">
          <div className="space-y-2 text-center">
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-orange-300 sm:text-xs">
              Monolithic Transformation
            </span>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Aged Mosaic Tiles vs. Bengal Epoxy
            </h2>
            <p className="mx-auto max-w-xl text-xs text-white/70 sm:text-sm">
              Drag horizontally to witness worn heritage tiles and grout joints transform into a
              100% jointless architectural resin floor.
            </p>
          </div>

          <div className="mx-auto max-w-4xl rounded-[1.75rem] border border-white/12 bg-[#1b1410] p-2 shadow-2xl sm:p-3">
            <div
              ref={baSliderRef}
              onMouseDown={(e) => {
                baDraggingRef.current = true;
                updateBeforeAfterPosition(e.clientX);
              }}
              onMouseMove={(e) => {
                if (baDraggingRef.current) updateBeforeAfterPosition(e.clientX);
              }}
              onTouchStart={(e) => {
                baDraggingRef.current = true;
                updateBeforeAfterPosition(e.touches[0].clientX);
              }}
              onTouchMove={(e) => {
                if (baDraggingRef.current) updateBeforeAfterPosition(e.touches[0].clientX);
              }}
              className="relative h-64 w-full cursor-ew-resize select-none overflow-hidden rounded-2xl sm:h-96"
              style={{ touchAction: "pan-y" }}
            >
              {/* BEFORE layer */}
              <img
                src={BEFORE_AFTER_IMAGES.before}
                alt="Before: Heritage room with aged mosaic floor tiles"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-[#140b06]/15 p-3 sm:p-5">
                <div className="ml-auto w-max whitespace-nowrap rounded-full border border-zinc-300/40 bg-zinc-900/85 px-3 py-1 text-[10px] font-bold text-zinc-200 shadow-md backdrop-blur-md sm:text-xs">
                  BEFORE: Aged Mosaic &amp; Joint Wear
                </div>
              </div>

              {/* AFTER clipped layer */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden border-r-4 border-amber-400 shadow-2xl"
                style={{ width: `${baPercent}%` }}
              >
                <div className="relative h-full" style={{ width: `${baSliderWidth}px` }}>
                  <img
                    src={BEFORE_AFTER_IMAGES.after}
                    alt="After: Seamless high-gloss Bengal Epoxy floor"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[#140b06]/10 p-3 sm:p-5">
                    <div className="w-max whitespace-nowrap rounded-full border border-amber-200/70 bg-gradient-to-r from-[#ffe066] via-[#ffbb02] to-[#e06a12] px-3 py-1 text-[10px] font-bold text-[#140e09] shadow-lg sm:text-xs">
                      AFTER: Bengal Monolithic Epoxy
                    </div>
                  </div>
                </div>
              </div>

              {/* Drag Handle */}
              <div
                className="pointer-events-none absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#ffbb02] to-[#e06a12] text-xs font-extrabold text-[#140e09] shadow-[0_8px_22px_rgba(255,187,2,0.45)]"
                style={{ left: `${baPercent}%` }}
              >
                ⇄
              </div>
            </div>

            {/* Clean, unclipped Before vs. After Comparison Notes */}
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-amber-400/30 bg-amber-950/25 px-3.5 py-2.5 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  After — Jointless Resin Upgrade
                </span>
                <p className="mt-1 leading-relaxed text-white/85">
                  100% seamless mirror-gloss or satin seal poured directly over prepared tiles—zero
                  grout traps, moisture-locked, and effortless to mop.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-300/20 bg-zinc-900/55 px-3.5 py-2.5 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-300">
                  Before — Worn Tiles &amp; Grout Joints
                </span>
                <p className="mt-1 leading-relaxed text-white/75">
                  Dull mosaic grids, darkened grout seams trapping dust, and hairline subfloor
                  wear that make heritage rooms look dated.
                </p>
              </div>
            </div>
          </div>

          {/* 5-Layer System Cards */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {[
              { n: "01", t: "Diamond Grind", d: "CSP-3 concrete pore profiling." },
              { n: "02", t: "Vapor Primer", d: "Seals moisture capillary rise." },
              { n: "03", t: "Screed Leveler", d: "Eliminates concrete dips & cracks." },
              { n: "04", t: "Resin Swirl", d: "Hand-poured metallic or Alpona art." },
              { n: "05", t: "Polyaspartic Top", d: "Non-yellowing crystal clear coat." },
            ].map((step, idx) => (
              <div
                key={step.n}
                className={`space-y-1 rounded-2xl border border-white/10 bg-[#1b1410]/85 p-3.5 ${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <span className="font-display text-lg font-bold text-orange-300">{step.n}</span>
                <h4 className="text-xs font-semibold text-white">{step.t}</h4>
                <p className="text-[10px] leading-tight text-white/65">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INSTANT ROOM COST ESTIMATOR */}
      <section id="calculator" className="border-b border-border/70 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-6 px-3 sm:px-6 lg:px-8">
          <div className="space-y-2 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-600 sm:text-[11px]">
              Transparent Pricing
            </span>
            <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Instant Room Cost Estimator
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Calculate real project investment based on room size, slab condition, and configured
              epoxy system.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 rounded-[2rem] border border-orange-200/70 bg-[#fbf5ef] p-4 shadow-[0_18px_50px_rgba(23,15,8,0.06)] sm:p-7 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div>
                <label
                  htmlFor="calc-system-select"
                  className="mb-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d2b04]"
                >
                  Select Epoxy System
                </label>
                <select
                  id="calc-system-select"
                  value={calcProductId}
                  onChange={(e) => setCalcProductId(e.target.value)}
                  className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-xs font-medium text-foreground shadow-xs focus:border-orange-500 focus:outline-none"
                >
                  {CATALOG_PRODUCTS.map((p) => {
                    const details = getConfiguredDetails(p, selections[p.id]);
                    return (
                      <option key={p.id} value={p.id}>
                        {p.name} ({details.thickness.label}) — ₹{details.unitPrice}/sq.ft
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6d2b04]">
                    Room Surface Area:
                  </span>
                  <span className="font-mono font-bold text-orange-600">{calcArea} sq. ft</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={3000}
                  step={50}
                  value={calcArea}
                  onChange={(e) => setCalcArea(Number(e.target.value))}
                  className="w-full accent-orange-500"
                  aria-label="Room Surface Area in square feet"
                />
              </div>

              <div>
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d2b04]">
                  Substrate Condition
                </span>
                <div className="grid grid-cols-3 gap-1.5 text-xs">
                  {(["New", "Good", "Needs Repair"] as const).map((cond) => {
                    const active = calcCondition === cond;
                    const label =
                      cond === "New"
                        ? "New Concrete"
                        : cond === "Good"
                          ? "Good Tiles"
                          : "Needs Repair";
                    return (
                      <button
                        key={cond}
                        type="button"
                        onClick={() => setCalcCondition(cond)}
                        className={`rounded-xl border px-2 py-2 text-[11px] font-semibold transition ${
                          active
                            ? "border-orange-500 bg-orange-500 text-white shadow-sm"
                            : "border-border bg-white text-foreground/80 hover:border-orange-300"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-[1.5rem] border border-orange-500/20 bg-[#140e09] p-5 text-center text-white shadow-xl lg:col-span-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-300">
                Estimated Investment
              </span>

              <div className="font-display text-4xl font-bold text-orange-300">
                ₹{calcTotalAmount.toLocaleString("en-IN")}
              </div>

              <div className="space-y-1.5 border-t border-white/10 pt-3 text-left text-xs text-white/75">
                <div className="flex justify-between">
                  <span>System Base ({calcDetails.thickness.label}):</span>
                  <span className="font-mono font-bold text-white">
                    ₹{calcDetails.unitPrice} / sq.ft
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Diamond Prep &amp; Primer:</span>
                  <span className="font-mono text-white">₹{calcPrepCost} / sq.ft</span>
                </div>
                {calcRepairCost > 0 && (
                  <div className="flex justify-between text-orange-300">
                    <span>Substrate Crack &amp; Level Repair:</span>
                    <span className="font-mono">₹{calcRepairCost} / sq.ft</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => addToCart(calcProduct, calcArea, calcTotalRate)}
                className="be-shimmer w-full rounded-full border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm hover:brightness-105"
              >
                Add Estimate To Cart
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ADDITIONAL SPECIALIZED SERVICES (Very Bottom Section) */}
      <section
        id="specialized-services"
        className="border-b border-border/70 bg-background py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl space-y-8 px-3 sm:px-6 lg:px-8">
          <div className="space-y-2 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-600 sm:text-[11px]">
              Engineering &amp; Structural Protection
            </span>
            <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Additional Specialized Services
            </h2>
            <p className="mx-auto max-w-2xl text-xs leading-6 text-muted-foreground sm:text-sm">
              Standalone technical treatments to stop leaks, eliminate static hazards, or densify
              raw concrete before or instead of decorative resin.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {SPECIALIZED_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Layers;
              const waMessage = `Hello Bengal Epoxy! I want a site inspection for ${service.title} (${service.rateBand}).`;

              return (
                <div
                  key={service.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border/80 bg-white/90 shadow-[0_16px_45px_rgba(23,15,8,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_24px_60px_rgba(23,15,8,0.1)]"
                  data-testid={`card-service-${service.id}`}
                >
                  <div>
                    <div className="relative h-40 w-full overflow-hidden bg-[#140e09]">
                      {service.image && (
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-full w-full object-cover opacity-85"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#140b06]/90 via-[#140b06]/35 to-transparent" />
                      <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-orange-300/35 bg-[#1c110a]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-orange-200 backdrop-blur">
                        <Icon className="h-3 w-3 text-orange-400" />
                        {service.subtitle}
                      </div>
                      <div className="absolute inset-x-3 bottom-3 flex items-end justify-between text-white">
                        <h3 className="font-display text-lg font-semibold sm:text-xl">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-3 p-4 sm:p-5">
                      <div className="rounded-xl border border-orange-100 bg-orange-50/85 px-3 py-2 text-[11px] font-semibold text-[#6d2b04]">
                        Solves: {service.problemSolved}
                      </div>

                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>

                      <div className="space-y-1.5 pt-1">
                        <span className="block text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                          Ideal For
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {service.idealFor.map((place) => (
                            <span
                              key={place}
                              className="inline-flex items-center gap-1 rounded-md bg-[#fbf5ef] px-2 py-0.5 text-[10px] font-medium text-[#6d2b04]"
                            >
                              <Check className="h-3 w-3 text-orange-600" />
                              {place}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-border/70 px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="block text-[9px] font-bold uppercase text-muted-foreground">
                          Indicative Rate
                        </span>
                        <span className="font-display text-base font-bold text-orange-600">
                          {service.rateBand}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[9px] font-bold uppercase text-muted-foreground">
                          Turnaround
                        </span>
                        <span className="text-[11px] font-semibold text-foreground">
                          {service.turnaround}
                        </span>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/919732990333?text=${encodeURIComponent(waMessage)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="be-shimmer flex w-full items-center justify-center gap-1.5 rounded-full border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] py-2.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-105"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Book Technical Site Check
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. BRAND FOOTER (Logo, Quick Links, Contact + Monumental Wordmark) */}
      <footer className="relative overflow-hidden border-t border-white/10 bg-[#0a0908] px-4 pt-12 pb-4 text-xs text-[#f7efe7] sm:px-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(249,115,22,0.14),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(255,255,255,0.06),transparent_24%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.2fr_1fr_1fr]">
          {/* Brand */}
          <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
            <div className="flex items-center gap-3">
              <img
                src={logoImg}
                alt="Bengal Epoxy Logo"
                className="h-12 w-12 rounded-full border border-orange-300/25 bg-[#1b1410] object-contain p-0.5"
                loading="lazy"
                decoding="async"
              />
              <div>
                <div className="font-display text-xl font-semibold tracking-tight text-white">
                  Bengal <span className="text-orange-400">Epoxy</span>
                </div>
                <div className="font-bengali text-[11px] text-[#d6c4b6]">
                  কলকাতার মেঝেতে টেকসই কারুকাজ, আধুনিক ফিনিশ।
                </div>
              </div>
            </div>
            <p className="max-w-sm text-xs leading-6 text-white/60">
              Architectural liquid marble, Bengali Alpona resin inlays, 3D optical floors, and
              heavy-duty industrial coatings crafted on-site across West Bengal.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-300/85">
              Quick Links
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-white/75">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  setLocation("/");
                }}
                className="text-center transition hover:text-orange-300 md:text-left"
              >
                Home
              </a>
              <a
                href="#book-hero"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("book-hero");
                }}
                className="text-center transition hover:text-orange-300 md:text-left"
              >
                3D Book Hero
              </a>
              <a
                href="#guided-finder"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("guided-finder");
                }}
                className="text-center transition hover:text-orange-300 md:text-left"
              >
                Floor Finder
              </a>
              <a
                href="#catalogue"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("catalogue");
                }}
                className="text-center transition hover:text-orange-300 md:text-left"
              >
                Systems Catalogue
              </a>
              <a
                href="#craft-story"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("craft-story");
                }}
                className="text-center transition hover:text-orange-300 md:text-left"
              >
                Before &amp; After
              </a>
              <a
                href="#calculator"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("calculator");
                }}
                className="text-center transition hover:text-orange-300 md:text-left"
              >
                Cost Estimator
              </a>
              <a
                href="#specialized-services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("specialized-services");
                }}
                className="text-center transition hover:text-orange-300 md:text-left"
              >
                More Services
              </a>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  setLocation("/blog");
                }}
                className="text-center transition hover:text-orange-300 md:text-left"
              >
                Blog &amp; Insights
              </a>
            </div>
          </div>

          {/* Contact & Service Areas */}
          <div className="space-y-3 text-center md:text-left">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-300/85">
              Consult &amp; Areas
            </div>
            <div className="flex flex-col items-center gap-2 text-xs text-white/75 md:items-start">
              <a
                href="tel:+919732990333"
                className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-orange-300"
              >
                <Phone className="h-3.5 w-3.5 text-orange-400" />
                +91 97329 90333
              </a>
              <a
                href="https://wa.me/919732990333?text=Hello%20Bengal%20Epoxy!%20I%20would%20like%20to%20book%20a%20free%20site%20visit."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-300 transition hover:text-emerald-200"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Book Free Site Visit on WhatsApp
              </a>
              <p className="pt-1 text-[11px] text-white/55">
                Studio: Jhargram, WB • Serving Kolkata • Kharagpur • Medinipur • Jhargram • Bankura
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl">
          <BengalEpoxyWatermark variant="footer" />
        </div>
      </footer>

      {/* Mobile Sticky Bottom App Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-border bg-white/95 px-3 py-1.5 text-[10px] font-semibold text-foreground/80 shadow-lg backdrop-blur-md md:hidden">
        <button
          type="button"
          onClick={() => scrollToSection("book-hero")}
          className="flex flex-col items-center gap-0.5 hover:text-orange-600"
        >
          <BookOpen className="h-4 w-4" />
          <span>Book</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("guided-finder")}
          className="flex flex-col items-center gap-0.5 hover:text-orange-600"
        >
          <Sparkles className="h-4 w-4 text-orange-600" />
          <span>Matcher</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("catalogue")}
          className="flex flex-col items-center gap-0.5 hover:text-orange-600"
        >
          <Grid className="h-4 w-4" />
          <span>Catalogue</span>
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("calculator")}
          className="flex flex-col items-center gap-0.5 hover:text-orange-600"
        >
          <Calculator className="h-4 w-4" />
          <span>Estimator</span>
        </button>
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center gap-0.5 hover:text-orange-600"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Cart{cartItems.length > 0 ? ` (${cartItems.length})` : ""}</span>
        </button>
      </div>

      {/* MODALS & DRAWERS */}
      <ProductInspectModal
        product={inspectProduct}
        selection={inspectProduct ? selections[inspectProduct.id] : undefined}
        onUpdateOption={updateOption}
        areaSqFt={inspectArea}
        onChangeArea={setInspectArea}
        isCompared={inspectProduct ? compareIds.includes(inspectProduct.id) : false}
        onToggleCompare={toggleCompare}
        onAddToCart={addToCart}
        onOpenFullscreen={(prod) => {
          if (prod.image) {
            setFullscreenImage({
              src: prod.image,
              alt: prod.name,
              title: prod.name,
              subtitle: prod.category,
              badge: prod.badge,
            });
          }
        }}
        onClose={() => setInspectProductId(null)}
      />

      <ProtectedImageLightbox
        image={fullscreenImage}
        onClose={() => setFullscreenImage(null)}
      />

      <CompareSystemsModal
        open={isCompareOpen}
        products={comparedProducts}
        selections={selections}
        onRemoveCompare={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onClearCompare={() => setCompareIds([])}
        onAddToCart={(product) => addToCart(product, 450)}
        onClose={() => setIsCompareOpen(false)}
      />

      <QuoteCartDrawer
        open={isCartOpen}
        items={cartItems}
        onUpdateArea={(idx, area) =>
          setCartItems((prev) =>
            prev.map((item, i) => (i === idx ? { ...item, areaSqFt: area } : item)),
          )
        }
        onRemoveItem={(idx) => setCartItems((prev) => prev.filter((_, i) => i !== idx))}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
}
