// Turns the original photos in assets/photos/ into optimised WebP files in
// public/images/, cropped to each photo's ratio at 640, 1024 and 1600px wide.
// The list of photos, crops and alt text lives in src/content/photos.json.
// Usage: npm run images
import { mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const WIDTHS = [640, 1024, 1600];
const photos = JSON.parse(readFileSync("src/content/photos.json", "utf8"));
mkdirSync("public/images", { recursive: true });

for (const p of photos) {
  const src = join("assets/photos", p.file);
  const [rw, rh] = p.ratio;
  const position = p.position === "attention" ? sharp.strategy.attention : "centre";
  for (const w of WIDTHS) {
    const h = Math.round((w * rh) / rw);
    const out = `public/images/${p.id}-${w}.webp`;
    await sharp(src).rotate().resize(w, h, { fit: "cover", position }).webp({ quality: 72, effort: 5 }).toFile(out);
    if (w === 1024) console.log(`${out}  ${Math.round(statSync(out).size / 1024)}KB`);
  }
}
