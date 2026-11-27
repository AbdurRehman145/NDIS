# NDIS virtual assistant website

The marketing site for a virtual assistant company serving NDIS providers first, and disability providers on Medicaid and provincial programs in the US and Canada. It's built with Next.js as a static export: plain HTML files in `out/`, hostable free on Cloudflare Pages or Netlify.

- **Single page for now:** everything lives on the homepage, in this order: hero, `#about`, `#services`, `#software`, `#providers`, `#programs`, `#how`, `#security`, `#pricing`, `#faq`, testimonials (hidden until real ones exist) and `#contact`. Only Privacy, Terms, Accessibility, Thank you and 404 are separate pages. The old separate pages are kept in [archive/](archive/README.md).
- **Countries:** Australia (NDIS) is the default. The pricing switcher and the pricing links in the Programs rows share one country choice, which also starts from the visitor's time zone (`src/components/RegionContext.tsx`).
- **Design and decisions:** [PLAN.md](PLAN.md)
- **Content to confirm before launch:** [CONTENT-TODO.md](CONTENT-TODO.md)

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local preview at http://localhost:3000 |
| `npm run build` | Builds the site into `out/` |
| `npm run typecheck` | Checks TypeScript |
| `npm run shots` | Screenshots every page at 375, 768 and 1440px into `shots/`. Takes page paths, `--widths`, `--viewport` and `--el "<selector>"`. |
| `npm run a11y` | Runs axe accessibility checks (WCAG 2.2 AA) on every page |
| `npm run og` | Regenerates `public/og.png`, the social preview, from the homepage hero. Run `npm run build` again afterwards. |
| `npm run images` | Crops and compresses the photos in `assets/photos/` into WebP files in `public/images/`, at 640, 1024 and 1600px wide |

`shots`, `a11y` and `og` test the built site, so run `npm run build` first. They use your installed Chrome.

## Where things live

| To change | Edit |
|---|---|
| Company name, contact details, booking link, form endpoint | `src/config.ts` |
| Prices, currency and tax notes for each country, calculator examples | `pricing.regions` in `src/config.ts` |
| Programs rows: each country's program, list and privacy law | `src/content/regions.ts` |
| Services, software list and logos (files in `public/logos/`) | `src/content/services.ts` |
| Provider types (the tabs on the homepage) | `src/content/providers.ts` |
| Menu and footer links | `nav` in `src/config.ts` |
| Homepage services, steps, promises and pricing lists | `src/content/offer.ts` and `src/app/page.tsx` |
| FAQs | `src/content/faq.ts` |
| Testimonials | `src/content/testimonials.ts` |
| Client logos ("Trusted by" strip) | `src/content/clients.ts` |
| Safeguards list | `src/content/security.ts` |
| Photos: files, crops, alt text, credits | `assets/photos/`, `src/content/photos.json`, [IMAGE-CREDITS.md](IMAGE-CREDITS.md) |
| Colours, type, spacing, motion | `src/styles/tokens.css` |
| Page text | `src/app/<page>/page.tsx` |

## Deploying (Cloudflare Pages or Netlify)

- Build command: `npm run build`
- Output directory: `out`
- Node version: 20 or later

## Design rules

The colours are "Harbour and coral" (see [REDESIGN-PLAN.md](REDESIGN-PLAN.md)). The layout follows the client's reference, ndis-assist.com, without copying it:
- a floating capsule navigation; on the homepage it starts open (no capsule) over a white hero with a harbour panel on the right, and becomes the capsule on scroll. Other pages keep a dark harbour hero
- small pill labels above section headings (`.eyebrow`)
- plain light (`.surface-light`) and dark (`.surface-dark`) sections, with no background pattern
- pill-shaped buttons, a 3 + 2 + 3 services grid, timelines, and dark pricing cards
- coral buttons, harbour headlines in Plus Jakarta Sans, ocean links, and one tile colour per provider type

From the unslop skill in `.claude/skills/unslop/` (CC BY 4.0, by Damir Sokolovsky) we keep:
- no gradients, glows or emoji
- sentence case
- no exclamation marks
- no unverified claims
- every text colour passing WCAG AA
