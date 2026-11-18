# Implementation plan: NDIS virtual assistant website

> **Redesign, 15 Nov 2026:** The quiet navy and teal look below has been replaced by direction B, "Harbour and coral":
> - sky hero and coral buttons
> - harbour-blue type and dark bands
> - seafoam, coral, sky and butter tiles
> - Plus Jakarta Sans headlines
>
> The tokens are in `src/styles/tokens.css`. The colour, type and motion values in section 2 are out of date. The homepage is done, and the other pages are next. The comparison of directions is at https://claude.ai/artifact/DAx9bYr7HNVF7rLVLrzqDd.

> **Status, 15 Nov 2026:** Phases 1–5 are built. That covers all 20 pages, the design system, and screenshot and axe checks (zero accessibility issues). Next: confirm the content in [CONTENT-TODO.md](CONTENT-TODO.md), then Phase 6 (launch).
>
> **Changes from this plan made during the build:**
> - Icons are 16px everywhere, not 18px.
> - Section spacing is 96px on desktop.
> - Newsreader is a single static weight, which saved about 100KB of fonts.
> - The hero's assurance line reads "NDA signed before any access · Month-to-month plans".

A marketing website for a company that provides trained virtual assistants to Australian NDIS providers. The design follows the rules of the **unslop** skill ([.claude/skills/unslop/](.claude/skills/unslop/)). The site is built so it never looks AI-generated in the first place, and `/unslop` is then run on every page as a final audit.

---

## 1. Design direction

These are unslop's five direction lines. Every design decision below comes from them.

| | |
|---|---|
| **Product** | Trained virtual assistants who take over the daily admin of Australian NDIS providers (claims, rostering, case notes, intake, CRM upkeep), so provider teams spend their time with participants |
| **Character** | Steady, thorough, warm |
| **World** | An orderly care-provider office at the start of the week: a week planner, case files in order, a claims batch marked paid, a handover note on the desk |
| **Moments** | 1. **Hero "This week" board.** An assistant's admin queue for a fictional support coordination practice, with tasks moving to done and a paper remittance marked *Paid* overlapping the board's edge. 2. **Cost comparison chart** on the pricing section and page. It compares the monthly cost of a local admin hire with an assistant, and the accent is on the assistant. |
| **Signature** | A handover tick with a time stamp, e.g. `✓ Done · Tue 9:40 am`, in tabular numerals. It appears only on completed tasks: in the hero board, the "weekly update" step of How it works, and the provider-page previews. |

Rules that follow from this:
- Everything except the two moments stays quiet: navigation, buttons, cards and backgrounds.
- No stock photos of people with disability. The buyers are providers, and those images are a known cliché in the sector.
- No VA locations anywhere (project decision).
- No NDIS logo, no NDIS purple, and no "NDIS registered" or "NDIS approved" claims.
- Example data uses participant **initials**, never full names, so the site itself shows how carefully the company treats privacy.

---

## 2. Design system (tokens)

### Colour: a light "Ink" ramp tinted toward navy

The colours are cool and corporate, and deliberately different from staffingsolutions.io's cream and blue. Every text colour was checked for contrast (WCAG AA, at least 4.5:1).

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--bg` | `#F5F7FA` | Page background | |
| `--card` | `#FFFFFF` | Cards, panels | |
| `--raised` | `#ECEFF4` | Inputs, secondary buttons, active rows | |
| `--line` | text-1 at 8% | Hairline borders | |
| `--text-1` | `#0F2A44` (navy) | Headings, body | 13.6:1 on bg |
| `--text-2` | `#4B5565` | Secondary text, subheads | 7.0:1 on bg |
| `--text-3` | `#5F6B7E` | Muted: meta, captions, icons | 5.0:1 on bg |
| `--accent` | `#0B6E6E` (teal) | Primary button, key figure, links | 6.05:1 with white text |
| `--accent-hover` | `#095A5A` | Hover and press | 8.0:1 |
| `--accent-tint` | `#E6F2F1` | Selected or active state only | accent on it 5.3:1 |
| `--positive` | `#15803D` | The signature tick only | 5.0:1 on card |
| `--dark-bg` | `#0F2A44` | The one dark band (closing call to action) | |
| `--dark-text-1/2/3` | `#EEF0F5` / `#B4BCCB` / `#94A0B4` | Text on the dark band | 12.8 / 7.7 / 5.5 on navy |

- **One accent, used rarely.** It covers a few percent of the screen: the primary button, links and the key figure in the chart.
- **Never use:** hue gradients, gradient text, glows, coloured shadows, blobs or neon borders.

### Typography

| Role | Family | Size / line height | Weight |
|---|---|---|---|
| Page title (one h1 per page) | **Newsreader** (serif) | Home: 60–64 desktop, 40 mobile, 1.05, −0.02em. Other pages: 44–48. | 400 |
| Section title (h2) | **Figtree** | 36–40 / 1.15, −0.02em | 500 |
| Card or item title (h3) | Figtree | 18–20 / 1.3 | 500 |
| Hero subhead | Figtree | 20 / 30, `--text-2`, max 36rem wide | 400 |
| Body | Figtree | **17 / 28** | 400 |
| Meta, captions, labels | Figtree | 13–14 / 20 | 400–500 |
| Figures (prices, chart) | Figtree, `tabular-nums` | 32–40 | 500 |

- **Fonts:** Figtree comes from unslop's "warm, friendly, human" row. Newsreader is its approved partner, used for headlines only. Both are self-hosted through `next/font`.
- **Hierarchy:** comes from size and colour, not weight. Weights are 400 and 500, with 600 only for rare emphasis. Never 700 or above.
- **Case:** sentence case everywhere. No uppercase, wide-tracked "eyebrow" labels such as `OUR SERVICES`. No italics for emphasis.
- **Body size:** 17px is a deliberate departure from unslop's app-oriented 14–15px, for readability with a disability-sector audience.

### Spacing, radius, depth, icons, motion

- **Spacing:** a 4px grid using the scale `4 8 12 16 20 24 32 40 48 64 80 96 128`.
  - Landing sections: 96–128 apart on desktop, 64 on mobile.
  - Container: 1200px max width, with side gutters of 32 on desktop and 16–20 on mobile.
- **Radius:**
  - Tags: 6
  - Buttons and inputs: 10
  - Cards: 16
  - Panels and windows: 20
  - Nested elements use inner = outer − padding, and never go below 4. Nothing is a pill except small status dots.
- **Buttons:** 48px tall in the hero, 36px in the navigation, with 16–20px side padding.
  - Primary: teal fill with white text.
  - Secondary: `--raised` background, a hairline border and `--text-1` text.
  - Only one primary and one secondary button per group.
- **Depth:** a small shadow (`0 1px 2px rgba(0,0,0,.05)`) and a floating one (`0 8px 24px rgba(0,0,0,.06)`). Nothing heavier.
- **Icons:** Lucide only, at 18px with a 1.5 stroke, in the `--text-2` or `--text-3` colour. Icons never get their own colours. Drop any icon that adds nothing.
- **Motion:**
  - One easing curve, `cubic-bezier(0.22, 1, 0.36, 1)`.
  - Hover: 150ms colour or background change. Press: scale to 0.98. Menus: a 200ms fade with a 6px rise.
  - At most one entrance on page load: a hero fade-and-rise of 8px, staggered 50ms across no more than 6 items.
  - No animation on scroll, no carousels, no parallax, no count-up numbers and no looping or pulsing.
  - Everything respects the visitor's "reduce motion" setting.

### Copy rules (unslop's copy pass plus this project)

- Headlines say what the company does and for whom, using NDIS words such as claims, rostering, case notes, intake and plan reviews. They must not fit any other company.
- Use Australian English spelling (organise, colour, enrol) and plain language.
- No exclamation marks.
- No trailing periods on headings, buttons or labels.
- No hype words such as seamless, unlock, supercharge, game-changing or effortless.
- No claim can go live unless the client confirms it is true. That covers every stat, guarantee, security measure and testimonial. If something isn't confirmed, it's removed rather than left as a placeholder.
- Prices state whether they include GST.

---

## 3. Tech stack

| Choice | Why |
|---|---|
| **Next.js** (latest stable, App Router, TypeScript) | Chosen by you. It has the largest ecosystem, and it can grow into an app (for example a client portal) without changing framework. |
| **Static export** (`output: 'export'`) at launch | The whole site is built into plain HTML files. That gives three benefits:<br>1. **Free hosting** on Cloudflare Pages or Netlify. Vercel's free plan doesn't allow commercial sites.<br>2. **No server to attack**, so server-side security issues like those Next.js had in 2025 don't apply.<br>3. **Speed**, because nothing runs on a server per visit.<br>When logged-in features are needed, remove this one setting and move to server hosting (Vercel Pro or Netlify). |
| **Server Components by default** | Pages render to HTML with no component JavaScript. Only small interactive pieces are client components: the mobile menu, `BookingButton` and the contact form. The React runtime (about 90–100KB compressed) still loads on every page; that's the trade-off accepted for Next.js. |
| **Plain CSS:** `tokens.css` + CSS Modules | `tokens.css` holds every value from section 2. Each component has its own `.module.css`. No Tailwind or UI kit, because ready-made kits produce the template look unslop removes. |
| **`next/font/google`** for Figtree and Newsreader | Fonts are downloaded at build time and served from the site itself, so no requests go to Google from visitors' browsers |
| **`lucide-react`** icons | The icon set unslop prescribes. Only the icons used are included in the build. |
| **Content as typed data files** (`src/content/*.ts`) | The 4 provider pages share one template, generated from `providers.ts` with `generateStaticParams`. FAQs and testimonials are data, not code. The blog (after launch) uses MDX. |
| **Images:** pre-optimised WebP/AVIF in `public/` | Next's automatic image resizing needs a server, so images are exported at the right sizes before they're added |
| **Forms:** Formspree, or Netlify Forms if hosted on Netlify | No backend needed with static export |
| **Booking: Calendly** (added later) | Every booking button reads one `bookingUrl` setting in `src/config.ts`. It points to the contact form until the Calendly link exists. Then the buttons open Calendly's popup and the Contact page shows its inline embed. Calendly's script loads only on click, for speed and privacy. See "Calendly integration" below. |
| **SEO:** Next's Metadata API, `app/sitemap.ts`, `app/robots.ts` | A title, description and Open Graph tags for every page, generated at build time |
| **Analytics:** Plausible or Cloudflare Web Analytics | Cookieless, so no consent banner is needed |
| **Hosting:** Cloudflare Pages (recommended) or Netlify | Free plan, commercial use allowed, custom domain with HTTPS, deploys from Git |
| **Playwright** (dev only) | Takes screenshots at 375, 768 and 1440px for each design review and `/unslop` audit, plus `axe` accessibility checks |

### Calendly integration

Not needed at launch. The site is built so Calendly drops in by changing one setting.

- **One setting.** `src/config.ts` holds `bookingUrl`, and every "Book a free call" button reads it through one `BookingButton` component. Until the Calendly link exists, it points to `/contact`.
- **Popup on every page.** A booking button opens Calendly's popup widget. Calendly's script loads on the first click, not on page load.
- **Inline on the Contact page.** Calendly's inline embed, loaded when the visitor clicks "Show available times," with the contact form kept beside it as a fallback.
- **After booking.** Calendly redirects to `/thank-you` (a paid Calendly feature). Without a paid plan, the page listens for Calendly's `calendly.event_scheduled` message and records the conversion in analytics.
- **Pre-fill and tracking.** Name, email and campaign (UTM) tracking codes are passed through the booking link.
- **Later automation.** New bookings can go to a CRM or Slack through Calendly's built-in integrations or a webhook to Zapier or Make. If custom code is ever needed, use a Cloudflare or Netlify function, or a Next.js route handler once the site moves off static export.
- **Privacy.** Calendly sets its own cookies, so the privacy policy must mention it.

Your machine has Node 23.6, npm 10.9 and Chrome, which is enough. ffmpeg is only needed for unslop's optional "story video," so it isn't installed or required.

### Project structure

```
Website/
├── PLAN.md
├── next.config.ts       output: 'export', trailingSlash, images.unoptimized
├── package.json
├── tsconfig.json
├── public/              favicon, og-image, optimised images
├── scripts/
│   └── shots.mjs        Playwright screenshots of each page at 3 widths
└── src/
    ├── config.ts        site name, contact details, bookingUrl (Calendly later)
    ├── styles/
    │   ├── tokens.css   every design token from section 2
    │   └── globals.css  reset, base type, focus styles, reduced-motion rule
    ├── app/
    │   ├── layout.tsx            fonts, default metadata, Header, Footer
    │   ├── page.tsx              homepage
    │   ├── services/page.tsx
    │   ├── services/[provider]/page.tsx   4 pages from providers.ts
    │   ├── pricing/  security/  about/  faq/          each a page.tsx
    │   ├── contact/  thank-you/
    │   ├── privacy/  terms/  accessibility/
    │   ├── styleguide/page.tsx   not indexed, used for design review
    │   ├── not-found.tsx         404 page
    │   ├── sitemap.ts
    │   └── robots.ts
    ├── components/      each component is a .tsx file with its own .module.css
    │   ├── Header, MobileMenu (client), Footer, Button, Section
    │   ├── BookingButton (client)   every "Book a free call", reads bookingUrl, loads Calendly on click
    │   ├── WeekBoard                hero moment (the "This week" board)
    │   ├── CostCompare              pricing moment (comparison chart)
    │   ├── DoneTick                 signature detail
    │   ├── ProfileCard, Steps, Safeguards
    │   ├── Faq                      <details>-based, works without JavaScript
    │   └── Testimonial, CtaBand, ContactForm (client)
    └── content/
        ├── providers.ts     support coordinators, plan managers, allied health, SIL providers
        ├── faq.ts           grouped questions
        └── testimonials.ts
```

---

## 4. Pages and sections

### Header (all pages)
- Wordmark: the company name in Figtree 500, plus a simple flat mark if the client has one.
- Links: Services ▾ (overview plus the 4 provider pages), Pricing, Security, About, FAQ.
- One button: **Book a free call**.
- On mobile the links collapse into one menu button. No floating pill-shaped header.

### Homepage (section order)

1. **Hero, as an asymmetric split.** There's no image generation tool connected, so the hero has no generated scene.
   - **Left (about 5/12 of the width):**
     - Newsreader h1. Working draft: *"NDIS admin, handled by an assistant trained for it"*.
     - Subhead naming claims, rostering, case notes and intake, done in the provider's systems during Australian business hours.
     - Two buttons: **Book a free 30-minute call** (primary) and **See pricing** (secondary).
     - One quiet line, e.g. "NDA signed before access · Most clients start within 2 weeks". Only if confirmed.
   - **Right (about 7/12):** the **WeekBoard** moment, a framed window showing a fictional practice's week.
     - Example rows: *Claims batch, 14 invoices · Paid*, *Case notes filed for 6 participants*, *Intake pack sent to new referral (J.M.)*, *Plan review report drafted for A.K.*
     - Completed rows carry the signature tick.
     - A paper remittance object marked *Paid*, built in code, overlaps the board's edge.
   - **Mobile:** text, then the buttons, then a simplified board with 3 rows.
2. **Who we work with.** The 4 provider types (support coordinators, plan managers, allied health practices, SIL and support work providers), each with one line on the admin that weighs on them and a link to its page. Shown as a **list with hairline dividers**, not 4 identical cards.
3. **What your assistant takes off your desk.** Tasks grouped under Finance, Participant admin, Operations and Compliance, as text lists with muted icons, then one line naming the software the assistants are trained in (list to be confirmed by the client).
4. **Example assistant.** A profile card on one side: real photo with consent, or initials; role, skills, software, and "Background checked · NDA signed". Next to it, a short paragraph on how assistants are trained in NDIS admin before they start. Labelled "Example profile".
5. **How it works.** 4 numbered steps: Free call → Proposal and NDA → Meet your assistant → Handover and weekly updates. Step 4 shows the signature tick in an example update line.
6. **Security and privacy.** Six safeguards in a 2-column list with hairline dividers, linking to the Security page. Only safeguards the client confirms.
7. **Pricing.** The **CostCompare** moment plus the starting rate, linking to the Pricing page.
8. **Testimonials.** One large quote and two small ones, so the sizes vary. Real ones only. If there are none at launch, the section is left out.
9. **FAQ.** 6 questions using expandable `<details>` elements.
10. **Closing call to action.** The one navy band: a heading such as "Tell us where admin is slowing your team down", the booking button, and 3 quiet "what happens next" lines.
11. **Footer.** Navigation, phone, email, ABN, legal links, the accessibility statement, and an Acknowledgement of Country (recommended, since it's common in this sector; the client decides).

### Provider pages (one template, 4 content files)
- Hero:
  - h1, e.g. "Admin support for support coordinators", a subhead and the booking button.
  - A **smaller WeekBoard** showing that provider type's own tasks, e.g. a plan manager's invoice queue or a coordinator's reports and bookings.
- Admin we take over (specific to the provider type)
- Software
- A relevant testimonial (if there is one)
- 3–4 FAQs specific to the provider type
- The closing call to action band

### Other pages
- **Services overview:** every task group in detail, the software list, and links to the 4 provider pages.
- **Pricing:**
  - Either 3 packages (hours per month, monthly price, what's included, GST stated) or "How pricing works" with a quote form. This depends on the client's decision.
  - The full **CostCompare** chart.
  - What's included: training, supervision and a replacement assistant.
  - Billing FAQs and a call to action.
- **Security and privacy:**
  - Before access: NDA and access agreement.
  - How access works: least privilege, two-factor login, accounts owned by the provider, access removed when work ends.
  - Systems and devices: only the measures that are actually true.
  - People: background checks and confidentiality training.
  - Scope: back office only, no contact with participants.
  - Helping providers with their own privacy obligations: documentation on request.
  - **No VA locations.**
- **About:** company story, how assistants are recruited, trained and supervised, and the team (real photos with consent).
- **FAQ:** the full list, grouped into Getting started, Pricing and contracts, Security, and Working together.
- **Contact:**
  - The Calendly inline embed, loaded on click, once Calendly is set up. Before that, the form alone.
  - A short form: name, business, provider type, hours needed and message, with a note asking people **not to include participant details**.
  - Phone, email and response time.
  - A **Thank-you** page after submitting, for conversion tracking.
- **Privacy, Terms and Accessibility statement:** page structure from us, wording from the client's lawyer. The privacy policy will probably need to cover overseas disclosure (APP 1/APP 8). That's legal text, not a marketing section about VA locations.
- **404 page.**

---

## 5. Build phases and review gates

| Phase | Work | Gate |
|---|---|---|
| **0. Decisions and content** | Answer the open decisions (section 7) and start collecting client content (section 6). Building can start with working copy, and real content is swapped in before launch. | Open decisions answered |
| **1. Setup** | Create the Next.js project (App Router, TypeScript, static export), `tokens.css` and `globals.css`, fonts with `next/font`, the root layout, header, footer, metadata defaults, the Playwright screenshot script and the `axe` check | Site runs locally and `next build` exports cleanly |
| **2. Design system** | Build all components, including both moments and the signature, on a `/styleguide` page | **Review 1:** you approve the look from screenshots before any pages are built |
| **3. Homepage** | Build the sections in order. Apply the rules from section 2 directly instead of fixing things afterwards. Then run **`/unslop the homepage`**: audit → direction check → fix anything it finds. | **Review 2:** desktop and mobile screenshots |
| **4. Other pages** | Provider page template and 4 content files → Services → Pricing → Security → About → FAQ → Contact and Thank you → legal pages → 404. Run `/unslop` on each new template. | **Review 3:** all pages |
| **5. QA** | Section 8 checklist | All checks pass |
| **6. Launch** | Hosting, domain and DNS, live form test, booking link, analytics, Google Search Console, sitemap submission | Live |
| **7. After launch** | Blog, case studies, careers page (footer link only), savings calculator, lead magnet. Optionally a generated hero scene if an image tool is connected; that needs your approval because it costs money. | |

---

## 6. Content needed from the client

**Blocks launch:**
- Company name, logo (if any), ABN, phone, email, business hours
- Pricing model and figures, GST treatment
- The exact security practices, so only true claims are made
- The software list the assistants are trained in
- Guarantees: replacement, notice period, trial, time to start
- Calendly event link, when ready. It doesn't block launch, because the buttons fall back to the contact form. A paid Calendly plan is needed for the thank-you redirect and webhooks.
- Privacy policy and terms (from a lawyer)
- Domain

**Strongly wanted:**
- Real testimonials with permission
- Client logos with permission
- Real stats
- Team photos and bios with consent
- One real assistant profile for the example card

---

## 7. Open decisions

1. **Framework: decided, Next.js.** If the client later needs to edit pages without a developer, add a headless CMS such as Sanity, TinaCMS or Decap.
2. **Public prices or custom quotes?** This changes the Pricing page and homepage section 7.
3. **Company name.** A working name is fine for building.
4. **Hosting:** Cloudflare Pages (recommended) or Netlify. Both are free for a statically exported Next.js site. Vercel's free plan isn't an option, because it doesn't allow commercial use; Vercel Pro is about US$20 per user per month.

---

## 8. QA checklist

**unslop checklist (every page)**
- [ ] Follows the direction in section 1. The template check passes: if you swap the company name for a competitor's, the page no longer fits.
- [ ] Every spacing value is on the 4px scale, and equal things are the same size
- [ ] One neutral colour ramp, three text roles, one accent with enough contrast
- [ ] No gradients, glows, coloured shadows or blobs
- [ ] No emoji
- [ ] One icon set at one size and stroke
- [ ] Weights 400–600 only, sentence case, no uppercase tracked labels
- [ ] No exclamation marks, no trailing periods on short text, no unverified claims
- [ ] Numbers use one format with tabular figures, and nested radii add up
- [ ] One bright element per screen, and the first screen is composed with no empty band
- [ ] No looping, bouncy or scroll-driven motion

**Accessibility (WCAG 2.2 AA)**
- [ ] `axe` finds zero violations
- [ ] Full keyboard navigation with visible focus outlines
- [ ] Tap targets at least 44px
- [ ] Headings in order with one h1 per page
- [ ] Alt text on images, labels on form fields
- [ ] Works at 200% zoom and on a 320px-wide screen
- [ ] Respects the "reduce motion" setting

**Performance**
- [ ] Lighthouse on mobile: Performance at least 90 (the React runtime makes 95+ harder than with Astro), and Accessibility, Best Practices and SEO at least 95
- [ ] Client JavaScript is limited to the mobile menu, `BookingButton` and the contact form
- [ ] Largest content loads in under 2.5s, layout shift under 0.1
- [ ] Fonts preloaded, images in WebP/AVIF with fixed dimensions

**SEO**
- [ ] Unique title and meta description on every page
- [ ] Canonical links, Open Graph image, `sitemap.xml`, `robots.txt`
- [ ] Structured data: Organization, Service and FAQPage
- [ ] `/styleguide` set to `noindex`

**Content**
- [ ] Australian English spelling
- [ ] No VA locations
- [ ] No NDIS logo or "registered/approved" claims
- [ ] No participant names in examples
- [ ] GST stated with prices

**Devices**
- [ ] Safari on iOS, Chrome on Android, desktop Chrome, Safari, Edge and Firefox
- [ ] Forms and booking tested live
