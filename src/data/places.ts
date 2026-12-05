import { STATIONS } from "./metro";
import type { Bilingual } from "./offices";

export type StartPlace = { id: string; kind: "station" | "bus" | "hotel"; name: Bilingual; lat: number; lng: number };

const extras: StartPlace[] = [
  { id: "bus-turgoman", kind: "bus", name: { ar: "موقف الترجمان", en: "Turgoman Bus Station" }, lat: 30.0566, lng: 31.2433 },
  { id: "bus-ramses", kind: "bus", name: { ar: "موقف رمسيس (أحمد حلمي)", en: "Ramses (Ahmed Helmy) Bus Station" }, lat: 30.0655, lng: 31.2475 },
  { id: "bus-giza", kind: "bus", name: { ar: "موقف الجيزة", en: "Giza Bus Station" }, lat: 30.0099, lng: 31.2087 },
  { id: "bus-abbassia", kind: "bus", name: { ar: "موقف عبود", en: "Aboud Bus Station" }, lat: 30.0908, lng: 31.2445 },
  { id: "hotel-ramses-hilton", kind: "hotel", name: { ar: "فندق رمسيس هيلتون", en: "Ramses Hilton" }, lat: 30.0503, lng: 31.232 },
  { id: "hotel-steigenberger", kind: "hotel", name: { ar: "فندق شتايجنبرجر التحرير", en: "Steigenberger Tahrir" }, lat: 30.0459, lng: 31.235 },
  { id: "hotel-marriott", kind: "hotel", name: { ar: "فندق ماريوت الزمالك", en: "Cairo Marriott, Zamalek" }, lat: 30.0574, lng: 31.2242 },
];

export const START_PLACES: StartPlace[] = [
  ...STATIONS.map((s) => ({ id: `st-${s.id}`, kind: "station" as const, name: { ar: `محطة ${s.ar}`, en: `${s.en} Station` }, lat: s.lat, lng: s.lng })),
  ...extras,
];
