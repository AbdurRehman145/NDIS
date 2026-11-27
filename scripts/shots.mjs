// Screenshots of the exported site at phone, tablet and desktop widths.
// Usage: npm run shots -- [page paths...] [--widths 375,768,1440] [--viewport]
//   npm run shots                 every page, full length
//   npm run shots -- / /pricing/  just those pages
//   --viewport                    first screen only, not the full page
//   --el "<css selector>"         just the first matching element
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { serve } from "./serve.mjs";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const value = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};

const allPages = [
  "/",
  "/thank-you/",
  "/privacy/",
  "/terms/",
  "/accessibility/",
  "/missing-page/",
];

const el = value("--el");
const skip = new Set(["--widths", value("--widths"), "--el", el]);
const pages = args.filter((a) => a.startsWith("/") && !skip.has(a));
const widths = value("--widths", "375,768,1440").split(",").map(Number);
const fullPage = !flag("--viewport");

const { server, base } = await serve();
const browser = await chromium.launch({ channel: "chrome" });
mkdirSync("shots", { recursive: true });

try {
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: width < 768 ? 812 : 900 } });
    for (const path of pages.length ? pages : allPages) {
      await page.goto(base + path, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      // Scroll through once so lazy-loaded photos load before the capture
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 80));
        }
        window.scrollTo(0, 0);
      });
      // Then make sure every photo has finished loading
      await page.evaluate(async () => {
        document.querySelectorAll("img[loading=lazy]").forEach((img) => (img.loading = "eager"));
        await Promise.all(
          [...document.images].filter((img) => !img.complete).map((img) => new Promise((r) => { img.onload = img.onerror = r; })),
        );
      });
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(600); // let the one hero entrance finish
      const name = path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replace(/\//g, "_");
      const file = `shots/${name}${el ? "-el" : ""}-${width}.png`;
      if (el) await page.locator(el).first().screenshot({ path: file });
      else await page.screenshot({ path: file, fullPage });
      console.log(file);
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
