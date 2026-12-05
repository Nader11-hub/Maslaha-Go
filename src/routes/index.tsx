import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useMemo, useState } from "react";
import { AlertTriangle, Car, Check, Clock, Footprints, LocateFixed, Train, Wallet, Zap, PiggyBank } from "lucide-react";
import { OFFICES, type Office } from "@/data/offices";
import { START_PLACES } from "@/data/places";
import { stationById } from "@/data/metro";
import { planDay, type DayPlan, type Leg, type Mode, type Pt } from "@/lib/routing";
import { fmtTime, useI18n } from "@/lib/i18n";
import { OfficeDetails } from "@/components/OfficeDetails";
import type { MapLine, MapPin } from "@/components/RouteMap";

const RouteMap = lazy(() => import("@/components/RouteMap"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مصلحة جو – خطط زيارتك للمصالح الحكومية" },
      { name: "description", content: "Plan the cheapest or fastest metro and walking route to your Cairo government offices, in the best order." },
      { property: "og:title", content: "Maslaha Go – plan your government office day" },
      { property: "og:description", content: "Cheapest or fastest metro and walking route to your Cairo government offices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Start = { label: string; pt: Pt };

function nowMinutes() {
  const d = new Date();
  return Math.ceil((d.getHours() * 60 + d.getMinutes()) / 15) * 15;
}
const toInput = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

function Index() {
  const { t, pick, lang } = useI18n();
  const [startId, setStartId] = useState("");
  const [geo, setGeo] = useState<Pt | null>(null);
  const [locState, setLocState] = useState<"idle" | "busy" | "error">("idle");
  const [selected, setSelected] = useState<string[]>([]);
  const [mode, setMode] = useState<Mode>("cheapest");
  const [time, setTime] = useState("08:30");
  const [plan, setPlan] = useState<{ plan: DayPlan<Office>; start: Start; day: number } | null>(null);

  const start: Start | null = useMemo(() => {
    if (startId === "geo" && geo) return { label: t("myLocationLabel"), pt: geo };
    const p = START_PLACES.find((s) => s.id === startId);
    return p ? { label: pick(p.name), pt: p } : null;
  }, [startId, geo, pick, t]);

  const locate = () => {
    if (!navigator.geolocation) return setLocState("error");
    setLocState("busy");
    navigator.geolocation.getCurrentPosition(
      (pos) => { setGeo({ lat: pos.coords.latitude, lng: pos.coords.longitude }); setStartId("geo"); setLocState("idle"); },
      () => setLocState("error"),
      { timeout: 10000 },
    );
  };

  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const run = () => {
    if (!start || selected.length === 0) return;
    const [h, m] = time.split(":").map(Number);
    const offices = OFFICES.filter((o) => selected.includes(o.id));
    setPlan({ plan: planDay(start.pt, offices, mode, (h ?? 8) * 60 + (m ?? 0)), start, day: new Date().getDay() });
    requestAnimationFrame(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth" }));
  };

  const groups = (["station", "bus", "hotel"] as const).map((k) => ({
    k, label: t(k === "station" ? "stations" : k === "bus" ? "busStations" : "hotels"),
    items: START_PLACES.filter((p) => p.kind === k),
  }));

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-primary p-5 text-primary-foreground shadow-[var(--shadow-soft)]">
        <h1 className="text-2xl font-bold leading-snug">{t("tagline")}</h1>
        <p className="mt-2 text-sm opacity-85">{t("install")}</p>
      </section>

      <Step n={1} title={t("step1")}>
        <select
          aria-label={t("chooseStart")}
          value={startId}
          onChange={(e) => setStartId(e.target.value)}
          className="w-full rounded-xl border border-input bg-popover px-3 py-3 text-base"
        >
          <option value="">{t("chooseStart")}</option>
          {geo && <option value="geo">{t("myLocationLabel")}</option>}
          {groups.map((g) => (
            <optgroup key={g.k} label={g.label}>
              {g.items.map((p) => <option key={p.id} value={p.id}>{pick(p.name)}</option>)}
            </optgroup>
          ))}
        </select>
        <button onClick={locate} className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          <LocateFixed className="h-4 w-4" />{locState === "busy" ? t("locating") : t("myLocation")}
        </button>
        {locState === "error" && <p className="mt-1 text-xs text-destructive">{t("locError")}</p>}
      </Step>

      <Step n={2} title={t("step2")}>
        <div className="space-y-2">
          {OFFICES.map((o) => {
            const on = selected.includes(o.id);
            return (
              <button
                key={o.id}
                onClick={() => toggle(o.id)}
                aria-pressed={on}
                className={`grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border p-3 text-start transition ${on ? "border-primary bg-secondary" : "border-border bg-popover"}`}
              >
                <span className={`grid h-6 w-6 place-items-center rounded-md border ${on ? "border-primary bg-primary text-primary-foreground" : "border-input"}`}>
                  {on && <Check className="h-4 w-4" />}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{pick(o.name)}</span>
                  <span className="block text-xs text-muted-foreground">{pick(o.area)} · {fmtTime(o.open, lang)}–{fmtTime(o.close, lang)}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{t("sample")}</p>
      </Step>

      <Step n={3} title={t("step3")}>
        <div className="grid grid-cols-2 gap-2">
          {([["cheapest", PiggyBank, "cheapestHint"], ["fastest", Zap, "fastestHint"]] as const).map(([m, Icon, hint]) => (
            <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m}
              className={`rounded-xl border p-3 text-start ${mode === m ? "border-primary bg-secondary" : "border-border bg-popover"}`}>
              <Icon className="mb-1 h-5 w-5 text-primary" />
              <span className="block font-semibold">{t(m)}</span>
              <span className="block text-xs text-muted-foreground">{t(hint)}</span>
            </button>
          ))}
        </div>
        <label className="mt-3 flex items-center justify-between gap-3 text-sm font-medium">
          {t("startTime")}
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} onFocus={() => time === "08:30" && setTime(toInput(Math.max(nowMinutes(), 8 * 60)))}
            className="rounded-xl border border-input bg-popover px-3 py-2" />
        </label>
      </Step>

      <button
        onClick={run}
        disabled={!start || selected.length === 0}
        className="w-full rounded-2xl bg-primary py-4 text-lg font-bold text-primary-foreground shadow-[var(--shadow-soft)] disabled:opacity-50"
      >
        {t("plan")}
      </button>
      {(!start || selected.length === 0) && <p className="-mt-4 text-center text-xs text-muted-foreground">{t("pickOne")}</p>}

      {plan && <Result {...plan} />}
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-sm">{n}</span>{title}
      </h2>
      {children}
    </section>
  );
}

function Result({ plan, start, day }: { plan: DayPlan<Office>; start: Start; day: number }) {
  const { t, pick, lang } = useI18n();
  const { lines, pins } = useMemo(() => {
    const lines: MapLine[] = plan.stops.flatMap((s) => s.trip.legs.map((l) => ({ path: l.path, color: l.kind === "metro" ? `--line-${l.line}` : "--primary", dashed: l.kind !== "metro" })));
    const pins: MapPin[] = [{ ...start.pt, label: start.label }, ...plan.stops.map((s) => ({ lat: s.office.lat, lng: s.office.lng, label: pick(s.office.name) }))];
    return { lines, pins };
  }, [plan, start, pick]);

  return (
    <section id="result" className="space-y-4 scroll-mt-20">
      <h2 className="text-2xl font-bold text-primary">{t("yourPlan")}</h2>
      <div className="grid grid-cols-3 gap-2 text-center">
        <Stat icon={<Clock className="h-4 w-4" />} label={t("total")} value={`${plan.minutes} ${t("min")}`} />
        <Stat icon={<Wallet className="h-4 w-4" />} label={t("cost")} value={`${plan.cost} ${t("egp")}`} />
        <Stat icon={<Check className="h-4 w-4" />} label={t("finish")} value={fmtTime(plan.finish, lang)} />
      </div>
      <ClientOnly fallback={<div className="h-72 rounded-2xl bg-muted" />}>
        <Suspense fallback={<div className="h-72 rounded-2xl bg-muted" />}>
          <RouteMap lines={lines} pins={pins} />
        </Suspense>
      </ClientOnly>

      <ol className="space-y-4">
        {plan.stops.map((s, i) => (
          <li key={s.office.id} className="rounded-2xl border border-border bg-card p-4">
            <ul className="mb-3 space-y-2 border-s-2 border-dashed border-border ps-3">
              {s.trip.legs.filter((l) => l.kind === "metro" || l.meters > 30).map((l, j) => <LegRow key={j} leg={l} />)}
            </ul>
            <h3 className="flex items-center gap-2 font-bold">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-sm text-primary-foreground">{i + 1}</span>
              {pick(s.office.name)}
            </h3>
            <p className="mt-1 text-sm">{t("arrive")} {fmtTime(s.arrive, lang)}{s.start > s.arrive && ` · ${t("wait")} ${fmtTime(s.start, lang)}`}</p>
            <p className="text-xs text-muted-foreground">{t("visit")}: {s.office.visitMinutes} {t("min")}</p>
            {!s.office.days.includes(day) && <Alert tone="bad">{t("closedToday")}</Alert>}
            {s.status === "closed" && <Alert tone="bad">{t("closed")}</Alert>}
            {s.status === "closingSoon" && <Alert tone="warn">{t("closingSoon")}</Alert>}
            <div className="mt-3 border-t border-border pt-3"><OfficeDetails office={s.office} /></div>
          </li>
        ))}
      </ol>
      <p className="text-center text-xs text-muted-foreground">{t("estimates")}</p>
    </section>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-secondary p-3">
      <div className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground">{icon}{label}</div>
      <div className="mt-1 font-display font-bold">{value}</div>
    </div>
  );
}

function Alert({ tone, children }: { tone: "warn" | "bad"; children: React.ReactNode }) {
  return (
    <p className={`mt-2 flex items-start gap-1.5 rounded-lg p-2 text-xs font-medium ${tone === "bad" ? "bg-destructive/10 text-destructive" : "bg-warning/15 text-foreground"}`}>
      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />{children}
    </p>
  );
}

function LegRow({ leg }: { leg: Leg }) {
  const { t, lang } = useI18n();
  const name = (id: string) => { const s = stationById.get(id); return s ? (lang === "ar" ? s.ar : s.en) : id; };
  if (leg.kind === "metro") {
    return (
      <li className="flex items-start gap-2 text-sm">
        <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${leg.line === 1 ? "bg-line-1 text-primary-foreground" : leg.line === 2 ? "bg-line-2 text-foreground" : "bg-line-3 text-primary-foreground"}`}>{leg.line}</span>
        <span>
          <Train className="me-1 inline h-4 w-4" />
          {t("ride")} {leg.line} {t("fromSt")} <b>{name(leg.from)}</b> {t("toSt")} <b>{name(leg.to)}</b>
          <span className="block text-xs text-muted-foreground">{t("towards")} {name(leg.towards)} · {leg.stops} {t("stops")} · {leg.minutes} {t("min")}</span>
        </span>
      </li>
    );
  }
  const Icon = leg.kind === "taxi" ? Car : Footprints;
  return (
    <li className="flex items-center gap-2 text-sm text-muted-foreground">
      <Icon className="h-4 w-4 shrink-0" />
      {t(leg.kind)} {leg.meters} {t("m")} · {leg.minutes} {t("min")}{leg.cost > 0 && ` · ~${leg.cost} ${t("egp")}`}
    </li>
  );
}
