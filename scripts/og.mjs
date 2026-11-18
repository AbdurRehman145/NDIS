// Social preview image (public/og.png, 1200×630) captured from the real
// homepage hero, so it always matches the site. Run after npm run build,
// then build again so the image is included in out/.
import { chromium } from "playwright";
import { serve } from "./serve.mjs";

const { server, base } = await serve();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(base + "/", { waitUntil: "networkidle" });
  // A tighter composition: headline, actions and the week board only
  await page.addStyleTag({
    content: `
      header, main > div, [class*="lede"], [class*="remittance"] { display: none !important; }
      [data-remittance] { margin-bottom: 0 !important; }
      main > section:first-child { padding-top: 64px !important; }
    `,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  await page.screenshot({ path: "public/og.png" });
  console.log("public/og.png");
} finally {
  await browser.close();
  server.close();
}
