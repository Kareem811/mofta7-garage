/**
 * Generates db.json (motorcycles + accessories) for Mofta7 Garage.
 * Prices are realistic-approximate for the Egyptian market (2025) in EGP.
 * Preserves existing users / orders. Image fields are left empty here and
 * filled by scripts/fetch-images.js (real photos from Wikimedia Commons).
 *
 * Run:  node scripts/generate-data.js
 */
const fs = require("fs");
const path = require("path");

const DB = path.join(__dirname, "..", "db.json");

// ---- lookups -----------------------------------------------------------
const brandAr = {
  Bajaj: "بجاج", Benelli: "بينيلي", Keeway: "كيوي", SYM: "إس واي إم",
  Haojin: "هوجن", Hojan: "هوجان", Dayun: "دايون", Halawa: "حلاوة",
  Honda: "هوندا", Yamaha: "ياماها", Vespa: "فيسبا", UM: "يو إم",
  Lifan: "ليفان", Loncin: "لونسين", Hero: "هيرو",
};
const originAr = { India: "الهند", Italy: "إيطاليا", China: "الصين", Japan: "اليابان", Taiwan: "تايوان" };
const categoryAr = {
  Street: "ستريت", "Naked Sport": "سبور نيكد", Sport: "سبور", Cruiser: "كروزر",
  Scooter: "سكوتر", Touring: "تورينج", Scrambler: "سكرامبلر", Commuter: "كوميوتر",
};
const coolingAr = { Air: "تبريد هوائي", Liquid: "تبريد مائي", Oil: "تبريد بالزيت" };

const C = {
  black: { name: "Black", nameAr: "أسود", hex: "#111827" },
  matte: { name: "Matte Black", nameAr: "أسود مطفي", hex: "#1f2937" },
  red: { name: "Red", nameAr: "أحمر", hex: "#dc2626" },
  blue: { name: "Blue", nameAr: "أزرق", hex: "#1d4ed8" },
  white: { name: "White", nameAr: "أبيض", hex: "#e5e7eb" },
  green: { name: "Green", nameAr: "أخضر", hex: "#15803d" },
  grey: { name: "Grey", nameAr: "رمادي", hex: "#6b7280" },
  orange: { name: "Orange", nameAr: "برتقالي", hex: "#ea580c" },
  silver: { name: "Silver", nameAr: "فضي", hex: "#9ca3af" },
  wine: { name: "Wine Red", nameAr: "نبيتي", hex: "#7f1d1d" },
  cyan: { name: "Cyan", nameAr: "سماوي", hex: "#0891b2" },
  beige: { name: "Beige", nameAr: "بيج", hex: "#d6c7a1" },
};

// ---- bike list ---------------------------------------------------------
// [brand, model, origin, category, year, cc, price, tier, cooling, opts]
// tier: 0 budget, 1 standard, 2 premium, 3 flagship
const B = (brand, model, origin, category, year, cc, price, tier, cooling, opts = {}) => ({
  brand, model, origin, category, year, cc, price, tier, cooling, ...opts,
});

const bikes = [
  // --- Bajaj (India) ---
  B("Bajaj", "Platina 100", "India", "Commuter", 2025, 102, 72000, 0, "Air", { colors: ["black", "blue"], rating: 4.4, badges: ["value"] }),
  B("Bajaj", "CT 125X", "India", "Commuter", 2025, 125, 79000, 0, "Air", { colors: ["red", "black"], rating: 4.3, badges: ["value"] }),
  B("Bajaj", "Boxer 150", "India", "Street", 2025, 150, 84000, 1, "Air", { colors: ["red", "black", "blue"], rating: 4.5, badges: ["bestseller"], featured: true }),
  B("Bajaj", "Boxer BM150X", "India", "Street", 2025, 150, 92000, 1, "Air", { colors: ["red", "black", "blue"], rating: 4.6, badges: ["bestseller"], featured: true, oldPrice: 98000 }),
  B("Bajaj", "Pulsar 180", "India", "Naked Sport", 2024, 178, 138000, 1, "Air", { colors: ["red", "black"], rating: 4.6 }),
  B("Bajaj", "Pulsar N160", "India", "Naked Sport", 2025, 164, 156000, 2, "Oil", { colors: ["red", "matte", "grey"], rating: 4.7, badges: ["new"], featured: true }),
  B("Bajaj", "Pulsar NS200", "India", "Naked Sport", 2025, 199, 192000, 2, "Liquid", { valves: 4, colors: ["blue", "red", "black"], rating: 4.8 }),
  B("Bajaj", "Pulsar N250", "India", "Naked Sport", 2025, 249, 215000, 2, "Oil", { colors: ["red", "black"], rating: 4.7 }),
  B("Bajaj", "Avenger Cruise 220", "India", "Cruiser", 2024, 220, 198000, 2, "Air", { colors: ["matte", "wine"], rating: 4.5 }),
  B("Bajaj", "Dominar 250", "India", "Touring", 2025, 248, 245000, 3, "Liquid", { valves: 4, colors: ["green", "black"], rating: 4.7, inStock: false }),
  B("Bajaj", "Dominar 400", "India", "Touring", 2024, 373, 365000, 3, "Liquid", { valves: 4, colors: ["green", "matte"], rating: 4.8 }),

  // --- Benelli (Italy) ---
  B("Benelli", "VLM 200", "Italy", "Cruiser", 2025, 200, 112000, 1, "Air", { colors: ["black", "wine", "red"], rating: 4.3, badges: ["new"], featured: true }),
  B("Benelli", "VLR 200", "Italy", "Cruiser", 2025, 200, 119000, 1, "Air", { colors: ["matte", "black"], rating: 4.3 }),
  B("Benelli", "TNT 150", "Italy", "Naked Sport", 2025, 150, 168000, 2, "Liquid", { valves: 4, colors: ["red", "white", "black"], rating: 4.5, badges: ["premium"], featured: true }),
  B("Benelli", "TNT 25N", "Italy", "Naked Sport", 2024, 249, 258000, 2, "Liquid", { valves: 4, colors: ["red", "white"], rating: 4.5, badges: ["premium"] }),
  B("Benelli", "Leoncino 250", "Italy", "Scrambler", 2024, 249, 282000, 3, "Liquid", { valves: 4, colors: ["green", "grey"], rating: 4.6, badges: ["premium"] }),
  B("Benelli", "TNT 302S", "Italy", "Naked Sport", 2024, 300, 435000, 3, "Liquid", { cyl: 2, valves: 4, colors: ["red", "white", "black"], rating: 4.7, badges: ["premium"], inStock: false }),
  B("Benelli", "Imperiale 400", "Italy", "Cruiser", 2024, 374, 360000, 3, "Air", { colors: ["black", "silver", "green"], rating: 4.5, badges: ["premium"] }),

  // --- Keeway (China) ---
  B("Keeway", "RKS 150", "China", "Street", 2025, 149, 96000, 1, "Air", { colors: ["red", "blue", "black"], rating: 4.3, badges: ["value"] }),
  B("Keeway", "RKV 150", "China", "Naked Sport", 2025, 149, 108000, 1, "Air", { colors: ["orange", "black"], rating: 4.3 }),
  B("Keeway", "Superlight 200", "China", "Cruiser", 2024, 197, 138000, 1, "Air", { cyl: 2, colors: ["matte", "wine"], rating: 4.2 }),
  B("Keeway", "K-Light 202", "China", "Cruiser", 2024, 202, 132000, 1, "Air", { cyl: 2, colors: ["black", "wine"], rating: 4.2 }),

  // --- SYM (Taiwan) ---
  B("SYM", "NH-X 125", "Taiwan", "Street", 2025, 125, 82000, 1, "Air", { colors: ["black", "red"], rating: 4.3 }),
  B("SYM", "Jet 14 125", "Taiwan", "Scooter", 2025, 125, 90000, 1, "Air", { colors: ["white", "matte", "red"], rating: 4.5, badges: ["new"], featured: true }),
  B("SYM", "Fiddle 150", "Taiwan", "Scooter", 2024, 150, 99000, 1, "Air", { colors: ["beige", "white", "blue"], rating: 4.4 }),
  B("SYM", "Galaxy 200", "Taiwan", "Street", 2024, 196, 118000, 1, "Air", { colors: ["black", "silver"], rating: 4.4 }),

  // --- Haojin / Hojan (China) ---
  B("Haojin", "HJ150-12", "China", "Street", 2025, 150, 63000, 0, "Air", { colors: ["red", "black", "green"], rating: 4.1, badges: ["value", "bestseller"], featured: true, oldPrice: 69000 }),
  B("Haojin", "Dakar 150", "China", "Street", 2025, 150, 72000, 0, "Air", { colors: ["orange", "black"], rating: 4.0, badges: ["value"] }),
  B("Hojan", "Speed 150", "China", "Street", 2025, 150, 61000, 0, "Air", { colors: ["red", "blue", "black"], rating: 3.9, badges: ["value"] }),

  // --- Dayun (China) ---
  B("Dayun", "DY150-39", "China", "Street", 2025, 150, 59000, 0, "Air", { colors: ["blue", "black"], rating: 4.0, badges: ["value"] }),
  B("Dayun", "Cruiser 200", "China", "Cruiser", 2024, 200, 96000, 0, "Air", { colors: ["matte", "black"], rating: 4.0, badges: ["value"] }),

  // --- Halawa (locally assembled) ---
  B("Halawa", "Sphinx 150", "China", "Street", 2025, 150, 60000, 0, "Air", { colors: ["red", "black", "blue"], rating: 3.9, badges: ["value"] }),
  B("Halawa", "Max 200", "China", "Street", 2024, 200, 86000, 0, "Air", { colors: ["black", "red"], rating: 3.9, badges: ["value"] }),

  // --- Honda (Japan) ---
  B("Honda", "CG 125", "Japan", "Street", 2024, 125, 108000, 2, "Air", { colors: ["black", "red"], rating: 4.7, badges: ["premium"] }),
  B("Honda", "CB150 Verza", "Japan", "Street", 2024, 150, 142000, 2, "Air", { colors: ["black", "red"], rating: 4.8, badges: ["premium"], featured: true }),
  B("Honda", "CBR150R", "Japan", "Sport", 2025, 149, 248000, 3, "Liquid", { valves: 4, colors: ["red", "matte"], rating: 4.9, badges: ["premium"], inStock: false }),

  // --- Yamaha (Japan) ---
  B("Yamaha", "YBR125", "Japan", "Street", 2024, 124, 132000, 2, "Air", { colors: ["blue", "black"], rating: 4.7, badges: ["premium"] }),
  B("Yamaha", "FZ-S FI", "Japan", "Naked Sport", 2025, 149, 182000, 2, "Air", { colors: ["cyan", "matte", "red"], rating: 4.8, badges: ["new", "premium"], featured: true }),
  B("Yamaha", "R15 V4", "Japan", "Sport", 2025, 155, 258000, 3, "Liquid", { valves: 4, colors: ["blue", "matte", "red"], rating: 4.9, badges: ["premium"] }),

  // --- Vespa (Italy) ---
  B("Vespa", "Primavera 150", "Italy", "Scooter", 2024, 155, 218000, 3, "Air", { valves: 3, colors: ["beige", "green", "blue"], rating: 4.6, badges: ["premium"] }),
  B("Vespa", "Sprint 150", "Italy", "Scooter", 2024, 155, 228000, 3, "Air", { valves: 3, colors: ["red", "white", "matte"], rating: 4.6, badges: ["premium"] }),

  // --- Others (China / India) ---
  B("UM", "Renegade Commando 125", "China", "Cruiser", 2024, 125, 106000, 1, "Air", { colors: ["green", "black"], rating: 4.1, badges: ["value"] }),
  B("Lifan", "KP150", "China", "Naked Sport", 2024, 149, 85000, 1, "Air", { colors: ["orange", "black"], rating: 4.0, badges: ["value"] }),
  B("Loncin", "CR1 150", "China", "Street", 2024, 150, 78000, 0, "Air", { colors: ["red", "black"], rating: 3.9, badges: ["value"] }),
  B("Hero", "Hunk 150", "India", "Naked Sport", 2024, 149, 112000, 1, "Air", { colors: ["red", "black", "blue"], rating: 4.4 }),
];

// ---- derivation --------------------------------------------------------
const r1 = (n) => Math.round(n * 10) / 10;
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

function buildSpecs(b) {
  const cooling = b.cooling;
  const cyl = b.cyl || 1;
  const valves = b.valves || (cooling === "Liquid" ? 4 : 2);
  const isScooter = b.category === "Scooter";
  const baseHp = cooling === "Liquid" ? 0.115 : cooling === "Oil" ? 0.095 : isScooter ? 0.072 : 0.078;
  const power = Math.round(b.cc * baseHp * (cyl === 2 ? 1.08 : 1));
  const torque = r1(b.cc * (cooling === "Liquid" ? 0.09 : 0.083));
  const rpmP = cooling === "Liquid" ? 9000 : isScooter ? 7500 : 8000;
  const rpmT = cooling === "Liquid" ? 7000 : 5500;
  const abs = b.tier >= 2 && !isScooter && b.cc >= 150;
  const transmission = isScooter
    ? "Automatic (CVT)"
    : b.cc >= 180 && cooling === "Liquid"
    ? "6-Speed Manual"
    : "5-Speed Manual";
  const fuelTank = isScooter ? 5.5 : b.category === "Cruiser" ? (b.cc >= 200 ? 16 : 14) : b.cc >= 180 ? 13 : 12;
  const oil = clamp(r1(b.cc / 130), 0.9, 1.9);
  const fc = Math.round(clamp(58 - b.cc * 0.06, 28, 70));
  const engineType = `${cyl === 2 ? "Twin Cylinder" : "Single Cylinder"}, ${valves}-Valve, ${cooling} Cooled`;

  return {
    engineCapacity: b.cc,
    engineType,
    cylinders: cyl,
    valves,
    cooling,
    coolingAr: coolingAr[cooling],
    power: `${power} hp @ ${rpmP} rpm`,
    torque: `${torque} Nm @ ${rpmT} rpm`,
    transmission,
    fuelTank,
    oilCapacity: oil,
    startType: b.tier >= 2 && !isScooter ? "Electric" : "Electric + Kick",
    brakesFront: abs ? "Disc (ABS)" : b.tier === 0 ? "Drum" : "Disc",
    brakesRear: b.tier >= 3 ? "Disc" : "Drum",
    topSpeed: Math.round(clamp(85 + b.cc * 0.27, 90, 165)),
    weight: Math.round(105 + b.cc * 0.22 + (b.category === "Cruiser" ? 12 : 0)),
    fuelConsumption: `${fc} km/L`,
    _abs: abs,
    _fc: fc,
  };
}

function highlights(b, s) {
  const out = [];
  if (s.cooling === "Liquid") out.push("تبريد مائي");
  if (s._abs) out.push("فرامل ABS");
  if (s._fc >= 45) out.push("موفر في البنزين");
  if (["Haojin", "Dayun", "Halawa", "Hojan", "Loncin", "Lifan"].includes(b.brand)) out.push("قطع غيار متوفرة ورخيصة");
  if (b.category === "Scooter") out.push("أوتوماتيك بالكامل");
  if (b.category === "Cruiser") out.push("تصميم كروزر فخم");
  if (b.category.includes("Sport")) out.push("تصميم رياضي");
  if (b.tier >= 3) out.push("جودة عالية");
  return [...new Set(out)].slice(0, 3);
}

function describe(b, s) {
  const catAr = {
    Street: "موتوسيكل ستريت عملي", "Naked Sport": "موتوسيكل سبور نيكد بتصميم رياضي",
    Sport: "موتوسيكل سبور رياضي", Cruiser: "موتوسيكل كروزر بإطلالة فخمة",
    Scooter: "سكوتر أوتوماتيك مريح وعملي", Touring: "موتوسيكل تورينج للرحلات الطويلة",
    Scrambler: "موتوسيكل سكرامبلر عصري", Commuter: "موتوسيكل اقتصادي للاستخدام اليومي",
  }[b.category];
  const catEn = {
    Street: "a practical street bike", "Naked Sport": "a sporty naked bike",
    Sport: "a sporty machine", Cruiser: "a stylish cruiser",
    Scooter: "a comfortable automatic scooter", Touring: "a touring bike built for long trips",
    Scrambler: "a modern scrambler", Commuter: "an economic daily commuter",
  }[b.category];
  const econAr = s._fc >= 45 ? "اقتصادي جداً في استهلاك البنزين وصيانته بسيطة." : "أداء قوي وثبات عالي على الطريق.";
  const econEn = s._fc >= 45 ? "Very fuel-efficient with simple, cheap maintenance." : "Strong performance and great stability on the road.";
  return {
    ar: `${brandAr[b.brand]} ${b.model} ${catAr} بمحرك ${b.cc} سي سي و${coolingAr[s.cooling]}${s._abs ? " وفرامل ABS" : ""}. ${econAr}`,
    en: `The ${b.brand} ${b.model} is ${catEn} with a ${b.cc}cc ${s.cooling.toLowerCase()}-cooled engine${s._abs ? " and ABS" : ""}. ${econEn}`,
  };
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const motorcycles = bikes.map((b, i) => {
  const s = buildSpecs(b);
  const { _abs, _fc, ...specs } = s;
  return {
    id: String(i + 1),
    brand: b.brand,
    brandAr: brandAr[b.brand],
    model: b.model,
    slug: slugify(`${b.brand} ${b.model}`),
    origin: b.origin,
    originAr: originAr[b.origin],
    category: b.category,
    categoryAr: categoryAr[b.category],
    year: b.year,
    price: b.price,
    ...(b.oldPrice ? { oldPrice: b.oldPrice } : {}),
    currency: "EGP",
    rating: b.rating ?? r1(3.8 + b.tier * 0.25),
    inStock: b.inStock !== false,
    featured: !!b.featured,
    badges: b.badges || [],
    image: "",
    colors: (b.colors || ["black", "red", "blue"]).map((k) => C[k]),
    specs,
    description: describe(b, s),
    highlights: highlights(b, s),
  };
});

// ---- accessories -------------------------------------------------------
const accCatAr = { Helmets: "خوذ", Gloves: "جوانتي", Mirrors: "مرايات", Exhausts: "شكمانات", Parts: "قطع غيار", Tires: "كاوتش" };
// [name, nameAr, category, brand, price, opts]
const A = (name, nameAr, category, brand, price, opts = {}) => ({ name, nameAr, category, brand, price, ...opts });
const accDefs = [
  // Helmets
  A("Half Helmet", "خوذة نص", "Helmets", "Generic", 650, { rating: 4.0, featured: true }),
  A("Full Face Helmet", "خوذة كاملة (فل فيس)", "Helmets", "MT", 1900, { rating: 4.5, featured: true }),
  A("Modular Helmet", "خوذة مودولار (فليب)", "Helmets", "LS2", 3200, { rating: 4.6 }),
  A("AGV Premium Helmet", "خوذة AGV بريميوم", "Helmets", "AGV", 6500, { rating: 4.8, featured: true }),
  A("Off-Road Helmet", "خوذة أوف-رود", "Helmets", "Fox", 2400, { rating: 4.4 }),
  // Gloves
  A("Summer Gloves", "جوانتي صيفي", "Gloves", "Pro-Biker", 280, { rating: 4.1 }),
  A("Leather Gloves", "جوانتي جلد", "Gloves", "Alpinestars", 680, { rating: 4.5, featured: true }),
  A("Winter Gloves", "جوانتي شتوي مبطّن", "Gloves", "Scoyco", 480, { rating: 4.2 }),
  A("Touch Gloves", "جوانتي تاتش (للموبايل)", "Gloves", "Pro-Biker", 350, { rating: 4.0 }),
  // Mirrors
  A("Round Mirrors (pair)", "مرايات دائري (طقم)", "Mirrors", "Generic", 180, { rating: 4.0 }),
  A("Bar-End Mirrors", "مرايات بار-إند", "Mirrors", "CNC", 350, { rating: 4.3, featured: true }),
  A("Chrome Mirrors", "مرايات كروم", "Mirrors", "Generic", 260, { rating: 4.1 }),
  // Exhausts
  A("Stainless Exhaust", "شكمان ستانلس", "Exhausts", "Generic", 950, { rating: 4.1 }),
  A("Akrapovic Replica", "شكمان أكرابوفيتش (ريبليكا)", "Exhausts", "Replica", 1800, { rating: 4.4, featured: true }),
  A("Yoshimura Exhaust", "شكمان ياشيمورا", "Exhausts", "Yoshimura", 2700, { rating: 4.6 }),
  // Parts
  A("Chain & Sprocket Kit", "جنزير وترس (طقم)", "Parts", "DID", 780, { rating: 4.3, featured: true }),
  A("Front Brake Pads", "تيل فرامل أمامي", "Parts", "Generic", 220, { rating: 4.0 }),
  A("NGK Spark Plug", "بوجيه NGK", "Parts", "NGK", 130, { rating: 4.6 }),
  A("Oil Filter", "فلتر زيت", "Parts", "Generic", 90, { rating: 4.1 }),
  A("Air Filter", "فلتر هواء", "Parts", "Generic", 160, { rating: 4.1 }),
  A("Battery 7Ah", "بطارية 7 أمبير", "Parts", "Bosch", 650, { rating: 4.4 }),
  A("Engine Oil 1L (10W-40)", "زيت محرك 1 لتر", "Parts", "Motul", 280, { rating: 4.7, featured: true }),
  A("Brake & Clutch Levers", "مساكي فرامل وكلتش", "Parts", "CNC", 320, { rating: 4.2 }),
  A("Handle Grips", "مقابض (جريب)", "Parts", "Generic", 190, { rating: 4.0 }),
  // Tires
  A("Front Tire 90/90-18", "كاوتش أمامي 90/90-18", "Tires", "Pirelli", 750, { rating: 4.5 }),
  A("Rear Tire 110/90-18", "كاوتش خلفي 110/90-18", "Tires", "Pirelli", 980, { rating: 4.5, featured: true }),
];

const accDescAr = {
  Helmets: "حماية وأمان أثناء القيادة بمعايير عالية",
  Gloves: "راحة وقبضة وحماية لإيدك أثناء الركوب",
  Mirrors: "رؤية خلفية أوضح وشكل أنيق",
  Exhausts: "صوت وأداء أفضل وشكل رياضي",
  Parts: "قطعة غيار أصلية بجودة عالية وضمان",
  Tires: "ثبات وأمان على الطريق في كل الظروف",
};
const accDescEn = {
  Helmets: "High-standard protection and safety while riding.",
  Gloves: "Comfort, grip and protection for your hands.",
  Mirrors: "Clearer rear visibility with a clean look.",
  Exhausts: "Better sound, performance and a sporty look.",
  Parts: "Genuine, high-quality spare part with warranty.",
  Tires: "Stability and safety on the road in all conditions.",
};

const accessories = accDefs.map((a, i) => ({
  id: String(i + 1),
  name: a.name,
  nameAr: a.nameAr,
  slug: slugify(`${a.brand} ${a.name}`),
  category: a.category,
  categoryAr: accCatAr[a.category],
  brand: a.brand,
  price: a.price,
  currency: "EGP",
  rating: a.rating ?? 4.0,
  inStock: a.inStock !== false,
  featured: !!a.featured,
  image: "",
  description: { ar: `${a.nameAr} — ${accDescAr[a.category]}.`, en: `${a.name} — ${accDescEn[a.category]}` },
}));

// ---- write -------------------------------------------------------------
let existing = {};
try {
  existing = JSON.parse(fs.readFileSync(DB, "utf8"));
} catch {}

const out = {
  motorcycles,
  accessories,
  users: existing.users || [],
  orders: existing.orders || [],
  accessoryOrders: existing.accessoryOrders || [],
};

fs.writeFileSync(DB, JSON.stringify(out, null, 2));
console.log(`Wrote ${motorcycles.length} motorcycles, ${accessories.length} accessories.`);
