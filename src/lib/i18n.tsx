import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Bilingual } from "@/data/offices";

export type Lang = "ar" | "en";

const dict = {
  appName: { ar: "مصلحة جو", en: "Maslaha Go" },
  tagline: { ar: "أرخص وأسرع طريق لمصلحتك الحكومية في القاهرة", en: "The cheapest or fastest way to your government office in Cairo" },
  navPlan: { ar: "خطط يومك", en: "Plan my day" },
  navOffices: { ar: "المصالح", en: "Offices" },
  step1: { ar: "من فين هتبدأ؟", en: "Where are you starting?" },
  step2: { ar: "رايح أنهي مصالح؟", en: "Which offices do you need?" },
  step3: { ar: "تحب توفر فلوس ولا وقت؟", en: "Save money or save time?" },
  cheapest: { ar: "الأرخص", en: "Cheapest" },
  cheapestHint: { ar: "مترو ومشي فقط", en: "Metro and walking only" },
  fastest: { ar: "الأسرع", en: "Fastest" },
  fastestHint: { ar: "تاكسي للمسافات الطويلة مشياً", en: "Taxi for long walks" },
  startTime: { ar: "هتتحرك الساعة", en: "Leaving at" },
  myLocation: { ar: "استخدم موقعي الحالي", en: "Use my current location" },
  locating: { ar: "جاري تحديد موقعك…", en: "Finding you…" },
  locError: { ar: "مقدرناش نحدد موقعك، اختار من القائمة.", en: "Couldn't get your location — pick from the list." },
  myLocationLabel: { ar: "موقعي الحالي", en: "My current location" },
  chooseStart: { ar: "اختار مكان البداية", en: "Choose a starting point" },
  stations: { ar: "محطات المترو", en: "Metro stations" },
  busStations: { ar: "مواقف الأتوبيس", en: "Bus stations" },
  hotels: { ar: "فنادق", en: "Hotels" },
  plan: { ar: "اعملي الخطة", en: "Plan my day" },
  pickOne: { ar: "اختار مكان البداية ومصلحة واحدة على الأقل", en: "Pick a start and at least one office" },
  yourPlan: { ar: "خطتك", en: "Your plan" },
  total: { ar: "الوقت الكلي", en: "Total time" },
  cost: { ar: "التكلفة التقريبية", en: "Estimated cost" },
  finish: { ar: "هتخلص حوالي", en: "Done around" },
  min: { ar: "دقيقة", en: "min" },
  egp: { ar: "جنيه", en: "EGP" },
  m: { ar: "متر", en: "m" },
  walk: { ar: "امشِ", en: "Walk" },
  taxi: { ar: "تاكسي", en: "Taxi" },
  ride: { ar: "اركب مترو الخط", en: "Take Metro Line" },
  fromSt: { ar: "من", en: "from" },
  toSt: { ar: "لحد", en: "to" },
  towards: { ar: "اتجاه", en: "towards" },
  stops: { ar: "محطات", en: "stops" },
  arrive: { ar: "توصل", en: "Arrive" },
  wait: { ar: "استنى لحد ما يفتح", en: "Wait until opening at" },
  visit: { ar: "مدة الإنجاز المتوقعة", en: "Expected time inside" },
  closingSoon: { ar: "خلي بالك: هتوصل قبل القفل بأقل من ساعة", en: "Heads up: you arrive less than an hour before closing" },
  closed: { ar: "غالباً مش هتلحق — المصلحة هتقفل قبل ما تخلص", en: "You likely won't make it — it closes before you'd finish" },
  closedToday: { ar: "المصلحة دي مقفولة النهارده", en: "This office is closed today" },
  bring: { ar: "هات معاك", en: "Bring with you" },
  services: { ar: "الخدمات", en: "Services" },
  hours: { ar: "المواعيد", en: "Hours" },
  report: { ar: "بلّغ عن معلومة غلط", en: "Report wrong info" },
  help: { ar: "مساعدة على واتساب", en: "Help on WhatsApp" },
  sample: { ar: "بيانات تجريبية — اتأكد من المواعيد قبل ما تروح.", en: "Sample data — confirm hours before you go." },
  estimates: { ar: "الأوقات والأسعار تقريبية.", en: "Times and prices are estimates." },
  officesTitle: { ar: "دليل المصالح", en: "Office directory" },
  officesIntro: { ar: "المواعيد والأوراق المطلوبة لكل مصلحة.", en: "Hours and required papers for each office." },
  addToPlan: { ar: "خطط زيارة", en: "Plan a visit" },
  install: { ar: "ضيفه على شاشة موبايلك من قائمة المتصفح ← \"إضافة إلى الشاشة الرئيسية\"", en: "Add it to your home screen from your browser menu → \"Add to Home screen\"" },
  replan: { ar: "عدّل الخطة", en: "Change plan" },
  map: { ar: "الخريطة", en: "Map" },
} satisfies Record<string, Bilingual>;

export type DictKey = keyof typeof dict;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey) => string; pick: (b: Bilingual) => string };
const I18n = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    if (saved === "en" || saved === "ar") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); window.localStorage.setItem("lang", l); };
  const value: Ctx = { lang, setLang, t: (k) => dict[k][lang], pick: (b) => b[lang] };
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}

export function useI18n(): Ctx {
  const c = useContext(I18n);
  if (!c) throw new Error("useI18n outside I18nProvider");
  return c;
}

export const fmtTime = (min: number, lang: Lang) => {
  const h = Math.floor(min / 60) % 24;
  const m = Math.round(min % 60);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = h < 12 ? (lang === "ar" ? "ص" : "AM") : lang === "ar" ? "م" : "PM";
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
};

export const WHATSAPP_NUMBER = "201212783966";
export const whatsappUrl = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
