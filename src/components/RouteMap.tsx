import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Pt } from "@/lib/routing";

export type MapLine = { path: Pt[]; color: string; dashed: boolean };
export type MapPin = Pt & { label: string };

export default function RouteMap({ lines, pins }: { lines: MapLine[]; pins: MapPin[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const map = L.map(ref.current, { zoomControl: true, attributionControl: true });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap contributors" }).addTo(map);
    const css = getComputedStyle(document.documentElement);
    const bounds = L.latLngBounds([]);
    for (const l of lines) {
      const color = css.getPropertyValue(l.color).trim() || "#7a2e1f";
      L.polyline(l.path.map((p) => [p.lat, p.lng] as [number, number]), { color, weight: 5, dashArray: l.dashed ? "4 8" : "" }).addTo(map);
      l.path.forEach((p) => bounds.extend([p.lat, p.lng]));
    }
    pins.forEach((p, i) => {
      L.marker([p.lat, p.lng], {
        icon: L.divIcon({ className: "", html: `<div style="background:var(--primary);color:var(--primary-foreground);width:26px;height:26px;border-radius:999px;display:grid;place-items:center;font-weight:700;border:2px solid white">${i === 0 ? "★" : i}</div>`, iconSize: [26, 26] }),
      }).bindTooltip(p.label).addTo(map);
      bounds.extend([p.lat, p.lng]);
    });
    if (bounds.isValid()) map.fitBounds(bounds, { padding: [24, 24] });
    return () => { map.remove(); };
  }, [lines, pins]);
  return <div ref={ref} className="isolate z-0 h-72 w-full overflow-hidden rounded-2xl border border-border" />;
}
