import { Check, Columns, Maximize2, MessageCircle, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { CatalogProduct } from "@/pages/catalog-data";

export interface SelectedProductOption {
  thicknessIdx: number;
  finishIdx: number;
  colorIdx: number;
}

export type SelectedOptionsMap = Record<string, SelectedProductOption>;

export interface CartItem {
  product: CatalogProduct;
  thicknessLabel: string;
  finishLabel: string;
  colorName: string;
  rateSqFt: number;
  areaSqFt: number;
}

export function getConfiguredDetails(
  product: CatalogProduct,
  sel?: SelectedProductOption,
) {
  const safeSel = sel ?? { thicknessIdx: 0, finishIdx: 0, colorIdx: 0 };
  const thickness = product.thicknessOptions[safeSel.thicknessIdx] ?? product.thicknessOptions[0];
  const finish = product.finishOptions[safeSel.finishIdx] ?? product.finishOptions[0];
  const color = product.colorSwatches[safeSel.colorIdx] ?? product.colorSwatches[0];
  const unitPrice = thickness.pricePerSqFt + finish.delta;
  return { safeSel, thickness, finish, color, unitPrice };
}

export function ProductPreviewVisual({
  product,
  className = "",
}: {
  product: CatalogProduct;
  className?: string;
}) {
  if (product.image) {
    return (
      <img
        src={product.image}
        alt={product.name}
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        style={{ WebkitUserDrag: "none", WebkitTouchCallout: "none", userSelect: "none" } as React.CSSProperties}
        className={`pointer-events-none h-full w-full select-none object-cover ${className}`}
        loading="lazy"
        decoding="async"
      />
    );
  }
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ background: product.bgGradient }}
    >
      {product.isGlitter && (
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(251,191,36,0.9) 1px, transparent 1.5px), radial-gradient(circle, rgba(255,255,255,0.75) 1px, transparent 1.5px)",
            backgroundSize: "24px 24px, 37px 37px",
            backgroundPosition: "0 0, 11px 17px",
          }}
        />
      )}
    </div>
  );
}

interface InspectModalProps {
  product: CatalogProduct | null;
  selection?: SelectedProductOption;
  onUpdateOption: (
    productId: string,
    field: "thicknessIdx" | "finishIdx" | "colorIdx",
    value: number,
  ) => void;
  areaSqFt: number;
  onChangeArea: (area: number) => void;
  isCompared: boolean;
  onToggleCompare: (productId: string) => void;
  onAddToCart: (product: CatalogProduct, area: number) => void;
  onOpenFullscreen?: (product: CatalogProduct) => void;
  onClose: () => void;
}

export function ProductInspectModal({
  product,
  selection,
  onUpdateOption,
  areaSqFt,
  onChangeArea,
  isCompared,
  onToggleCompare,
  onAddToCart,
  onOpenFullscreen,
  onClose,
}: InspectModalProps) {
  if (!product) return null;

  const { safeSel, thickness, finish, color, unitPrice } = getConfiguredDetails(
    product,
    selection,
  );
  const safeArea = Number.isFinite(areaSqFt) && areaSqFt > 0 ? areaSqFt : 0;
  const whatsappText = `Hello Bengal Epoxy! I want details for ${product.name} (${thickness.label}, ${finish.label}, ${color.name} — ₹${unitPrice}/sq.ft) for ~${safeArea} sq.ft (est. ₹${(unitPrice * safeArea).toLocaleString("en-IN")}).`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#140e09]/70 p-3 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspect-modal-title"
      onClick={onClose}
    >
      <div
        className="relative my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[1.75rem] border border-border bg-white p-4 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product specs"
          className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-foreground shadow hover:bg-orange-50"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Preview Banner */}
        <div
          onClick={() => {
            if (product.image && onOpenFullscreen) {
              onOpenFullscreen(product);
            }
          }}
          onContextMenu={(e) => e.preventDefault()}
          className={`group/banner relative h-48 w-full select-none overflow-hidden rounded-2xl bg-[#f4e5d8] sm:h-56 ${
            product.image && onOpenFullscreen ? "cursor-zoom-in" : ""
          }`}
        >
          <ProductPreviewVisual product={product} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140b06]/85 via-[#140b06]/20 to-transparent" />
          <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-orange-300/30 bg-[#1c110a]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-orange-200">
              {product.category}
            </span>
            <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#401707] shadow">
              {thickness.label} Build
            </span>
          </div>
          {product.image && onOpenFullscreen && (
            <div className="pointer-events-none absolute right-14 top-3.5 inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/55 px-2.5 py-1 text-[10px] font-semibold text-white/90 backdrop-blur-sm transition group-hover/banner:bg-black/75">
              <Maximize2 className="h-3 w-3 text-amber-300" />
              <span>Full Screen</span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 text-white">
            <h2 id="inspect-modal-title" className="font-display text-xl font-semibold sm:text-2xl">
              {product.name}
            </h2>
            <p className="text-[11px] text-white/80">
              {product.shortProblemSolved} • ★ {product.rating}
            </p>
          </div>
        </div>

        {/* Interactive Options */}
        <div className="mt-4 grid gap-4 rounded-2xl border border-orange-100 bg-[#fbf5ef] p-3.5 sm:grid-cols-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-orange-700/80">
              Thickness ({thickness.note})
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {product.thicknessOptions.map((opt, idx) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => onUpdateOption(product.id, "thicknessIdx", idx)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    idx === safeSel.thicknessIdx
                      ? "border-orange-500 bg-orange-500 text-white shadow-xs"
                      : "border-border bg-white text-foreground/80 hover:border-orange-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-orange-700/80">
              Finish Sheen
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {product.finishOptions.map((opt, idx) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => onUpdateOption(product.id, "finishIdx", idx)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    idx === safeSel.finishIdx
                      ? "border-[#140e09] bg-[#140e09] text-white"
                      : "border-border bg-white text-foreground/80 hover:border-orange-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-orange-700/80">
              Tone: <span className="text-foreground">{color.name}</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              {product.colorSwatches.map((swatch, idx) => (
                <button
                  key={swatch.name}
                  type="button"
                  title={swatch.name}
                  aria-label={`Select color ${swatch.name}`}
                  onClick={() => onUpdateOption(product.id, "colorIdx", idx)}
                  className={`h-6 w-6 rounded-full border transition ${
                    idx === safeSel.colorIdx
                      ? "border-[#401707] ring-2 ring-orange-500 ring-offset-2"
                      : "border-black/15 hover:scale-105"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Description & Technical Profile */}
        <div className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-600">
              Description &amp; Ideal Spaces
            </h4>
            <p className="leading-relaxed text-muted-foreground">{product.fullDescription}</p>
            <div>
              <span className="block text-[9px] font-bold uppercase text-muted-foreground">
                Best For Places
              </span>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {product.places.map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center gap-1 rounded-md bg-orange-50 px-2 py-0.5 text-[10px] font-medium text-[#6d2b04]"
                  >
                    <Check className="h-3 w-3 text-orange-600" />
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5 rounded-2xl border border-orange-100 bg-[#fbf5ef] p-3.5 text-[11px]">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-600">
              Technical Profile
            </h4>
            <div className="flex justify-between border-b border-orange-200/50 pb-1">
              <span className="text-muted-foreground">Configured Rate:</span>
              <span className="font-bold text-orange-600">₹{unitPrice} / sq.ft</span>
            </div>
            <div className="flex justify-between border-b border-orange-200/50 pb-1">
              <span className="text-muted-foreground">UV Protection:</span>
              <span className="font-medium text-foreground">{product.uvRating}</span>
            </div>
            <div className="flex justify-between border-b border-orange-200/50 pb-1">
              <span className="text-muted-foreground">Anti-Slip:</span>
              <span className="font-medium text-foreground">{product.antiSlip}</span>
            </div>
            <div className="flex justify-between border-b border-orange-200/50 pb-1">
              <span className="text-muted-foreground">Cure Time:</span>
              <span className="font-medium text-foreground">{product.cureTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Warranty:</span>
              <span className="font-semibold text-[#6d2b04]">{product.warranty}</span>
            </div>
          </div>
        </div>

        {/* Quick Area Estimate & Actions */}
        <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div>
              <label
                htmlFor="inspect-area-input"
                className="block text-[9px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                Area (sq.ft)
              </label>
              <Input
                id="inspect-area-input"
                type="number"
                min={50}
                step={25}
                value={areaSqFt}
                onChange={(e) => onChangeArea(Math.max(0, Number(e.target.value)))}
                className="mt-0.5 h-8 w-24 bg-white text-xs font-semibold"
              />
            </div>
            <div>
              <span className="block text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Est. Total
              </span>
              <span className="font-display text-xl font-bold text-orange-600">
                ₹{(unitPrice * safeArea).toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleCompare(product.id)}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-2 text-xs font-semibold transition ${
                isCompared
                  ? "border-[#140e09] bg-[#140e09] text-white"
                  : "border-border bg-white text-foreground hover:bg-orange-50"
              }`}
            >
              <Columns className="h-3.5 w-3.5" />
              {isCompared ? "Comparing" : "Compare"}
            </button>
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, safeArea || 250);
                onClose();
              }}
              className="be-shimmer inline-flex items-center gap-1 rounded-full border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-105"
            >
              <Plus className="h-3.5 w-3.5" />
              Add to Quote
            </button>
            <a
              href={`https://wa.me/919732990333?text=${encodeURIComponent(whatsappText)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CompareModalProps {
  open: boolean;
  products: CatalogProduct[];
  selections: SelectedOptionsMap;
  onRemoveCompare: (productId: string) => void;
  onClearCompare: () => void;
  onAddToCart: (product: CatalogProduct) => void;
  onClose: () => void;
}

export function CompareSystemsModal({
  open,
  products,
  selections,
  onRemoveCompare,
  onClearCompare,
  onAddToCart,
  onClose,
}: CompareModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#140e09]/70 p-3 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      onClick={onClose}
    >
      <div
        className="my-auto max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[1.75rem] border border-border bg-white p-4 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h3
            id="compare-modal-title"
            className="flex items-center gap-2 font-display text-lg font-semibold text-foreground sm:text-xl"
          >
            <Columns className="h-4 w-4 text-orange-600" />
            Side-by-Side System Comparison ({products.length}/3)
          </h3>
          <div className="flex items-center gap-2">
            {products.length > 0 && (
              <button
                type="button"
                onClick={onClearCompare}
                className="text-xs font-semibold text-muted-foreground underline hover:text-red-600"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-bold text-foreground hover:bg-orange-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="py-12 text-center text-sm text-muted-foreground">
            Select up to 3 epoxy systems using the <strong>Compare</strong> button on any product
            card to inspect them side by side.
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const { thickness, finish, color, unitPrice } = getConfiguredDetails(
                product,
                selections[product.id],
              );

              return (
                <div
                  key={product.id}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-[#fbf5ef] p-3.5 text-xs"
                >
                  <div>
                    <div className="relative h-32 w-full overflow-hidden rounded-xl bg-[#f4e5d8]">
                      <ProductPreviewVisual product={product} />
                      <button
                        type="button"
                        onClick={() => onRemoveCompare(product.id)}
                        aria-label={`Remove ${product.name} from compare`}
                        className="absolute right-2 top-2 rounded-full bg-[#140e09]/80 p-1 text-white hover:bg-red-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="mt-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                        {product.category}
                      </span>
                      <h4 className="font-display text-base font-semibold text-foreground">
                        {product.name}
                      </h4>
                      <div className="mt-1 font-display text-lg font-bold text-orange-600">
                        ₹{unitPrice}{" "}
                        <span className="font-sans text-[10px] font-normal text-muted-foreground">
                          / sq.ft
                        </span>
                      </div>
                    </div>

                    <dl className="mt-3 space-y-1.5 border-t border-orange-200/60 pt-2.5 text-[11px]">
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Thickness:</dt>
                        <dd className="font-semibold text-foreground">{thickness.label}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Finish:</dt>
                        <dd className="font-semibold text-foreground">{finish.label}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Color Tone:</dt>
                        <dd className="font-semibold text-foreground">{color.name}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Use Case:</dt>
                        <dd className="text-right font-medium text-foreground">
                          {product.useCase}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Best Places:</dt>
                        <dd className="text-right font-medium text-foreground">
                          {product.places.slice(0, 2).join(", ")}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Slip Rating:</dt>
                        <dd className="font-medium text-foreground">{product.antiSlip}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">UV Rating:</dt>
                        <dd className="font-medium text-foreground">{product.uvRating}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Cure Time:</dt>
                        <dd className="font-medium text-foreground">{product.cureTime}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Warranty:</dt>
                        <dd className="font-semibold text-[#6d2b04]">{product.warranty}</dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product);
                      onClose();
                    }}
                    className="be-shimmer mt-4 w-full rounded-full border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] py-2 text-xs font-semibold text-white shadow-sm hover:brightness-105"
                  >
                    Add Configured System to Quote
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

interface QuoteCartDrawerProps {
  open: boolean;
  items: CartItem[];
  onUpdateArea: (index: number, area: number) => void;
  onRemoveItem: (index: number) => void;
  onClose: () => void;
}

export function QuoteCartDrawer({
  open,
  items,
  onUpdateArea,
  onRemoveItem,
  onClose,
}: QuoteCartDrawerProps) {
  if (!open) return null;

  const totalInvestment = items.reduce(
    (sum, item) => sum + item.rateSqFt * (Number.isFinite(item.areaSqFt) ? item.areaSqFt : 0),
    0,
  );

  const whatsappSummary = `Hello Bengal Epoxy! I want a formal quote totaling ₹${totalInvestment.toLocaleString("en-IN")} for: ${items
    .map(
      (i) =>
        `${i.product.name} (${i.thicknessLabel}, ${i.finishLabel}, ${i.colorName} — ${i.areaSqFt} sq.ft)`,
    )
    .join(" | ")}`;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#140e09]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-cart-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-sm flex-col justify-between border-l border-border bg-white p-4 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-h-0 flex-1 flex-col gap-3">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-orange-600" />
              <h3 id="quote-cart-title" className="font-display text-lg font-semibold text-foreground">
                Your Quote Cart ({items.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quote cart"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-foreground hover:bg-orange-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto pr-1">
            {items.length === 0 ? (
              <div className="py-12 text-center text-xs text-muted-foreground">
                Your quote cart is empty. Add systems from the catalogue or estimator to calculate a
                combined project quote.
              </div>
            ) : (
              items.map((item, idx) => {
                const lineTotal = item.rateSqFt * item.areaSqFt;
                return (
                  <div
                    key={`${item.product.id}-${item.thicknessLabel}-${item.finishLabel}-${idx}`}
                    className="space-y-2 rounded-2xl border border-orange-100 bg-[#fbf5ef] p-3 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-sm font-semibold text-foreground">
                          {item.product.name}
                        </h4>
                        <p className="text-[10px] text-muted-foreground">
                          {item.thicknessLabel} • {item.finishLabel} • {item.colorName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(idx)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-muted-foreground hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <label className="flex items-center gap-1.5 text-[11px] text-foreground/80">
                        <span>Area:</span>
                        <input
                          type="number"
                          min={50}
                          step={25}
                          value={item.areaSqFt}
                          onChange={(e) =>
                            onUpdateArea(idx, Math.max(50, Number(e.target.value) || 50))
                          }
                          className="w-20 rounded-md border border-border bg-white px-2 py-0.5 text-center font-mono text-xs font-bold"
                        />
                        <span>sq.ft</span>
                      </label>
                      <span className="font-display text-base font-bold text-orange-600">
                        ₹{lineTotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="mt-4 space-y-3 border-t border-border pt-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">Estimated Total:</span>
            <span className="font-display text-xl font-bold text-orange-600">
              ₹{totalInvestment.toLocaleString("en-IN")}
            </span>
          </div>
          <a
            href={
              items.length > 0
                ? `https://wa.me/919732990333?text=${encodeURIComponent(whatsappSummary)}`
                : "https://wa.me/919732990333?text=Hello%20Bengal%20Epoxy!%20I%20would%20like%20a%20quote."
            }
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-600 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send Quote to WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
