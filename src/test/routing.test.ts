import { describe, expect, it } from "vitest";
import { metroFare, stationById } from "@/data/metro";
import { planDay, planTrip } from "@/lib/routing";

const st = (id: string) => stationById.get(id)!;

describe("metro fares", () => {
  it("uses station-count bands", () => {
    expect(metroFare(9)).toBe(8);
    expect(metroFare(10)).toBe(10);
    expect(metroFare(17)).toBe(15);
    expect(metroFare(30)).toBe(20);
  });
});

describe("trip planning", () => {
  it("rides line 2 from Giza to Sadat", () => {
    const t = planTrip(st("giza"), st("sadat"), "cheapest");
    const metro = t.legs.filter((l) => l.kind === "metro");
    expect(metro).toHaveLength(1);
    expect(metro[0]).toMatchObject({ line: 2 });
  });
  it("transfers between lines when needed", () => {
    const t = planTrip(st("helwan"), st("dokki"), "cheapest");
    expect(t.legs.filter((l) => l.kind === "metro").length).toBe(2);
  });
  it("cheapest mode never uses a taxi", () => {
    const t = planTrip({ lat: 30.0, lng: 31.5 }, st("sadat"), "cheapest");
    expect(t.legs.some((l) => l.kind === "taxi")).toBe(false);
  });
});

describe("day ordering", () => {
  it("visits the office that closes earlier first", () => {
    const a = { ...st("helwan"), open: 480, close: 560, visitMinutes: 30, id: "early" };
    const b = { ...st("sadat"), open: 480, close: 900, visitMinutes: 30, id: "late" };
    const plan = planDay(st("sadat"), [b, a], "cheapest", 480);
    expect(plan.stops[0]!.office.id).toBe("early");
    expect(plan.missed).toBe(0);
  });
});
