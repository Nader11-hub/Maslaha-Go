// Cairo Metro network (v1). Coordinates are approximate; fares follow the
// station-count fare bands. Edit here to update the network.
export type Station = { id: string; ar: string; en: string; lat: number; lng: number };

const S = (id: string, ar: string, en: string, lat: number, lng: number): Station => ({ id, ar, en, lat, lng });

export const STATIONS: Station[] = [
  // Line 1
  S("new-marg", "المرج الجديدة", "New El-Marg", 30.1636, 31.3383),
  S("marg", "المرج", "El-Marg", 30.1521, 31.3357),
  S("ezbet-nakhl", "عزبة النخل", "Ezbet El-Nakhl", 30.1393, 31.3244),
  S("ain-shams", "عين شمس", "Ain Shams", 30.1311, 31.319),
  S("matareyya", "المطرية", "El-Matareyya", 30.1213, 31.3138),
  S("helmeyet-zaitoun", "حلمية الزيتون", "Helmeyet El-Zaitoun", 30.1146, 31.3139),
  S("hadayek-zaitoun", "حدائق الزيتون", "Hadayeq El-Zaitoun", 30.1059, 31.3105),
  S("saray-qobba", "سراي القبة", "Saray El-Qobba", 30.0979, 31.3045),
  S("hammamat-qobba", "حمامات القبة", "Hammamat El-Qobba", 30.0912, 31.2989),
  S("kobri-qobba", "كوبري القبة", "Kobri El-Qobba", 30.0871, 31.2941),
  S("manshiet-sadr", "منشية الصدر", "Manshiet El-Sadr", 30.0822, 31.2878),
  S("demerdash", "الدمرداش", "El-Demerdash", 30.0773, 31.2779),
  S("ghamra", "غمرة", "Ghamra", 30.0688, 31.2646),
  S("shohadaa", "الشهداء", "Al-Shohadaa", 30.0614, 31.2461),
  S("orabi", "عرابي", "Orabi", 30.0573, 31.2427),
  S("nasser", "جمال عبد الناصر", "Nasser", 30.0536, 31.2387),
  S("sadat", "السادات", "Sadat", 30.0444, 31.2357),
  S("saad-zaghloul", "سعد زغلول", "Saad Zaghloul", 30.0369, 31.2384),
  S("sayeda-zeinab", "السيدة زينب", "Al-Sayeda Zeinab", 30.0292, 31.2353),
  S("malek-saleh", "الملك الصالح", "El-Malek El-Saleh", 30.0177, 31.2311),
  S("mar-girgis", "مار جرجس", "Mar Girgis", 30.0061, 31.2296),
  S("zahraa", "الزهراء", "El-Zahraa", 29.9952, 31.2313),
  S("dar-salam", "دار السلام", "Dar El-Salam", 29.9821, 31.2422),
  S("hadayek-maadi", "حدائق المعادي", "Hadayeq El-Maadi", 29.9701, 31.2504),
  S("maadi", "المعادي", "Maadi", 29.9603, 31.2577),
  S("sakanat-maadi", "ثكنات المعادي", "Sakanat El-Maadi", 29.9529, 31.2629),
  S("tora-balad", "طرة البلد", "Tora El-Balad", 29.9465, 31.2729),
  S("kozzika", "كوتسيكا", "Kozzika", 29.9361, 31.2818),
  S("tora-asmant", "طرة الأسمنت", "Tora El-Asmant", 29.9259, 31.2875),
  S("maasara", "المعصرة", "El-Maasara", 29.9061, 31.2995),
  S("hadayek-helwan", "حدائق حلوان", "Hadayeq Helwan", 29.8971, 31.304),
  S("wadi-hof", "وادي حوف", "Wadi Hof", 29.8793, 31.3133),
  S("helwan-uni", "جامعة حلوان", "Helwan University", 29.8691, 31.32),
  S("ain-helwan", "عين حلوان", "Ain Helwan", 29.8626, 31.3249),
  S("helwan", "حلوان", "Helwan", 29.8489, 31.3342),
  // Line 2
  S("shubra-kheima", "شبرا الخيمة", "Shubra El-Kheima", 30.1223, 31.2446),
  S("koleyet-zeraa", "كلية الزراعة", "Koleyet El-Zeraa", 30.1137, 31.2487),
  S("mezallat", "المظلات", "Mezallat", 30.105, 31.2467),
  S("khalafawy", "الخلفاوي", "Khalafawy", 30.0981, 31.2453),
  S("st-teresa", "سانت تريزا", "St. Teresa", 30.0882, 31.2455),
  S("rod-farag", "روض الفرج", "Rod El-Farag", 30.0806, 31.2455),
  S("masarra", "مسرة", "Masarra", 30.0711, 31.245),
  S("attaba", "العتبة", "Attaba", 30.0526, 31.2468),
  S("naguib", "محمد نجيب", "Mohamed Naguib", 30.0453, 31.2441),
  S("opera", "الأوبرا", "Opera", 30.042, 31.2253),
  S("dokki", "الدقي", "Dokki", 30.0384, 31.212),
  S("bohoth", "البحوث", "El Bohoth", 30.0358, 31.2003),
  S("cairo-uni", "جامعة القاهرة", "Cairo University", 30.0261, 31.2011),
  S("faisal", "فيصل", "Faisal", 30.0172, 31.2039),
  S("giza", "الجيزة", "Giza", 30.0106, 31.2069),
  S("omm-masryeen", "أم المصريين", "Omm El-Masryeen", 30.0052, 31.2081),
  S("sakiat-mekky", "ساقية مكي", "Sakiat Mekky", 29.9955, 31.2086),
  S("mounib", "المنيب", "El-Mounib", 29.9814, 31.212),
  // Line 3
  S("adly-mansour", "عدلي منصور", "Adly Mansour", 30.1466, 31.4211),
  S("haykestep", "الهايكستب", "Haykestep", 30.144, 31.4047),
  S("omar-khattab", "عمر بن الخطاب", "Omar Ibn El-Khattab", 30.1405, 31.3946),
  S("qobaa", "قباء", "Qobaa", 30.1347, 31.3839),
  S("hesham-barakat", "هشام بركات", "Hesham Barakat", 30.1311, 31.3729),
  S("nozha", "النزهة", "El-Nozha", 30.1283, 31.36),
  S("nadi-shams", "نادي الشمس", "Nadi El-Shams", 30.1225, 31.3439),
  S("alf-maskan", "ألف مسكن", "Alf Maskan", 30.118, 31.3399),
  S("heliopolis", "ميدان هليوبوليس", "Heliopolis Square", 30.108, 31.3381),
  S("haroun", "هارون", "Haroun", 30.1013, 31.3329),
  S("ahram", "الأهرام", "Al-Ahram", 30.0915, 31.3264),
  S("koleyet-banat", "كلية البنات", "Koleyet El-Banat", 30.0839, 31.3289),
  S("stadium", "الاستاد", "Stadium", 30.0731, 31.3172),
  S("fair-zone", "أرض المعارض", "Fair Zone", 30.0733, 31.301),
  S("abbassia", "العباسية", "Abbassia", 30.0698, 31.2809),
  S("abdou-pasha", "عبده باشا", "Abdou Pasha", 30.0647, 31.2748),
  S("geish", "الجيش", "El-Geish", 30.0616, 31.2668),
  S("bab-shaaria", "باب الشعرية", "Bab El-Shaaria", 30.054, 31.256),
  S("maspero", "ماسبيرو", "Maspero", 30.0557, 31.2321),
  S("safaa-hegazy", "صفاء حجازي", "Safaa Hegazy", 30.0624, 31.2232),
  S("kit-kat", "الكيت كات", "Kit Kat", 30.0668, 31.213),
];

export type MetroLine = { id: 1 | 2 | 3; stations: string[] };

export const LINES: MetroLine[] = [
  { id: 1, stations: ["new-marg","marg","ezbet-nakhl","ain-shams","matareyya","helmeyet-zaitoun","hadayek-zaitoun","saray-qobba","hammamat-qobba","kobri-qobba","manshiet-sadr","demerdash","ghamra","shohadaa","orabi","nasser","sadat","saad-zaghloul","sayeda-zeinab","malek-saleh","mar-girgis","zahraa","dar-salam","hadayek-maadi","maadi","sakanat-maadi","tora-balad","kozzika","tora-asmant","maasara","hadayek-helwan","wadi-hof","helwan-uni","ain-helwan","helwan"] },
  { id: 2, stations: ["shubra-kheima","koleyet-zeraa","mezallat","khalafawy","st-teresa","rod-farag","masarra","shohadaa","attaba","naguib","sadat","opera","dokki","bohoth","cairo-uni","faisal","giza","omm-masryeen","sakiat-mekky","mounib"] },
  { id: 3, stations: ["adly-mansour","haykestep","omar-khattab","qobaa","hesham-barakat","nozha","nadi-shams","alf-maskan","heliopolis","haroun","ahram","koleyet-banat","stadium","fair-zone","abbassia","abdou-pasha","geish","bab-shaaria","attaba","nasser","maspero","safaa-hegazy","kit-kat"] },
];

/** Ticket price (EGP) by number of stations ridden. */
export const FARE_BANDS: { maxStops: number; price: number }[] = [
  { maxStops: 9, price: 8 },
  { maxStops: 16, price: 10 },
  { maxStops: 23, price: 15 },
  { maxStops: Infinity, price: 20 },
];

export function metroFare(stops: number): number {
  return FARE_BANDS.find((b) => stops <= b.maxStops)?.price ?? 20;
}

export const stationById = new Map(STATIONS.map((s) => [s.id, s]));
