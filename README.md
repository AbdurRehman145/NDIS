# NDIS virtual assistant website

The marketing site for an NDIS virtual assistant company. It's built with Next.js as a static export: plain HTML files in `out/`, hostable free on Cloudflare Pages or Netlify.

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
| Company name, contact details, booking link, form endpoint, prices | `src/config.ts` |
| Services, software list, hero week board | `src/content/services.ts` |
| The 4 provider pages | `src/content/providers.ts` |
| FAQs | `src/content/faq.ts` |
| Testimonials | `src/content/testimonials.ts` |
| Safeguards list | `src/content/security.ts` |
| Photos: files, crops, alt text, credits | `assets/photos/`, `src/content/photos.json`, [IMAGE-CREDITS.md](IMAGE-CREDITS.md) |
| Colours, type, spacing, motion | `src/styles/tokens.css` |
| Page text | `src/app/<page>/page.tsx` |

## Deploying (Cloudflare Pages or Netlify)

- Build command: `npm run build`
- Output directory: `out`
- Node version: 20 or later

## Design rules

The design is "Harbour and coral" (see [REDESIGN-PLAN.md](REDESIGN-PLAN.md)):
- Every page opens with a sky header band.
- Buttons are coral, headlines harbour blue in Plus Jakarta Sans, and links ocean blue.
- Each provider type has one tile colour everywhere: seafoam, coral, sky or butter.

From the unslop skill in `.claude/skills/unslop/` (CC BY 4.0, by Damir Sokolovsky) we keep:
- no gradients, glows or emoji
- sentence case
- no exclamation marks
- no unverified claims
- every text colour passing WCAG AA
