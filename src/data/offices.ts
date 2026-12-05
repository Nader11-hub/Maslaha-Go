// SAMPLE offices for v1 — replace with verified data. Hours are minutes from midnight.
export type Bilingual = { ar: string; en: string };
export type Office = {
  id: string;
  name: Bilingual;
  area: Bilingual;
  lat: number;
  lng: number;
  /** 0 = Sunday … 6 = Saturday */
  days: number[];
  open: number;
  close: number;
  visitMinutes: number;
  services: Bilingual[];
  documents: Bilingual[];
};

const B = (ar: string, en: string): Bilingual => ({ ar, en });
const SUN_THU = [0, 1, 2, 3, 4];

export const OFFICES: Office[] = [
  {
    id: "passports-abbassia",
    name: B("مصلحة الجوازات والهجرة والجنسية", "Passports, Emigration & Nationality"),
    area: B("العباسية", "Abbassia"),
    lat: 30.0722, lng: 31.2836, days: SUN_THU, open: 8 * 60, close: 14 * 60, visitMinutes: 60,
    services: [B("استخراج وتجديد جواز السفر", "Issue or renew a passport"), B("تصاريح العمل والسفر", "Work and travel permits")],
    documents: [B("بطاقة الرقم القومي سارية + صورة", "Valid national ID + copy"), B("4 صور شخصية خلفية بيضاء", "4 photos, white background"), B("الجواز القديم إن وجد", "Old passport, if any")],
  },
  {
    id: "civil-registry-abbassia",
    name: B("السجل المدني – العباسية", "Civil Registry – Abbassia"),
    area: B("العباسية", "Abbassia"),
    lat: 30.0689, lng: 31.2785, days: SUN_THU, open: 8 * 60, close: 15 * 60, visitMinutes: 45,
    services: [B("بطاقة الرقم القومي", "National ID card"), B("شهادات الميلاد والقيد العائلي", "Birth and family records")],
    documents: [B("البطاقة القديمة أو شهادة الميلاد", "Old ID or birth certificate"), B("إثبات محل الإقامة (إيصال مرافق)", "Proof of address (utility bill)")],
  },
  {
    id: "foreign-affairs-auth",
    name: B("مكتب تصديقات الخارجية", "Foreign Affairs Authentication Office"),
    area: B("ماسبيرو – الكورنيش", "Maspero – Corniche"),
    lat: 30.0566, lng: 31.2318, days: SUN_THU, open: 9 * 60, close: 14 * 60, visitMinutes: 45,
    services: [B("تصديق الشهادات والمستندات", "Authenticate certificates and documents")],
    documents: [B("المستند الأصلي مختوم من الجهة المصدرة", "Original document stamped by issuer"), B("بطاقة الرقم القومي", "National ID")],
  },
  {
    id: "real-estate-downtown",
    name: B("الشهر العقاري – وسط البلد", "Real Estate Registry – Downtown"),
    area: B("وسط البلد", "Downtown"),
    lat: 30.0487, lng: 31.2432, days: SUN_THU, open: 9 * 60, close: 14 * 60, visitMinutes: 60,
    services: [B("توكيلات رسمية", "Official power of attorney"), B("توثيق العقود", "Contract notarization")],
    documents: [B("بطاقة الرقم القومي لكل الأطراف", "National ID for every party"), B("بيانات الموكَّل إليه", "Details of the authorized person")],
  },
  {
    id: "cairo-uni-admin",
    name: B("شؤون الطلاب – جامعة القاهرة", "Student Affairs – Cairo University"),
    area: B("الجيزة", "Giza"),
    lat: 30.0276, lng: 31.2089, days: SUN_THU, open: 9 * 60, close: 14 * 60, visitMinutes: 40,
    services: [B("شهادات التخرج والبيانات", "Graduation certificates and transcripts")],
    documents: [B("بطاقة الرقم القومي", "National ID"), B("إيصال سداد الرسوم", "Fee payment receipt")],
  },
  {
    id: "traffic-giza",
    name: B("وحدة مرور الجيزة", "Giza Traffic Unit"),
    area: B("الجيزة", "Giza"),
    lat: 30.0128, lng: 31.2052, days: [0, 1, 2, 3, 4, 6], open: 8 * 60, close: 15 * 60, visitMinutes: 60,
    services: [B("رخص القيادة", "Driving licences"), B("تجديد رخصة السيارة", "Vehicle licence renewal")],
    documents: [B("بطاقة الرقم القومي + صورة", "National ID + copy"), B("شهادة الفحص الطبي", "Medical check certificate"), B("الرخصة القديمة", "Old licence")],
  },
];

export const officeById = new Map(OFFICES.map((o) => [o.id, o]));
