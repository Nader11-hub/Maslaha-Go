import { LINES, STATIONS, metroFare, stationById } from "@/data/metro";

export type Pt = { lat: number; lng: number };
export type Mode = "cheapest" | "fastest";

export const WALK_M_PER_MIN = 75;
export const TAXI_M_PER_MIN = 350;
export const MIN_PER_STOP = 2.5;
export const TRANSFER_MIN = 6;
export const WAIT_MIN = 4;
/** Walks longer than this become a taxi in "fastest" mode. */
export const MAX_WALK_FASTEST_M = 1200;
export const taxiFare = (m: number) => Math.round(15 + (m / 1000) * 7);

export function distanceM(a: Pt, b: Pt): number {
  const R = 6371000;
  const toR = (d: number) => (d * Math.PI) / 180;
  const dLat = toR(b.lat - a.lat);
  const dLng = toR(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toR(a.lat)) * Math.cos(toR(b.lat)) * Math.sin(dLng / 2) ** 2;
  // ×1.3: streets are not straight lines
  return 2 * R * Math.asin(Math.sqrt(h)) * 1.3;
}

export type Leg =
  | { kind: "walk" | "taxi"; meters: number; minutes: number; cost: number; path: Pt[] }
  | { kind: "metro"; line: number; from: string; to: string; towards: string; stops: number; minutes: number; path: Pt[] };

export type Trip = { legs: Leg[]; minutes: number; cost: number };

function street(a: Pt, b: Pt, mode: Mode): Leg {
  const meters = Math.round(distanceM(a, b));
  if (mode === "fastest" && meters > MAX_WALK_FASTEST_M) {
    return { kind: "taxi", meters, minutes: Math.ceil(meters / TAXI_M_PER_MIN) + 5, cost: taxiFare(meters), path: [a, b] };
  }
  return { kind: "walk", meters, minutes: Math.ceil(meters / WALK_M_PER_MIN), cost: 0, path: [a, b] };
}

type Node = { st: string; line: number };
const key = (n: Node) => `${n.st}|${n.line}`;

const nodes: Node[] = [];
const adj = new Map<string, { to: string; w: number }[]>();
const add = (a: string, b: string, w: number) => {
  (adj.get(a) ?? adj.set(a, []).get(a)!).push({ to: b, w });
};
for (const line of LINES) {
  line.stations.forEach((st, i) => {
    nodes.push({ st, line: line.id });
    const next = line.stations[i + 1];
    if (next) {
      add(`${st}|${line.id}`, `${next}|${line.id}`, MIN_PER_STOP);
      add(`${next}|${line.id}`, `${st}|${line.id}`, MIN_PER_STOP);
    }
  });
}
for (const a of nodes) for (const b of nodes) if (a.st === b.st && a.line !== b.line) add(key(a), key(b), TRANSFER_MIN);

/** Metro trip between two stations: shortest time, with transfers. */
function metroLegs(fromSt: string, toSt: string): { legs: Leg[]; minutes: number; stops: number } | null {
  const dist = new Map<string, number>();
  const prev = new Map<string, string>();
  const todo = new Set<string>();
  for (const n of nodes) {
    const k = key(n);
    todo.add(k);
    dist.set(k, n.st === fromSt ? 0 : Infinity);
  }
  while (todo.size) {
    let best: string | null = null;
    for (const k of todo) if (best === null || (dist.get(k) ?? Infinity) < (dist.get(best) ?? Infinity)) best = k;
    if (best === null || (dist.get(best) ?? Infinity) === Infinity) break;
    todo.delete(best);
    for (const e of adj.get(best) ?? []) {
      const d = (dist.get(best) ?? Infinity) + e.w;
      if (d < (dist.get(e.to) ?? Infinity)) { dist.set(e.to, d); prev.set(e.to, best); }
    }
  }
  let end: string | null = null;
  for (const n of nodes) if (n.st === toSt && (end === null || (dist.get(key(n)) ?? Infinity) < (dist.get(end) ?? Infinity))) end = key(n);
  if (!end || (dist.get(end) ?? Infinity) === Infinity) return null;
  const chain: Node[] = [];
  for (let k: string | undefined = end; k; k = prev.get(k)) {
    const [st, line] = k.split("|");
    chain.unshift({ st: st!, line: Number(line) });
  }
  const legs: Leg[] = [];
  let stops = 0;
  let i = 0;
  while (i < chain.length - 1) {
    const line = chain[i]!.line;
    let j = i;
    while (j + 1 < chain.length && chain[j + 1]!.line === line) j++;
    if (j > i) {
      const seq = chain.slice(i, j + 1);
      const lineDef = LINES.find((l) => l.id === line)!;
      const forward = lineDef.stations.indexOf(seq[1]!.st) > lineDef.stations.indexOf(seq[0]!.st);
      const towards = forward ? lineDef.stations[lineDef.stations.length - 1]! : lineDef.stations[0]!;
      legs.push({
        kind: "metro", line, from: seq[0]!.st, to: seq[seq.length - 1]!.st, towards, stops: j - i,
        minutes: Math.round((j - i) * MIN_PER_STOP + WAIT_MIN),
        path: seq.map((n) => { const s = stationById.get(n.st)!; return { lat: s.lat, lng: s.lng }; }),
      });
      stops += j - i;
    }
    i = j === i ? i + 1 : j;
  }
  const transfers = Math.max(0, legs.length - 1);
  return { legs, minutes: legs.reduce((s, l) => s + l.minutes, 0) + transfers * TRANSFER_MIN, stops };
}

const nearest = (p: Pt, n: number) =>
  [...STATIONS].sort((a, b) => distanceM(p, a) - distanceM(p, b)).slice(0, n);

const score = (t: Trip, mode: Mode) => (mode === "cheapest" ? t.cost * 4 + t.minutes : t.minutes + t.cost * 0.2);

/** Best trip from a to b by metro + walking (taxi for long walks in "fastest"). */
export function planTrip(a: Pt, b: Pt, mode: Mode): Trip {
  const direct = street(a, b, mode);
  let best: Trip = { legs: [direct], minutes: direct.minutes, cost: direct.kind === "metro" ? 0 : direct.cost };
  for (const s1 of nearest(a, 3)) {
    for (const s2 of nearest(b, 3)) {
      if (s1.id === s2.id) continue;
      const m = metroLegs(s1.id, s2.id);
      if (!m) continue;
      const w1 = street(a, s1, mode);
      const w2 = street(s2, b, mode);
      const c1 = w1.kind === "metro" ? 0 : w1.cost;
      const c2 = w2.kind === "metro" ? 0 : w2.cost;
      const trip: Trip = { legs: [w1, ...m.legs, w2], minutes: w1.minutes + m.minutes + w2.minutes, cost: c1 + c2 + metroFare(m.stops) };
      if (score(trip, mode) < score(best, mode)) best = trip;
    }
  }
  return best;
}

function permutations<T>(arr: T[]): T[][] {
  if (arr.length <= 1) return [arr];
  return arr.flatMap((x, i) => permutations([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p]));
}

export type Stop<O> = { office: O; trip: Trip; arrive: number; start: number; leave: number; status: "ok" | "closingSoon" | "closed" };
export type DayPlan<O> = { stops: Stop<O>[]; minutes: number; cost: number; finish: number; missed: number };

type OfficeLike = Pt & { open: number; close: number; visitMinutes: number };
export const CLOSING_SOON_MIN = 60;

/** Choose the visit order that misses the fewest offices, then is cheapest/fastest. */
export function planDay<O extends OfficeLike>(start: Pt, offices: O[], mode: Mode, startMin: number): DayPlan<O> {
  let best: DayPlan<O> | null = null;
  for (const order of permutations(offices)) {
    let here: Pt = start;
    let t = startMin;
    let cost = 0;
    let missed = 0;
    const stops: Stop<O>[] = [];
    for (const o of order) {
      const trip = planTrip(here, o, mode);
      const arrive = t + trip.minutes;
      const begin = Math.max(arrive, o.open);
      const leave = begin + o.visitMinutes;
      const status = leave > o.close ? "closed" : arrive > o.close - CLOSING_SOON_MIN ? "closingSoon" : "ok";
      if (status === "closed") missed++;
      stops.push({ office: o, trip, arrive, start: begin, leave, status });
      cost += trip.cost;
      t = leave;
      here = o;
    }
    const plan: DayPlan<O> = { stops, minutes: t - startMin, cost, finish: t, missed };
    const s = (p: DayPlan<O>) => p.missed * 1e6 + (mode === "cheapest" ? p.cost * 4 + p.minutes : p.minutes + p.cost * 0.2);
    if (!best || s(plan) < s(best)) best = plan;
  }
  return best ?? { stops: [], minutes: 0, cost: 0, finish: startMin, missed: 0 };
}
