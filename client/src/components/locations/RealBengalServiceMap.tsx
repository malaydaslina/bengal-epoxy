import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { RotateCcw } from "lucide-react";
import {
  CITY_ORDER,
  LOCATIONS_DATA,
  type CitySlug,
  type PageLang,
} from "@/data/locations";

interface RealBengalServiceMapProps {
  lang: PageLang;
  selectedSlug: CitySlug;
  onSelectCity?: (slug: CitySlug) => void;
  mode?: "hub" | "city";
  heightClass?: string;
}

function buildCurvedLatLngs(
  from: [number, number],
  to: [number, number],
  offsetLat = 0.08,
): [number, number][] {
  const points: [number, number][] = [];
  const steps = 24;
  const midLat = (from[0] + to[0]) / 2 + offsetLat;
  const midLng = (from[1] + to[1]) / 2;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    const lat = inv * inv * from[0] + 2 * inv * t * midLat + t * t * to[0];
    const lng = inv * inv * from[1] + 2 * inv * t * midLng + t * t * to[1];
    points.push([lat, lng]);
  }
  return points;
}

/**
 * Real interactive Leaflet map of West Bengal using CartoDB Dark Matter tiles,
 * Map Teal (#2bb3a9 / #5ce1d6) route curves from Jhargram HQ, and GPS-accurate city pins.
 */
export function RealBengalServiceMap({
  lang,
  selectedSlug,
  onSelectCity,
  mode = "hub",
  heightClass = "h-[360px] sm:h-[420px]",
}: RealBengalServiceMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelectCity);
  onSelectRef.current = onSelectCity;

  const fitMapView = (map: L.Map) => {
    if (mode === "city") {
      const target = LOCATIONS_DATA[selectedSlug];
      if (selectedSlug === "jhargram") {
        map.setView([target.coordinates.lat, target.coordinates.lng], 10, { animate: true });
      } else {
        const hq = LOCATIONS_DATA.jhargram.coordinates;
        const bounds = L.latLngBounds([
          [hq.lat, hq.lng],
          [target.coordinates.lat, target.coordinates.lng],
        ]);
        map.fitBounds(bounds, { padding: [52, 52], maxZoom: 10, animate: true });
      }
      return;
    }

    const bounds = L.latLngBounds(
      CITY_ORDER.map((slug) => {
        const c = LOCATIONS_DATA[slug].coordinates;
        return [c.lat, c.lng] as [number, number];
      }),
    );
    map.fitBounds(bounds, { padding: [46, 46], maxZoom: 9, animate: true });
  };

  // Initialize Leaflet instance once
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      zoomControl: true,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    // 100% free, API-key-free OpenStreetMap tiles styled with a dark-mode filter on the tile pane only
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const tilePane = map.getPane("tilePane");
    if (tilePane) {
      tilePane.style.filter = "invert(95%) hue-rotate(180deg) brightness(88%) contrast(96%) saturate(60%)";
    }

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    fitMapView(map);

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-draw Map Teal routes and city markers when selectedSlug, lang, or mode updates
  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const hq = LOCATIONS_DATA.jhargram.coordinates;
    const hqLatLng: [number, number] = [hq.lat, hq.lng];

    const citiesToShow: CitySlug[] =
      mode === "city" && selectedSlug !== "jhargram"
        ? ["jhargram", selectedSlug]
        : mode === "city"
          ? ["jhargram"]
          : CITY_ORDER;

    // 1. Service radius highlight around Jhargram HQ
    L.circle(hqLatLng, {
      radius: 18000,
      color: "#e06a12",
      weight: 1,
      opacity: 0.45,
      fillColor: "#e06a12",
      fillOpacity: 0.08,
      interactive: false,
    }).addTo(group);

    // 2. Map Teal route curves from Jhargram HQ to destination cities
    for (const slug of citiesToShow) {
      if (slug === "jhargram") continue;
      const target = LOCATIONS_DATA[slug].coordinates;
      const isSelected = slug === selectedSlug;
      const curveOffset = slug === "kharagpur" ? -0.05 : slug === "bankura" ? 0.06 : 0.11;
      const latLngs = buildCurvedLatLngs(hqLatLng, [target.lat, target.lng], curveOffset);

      L.polyline(latLngs, {
        color: isSelected ? "#5ce1d6" : "#1c9e93",
        weight: isSelected ? 3.2 : 1.8,
        opacity: isSelected ? 0.95 : 0.6,
        dashArray: isSelected ? undefined : "5 6",
        interactive: false,
      }).addTo(group);
    }

    // 3. Interactive GPS City Pins (custom divIcon so Vite never needs external marker PNGs)
    for (const slug of citiesToShow) {
      const city = LOCATIONS_DATA[slug];
      const isSelected = slug === selectedSlug;
      const isHq = Boolean(city.isHeadquarters);
      const labelText =
        lang === "bn"
          ? `${city.bengaliName}${isHq ? " (HQ)" : ""}`
          : `${city.name}${isHq ? " (HQ)" : ""}`;

      // Keep Kharagpur below pin, Jhargram left, and Medinipur right to avoid overlap at overview zoom
      const labelPlacement =
        slug === "kharagpur"
          ? "top: 22px; left: 50%; transform: translateX(-50%);"
          : slug === "jhargram"
            ? "bottom: 22px; left: 50%; transform: translateX(-85%);"
            : slug === "medinipur"
              ? "bottom: 22px; left: 50%; transform: translateX(-10%);"
              : "bottom: 22px; left: 50%; transform: translateX(-50%);";

      const pinColor = isHq ? "#e06a12" : isSelected ? "#5ce1d6" : "#2bb3a9";
      const ringHtml = isSelected
        ? `<span style="position:absolute;inset:-6px;border-radius:9999px;background:${isHq ? "rgba(224,106,18,0.28)" : "rgba(92,225,214,0.28)"};border:1px solid ${pinColor};"></span>`
        : "";

      const icon = L.divIcon({
        className: "be-map-pin-wrapper",
        html: `
          <div style="position:relative;width:16px;height:16px;cursor:pointer;">
            ${ringHtml}
            <span style="position:relative;display:block;width:16px;height:16px;border-radius:9999px;background:${pinColor};border:2.5px solid #0a0908;box-shadow:0 2px 10px rgba(0,0,0,0.65);"></span>
            <span style="position:absolute;${labelPlacement}white-space:nowrap;padding:2px 7px;border-radius:9999px;background:rgba(10,9,8,0.88);border:1px solid ${isSelected ? pinColor : "rgba(43,179,169,0.4)"};color:${isSelected ? "#ffffff" : "#b8f2ec"};font-size:11px;font-weight:${isSelected ? "700" : "600"};letter-spacing:0.01em;box-shadow:0 4px 12px rgba(0,0,0,0.5);">
              ${labelText}
            </span>
          </div>
        `,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });

      const marker = L.marker([city.coordinates.lat, city.coordinates.lng], {
        icon,
        zIndexOffset: isSelected ? 500 : 100,
      }).addTo(group);

      marker.on("click", () => {
        onSelectRef.current?.(slug);
      });
    }

    if (mode === "city") {
      fitMapView(map);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSlug, lang, mode]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#1a9c91]/35 bg-[#091010]">
      <div
        ref={containerRef}
        className={`${heightClass} w-full z-10`}
        data-testid="real-leaflet-map"
        aria-label="Interactive map of Bengal Epoxy service locations in West Bengal"
      />

      {/* Reset / Re-center button */}
      <button
        type="button"
        onClick={() => mapRef.current && fitMapView(mapRef.current)}
        className="absolute right-3 top-3 z-[400] inline-flex items-center gap-1.5 rounded-full border border-[#1a9c91]/45 bg-[#0a0908]/90 px-3 py-1.5 text-[11px] font-semibold text-[#9fe7e1] shadow-lg backdrop-blur transition hover:border-[#5ce1d6] hover:text-white"
      >
        <RotateCcw className="h-3 w-3" />
        <span>{lang === "bn" ? "ম্যাপ রিসেট" : "Fit All Cities"}</span>
      </button>

      {/* Bottom Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1a9c91]/25 bg-[#0a1212] px-3.5 py-2 text-[11px] text-[#9fe7e1]">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e06a12]" />
            <span>{lang === "bn" ? "ঝাড়গ্রাম HQ" : "Jhargram HQ (22.4550° N, 86.9974° E)"}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2bb3a9]" />
            <span>{lang === "bn" ? "পরিষেবা শহর" : "Active Service City"}</span>
          </span>
        </div>
        <span className="text-white/55">
          {lang === "bn" ? "পিন-এ ক্লিক করে তথ্য দেখুন" : "Click any city pin or zoom to explore"}
        </span>
      </div>
    </div>
  );
}
