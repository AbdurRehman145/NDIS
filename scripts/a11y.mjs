// Automated accessibility check (axe) on every page at phone and desktop
// widths, against WCAG 2.2 A and AA. Exits with an error if anything fails.
// Usage: npm run a11y  (after npm run build)
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";
import { serve } from "./serve.mjs";

const pages = [
  "/",
  "/services/",
  "/services/support-coordinators/",
  "/services/plan-managers/",
  "/services/allied-health/",
  "/services/sil-providers/",
  "/pricing/",
  "/security/",
  "/about/",
  "/faq/",
  "/contact/",
  "/thank-you/",
  "/privacy/",
  "/terms/",
  "/accessibility/",
  "/missing-page/",
];

const { server, base } = await serve();
const browser = await chromium.launch({ channel: "chrome" });
let failures = 0;

try {
  for (const width of [375, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    for (const path of pages) {
      await page.goto(base + path, { waitUntil: "networkidle" });
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      if (result.violations.length === 0) {
        console.log(`ok    ${width}  ${path}`);
        continue;
      }
      failures += result.violations.length;
      console.log(`FAIL  ${width}  ${path}`);
      for (const v of result.violations) {
        console.log(`      ${v.id} (${v.impact}): ${v.help}`);
        for (const node of v.nodes.slice(0, 3)) console.log(`        ${node.target.join(" ")}`);
      }
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

if (failures) {
  console.log(`\n${failures} accessibility issue(s) found`);
  process.exit(1);
}
console.log("\nNo accessibility issues found");
