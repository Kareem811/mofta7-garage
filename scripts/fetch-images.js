/**
 * Fills the `image` field of every motorcycle & accessory in db.json with a
 * REAL photo URL from Wikimedia Commons (hotlink-friendly, stable URLs).
 * Items with no good match are left as "" → the app shows a clean placeholder.
 *
 * Run (json-server does NOT need to be running):  node scripts/fetch-images.js
 */
const fs = require("fs");
const path = require("path");

const DB = path.join(__dirname, "..", "db.json");
const UA = "Mofta7Garage/1.0 (educational project; contact: demo@mofta7.com)";
const API = "https://commons.wikimedia.org/w/api.php";

const BAD = /logo|icon|map|diagram|seal|coat of arms|flag|sticker|svg|chart|graph/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function searchImage(query) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrnamespace: "6", // File namespace
    gsrlimit: "8",
    gsrsearch: query,
    prop: "imageinfo",
    iiprop: "url|mime",
    iiurlwidth: "900",
  });
  const res = await fetch(`${API}?${params}`, { headers: { "User-Agent": UA } });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = data?.query?.pages;
  if (!pages) return null;

  const candidates = Object.values(pages)
    .filter((p) => {
      const info = p.imageinfo && p.imageinfo[0];
      if (!info) return false;
      if (!/image\/(jpeg|png)/.test(info.mime || "")) return false;
      if (BAD.test(p.title || "")) return false;
      return true;
    })
    .sort((a, b) => (a.index || 0) - (b.index || 0));

  const best = candidates[0];
  return best ? best.imageinfo[0].thumburl || best.imageinfo[0].url : null;
}

function accessoryQuery(a) {
  const byCat = {
    Helmets: "motorcycle helmet",
    Gloves: "motorcycle gloves",
    Mirrors: "motorcycle mirror",
    Exhausts: "motorcycle exhaust pipe",
    Tires: "motorcycle tire",
  };
  if (byCat[a.category]) return byCat[a.category];
  // Parts: derive from the english name
  const n = a.name.toLowerCase();
  if (n.includes("chain")) return "motorcycle chain sprocket";
  if (n.includes("brake")) return "motorcycle brake";
  if (n.includes("spark")) return "spark plug";
  if (n.includes("oil filter")) return "oil filter";
  if (n.includes("air filter")) return "air filter automotive";
  if (n.includes("battery")) return "motorcycle battery";
  if (n.includes("oil")) return "motor oil bottle";
  if (n.includes("lever")) return "motorcycle lever";
  if (n.includes("grip")) return "motorcycle handlebar grip";
  return "motorcycle " + a.name;
}

async function run() {
  const db = JSON.parse(fs.readFileSync(DB, "utf8"));
  let bikeHits = 0,
    accHits = 0;

  for (const m of db.motorcycles) {
    const queries = [
      `${m.brand} ${m.model} motorcycle`,
      `${m.brand} ${m.model}`,
      `${m.brand} motorcycle`,
    ];
    let url = null;
    for (const q of queries) {
      try {
        url = await searchImage(q);
      } catch {
        url = null;
      }
      await sleep(120);
      if (url) break;
    }
    if (url) {
      m.image = url;
      bikeHits++;
      console.log(`✓ ${m.brand} ${m.model}`);
    } else {
      console.log(`· ${m.brand} ${m.model} (placeholder)`);
    }
  }

  for (const a of db.accessories) {
    let url = null;
    try {
      url = await searchImage(accessoryQuery(a));
    } catch {
      url = null;
    }
    await sleep(120);
    if (url) {
      a.image = url;
      accHits++;
      console.log(`✓ [acc] ${a.name}`);
    } else {
      console.log(`· [acc] ${a.name} (placeholder)`);
    }
  }

  fs.writeFileSync(DB, JSON.stringify(db, null, 2));
  console.log(`\nDone. Bike images: ${bikeHits}/${db.motorcycles.length}, accessory images: ${accHits}/${db.accessories.length}`);
}

run().catch((e) => {
  console.error("Failed:", e);
  process.exit(1);
});
