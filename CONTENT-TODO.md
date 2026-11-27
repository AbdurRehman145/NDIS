# Before launch: content to confirm or replace

The site is built with working content. Following unslop's rule on claims, everything below must be confirmed as true by the client, or changed or removed, before the site goes live.

The site is one homepage (plus Privacy, Terms, Accessibility, Thank you and 404). "Where" below names the homepage section. The NDIS is the main market; the US and Canada are covered in the Programs cards, pricing (a country switcher) and the FAQ.

## 1. Settings in `src/config.ts`

| Setting | Current value | Needed |
|---|---|---|
| `name` | Handover (working name) | Real company name |
| `url` | https://www.example.com | Real domain (used in the sitemap and social previews) |
| `email`, `phone`, `abn` | empty, so hidden on the site | Real details. They appear in the footer and the contact section once filled. |
| `bookingUrl` | `/#contact` | Calendly event link. Every booking button switches to the Calendly popup automatically. |
| `formEndpoint` | empty, so the form tells visitors it isn't connected | Formspree endpoint (or Netlify Forms). **Launch blocker.** |
| `legalReviewed` | false, so a draft notice shows on Privacy and Terms | Set to true after a lawyer reviews them |
| `hours` | Monday to Friday, during your local business hours | Confirm assistants can cover Australian, US and Canadian business hours |
| `pricing.plans` | 40, 80 and 160 hours, same in every country | Confirm plans and what each typically covers |

### Pricing per country (`pricing.regions` in `src/config.ts`)

| | Australia | United States | Canada |
|---|---|---|---|
| Hourly rate | AU$15 | US$10 **(placeholder)** | CA$14 **(placeholder)** |
| Tax note | excluding GST | plus any applicable taxes | plus any applicable taxes |
| Calculator example salary | AU$70,000 (range 55k to 100k) | US$45,000 (35k to 75k) | CA$50,000 (40k to 80k) |
| Employer costs added | 12% superannuation | 7.65% Social Security and Medicare | 8% CPP and EI |

- The US and Canadian rates are rough conversions of AU$15, only there so the page works. Set real rates.
- Confirm the tax wording for each country with an accountant (GST on Australian clients; whether US sales tax or Canadian GST/HST applies to your invoices).
- Confirm the local-hire examples. The calculator is deliberately conservative: it leaves out leave, benefits, insurance and recruitment, and says so.
- Plan prices, the hero figure, the calculator and the FAQ cost answer all update from these values.

### Country detection

Visitors see Australian prices by default. If their device's time zone is in the US or Canada, the page switches to that country after it loads. The pricing switcher, or a "See … pricing" link on a Programs card, changes the country for the whole page, and the browser remembers it. No location data is sent anywhere.

## 2. Claims on the site

### Everywhere

| Claim | Where |
|---|---|
| NDA signed before any access, by the assistant and the company | How it works, Security, FAQ, contact steps |
| Month-to-month plans, no lock-in, 30 days' notice | Pricing, FAQ |
| No setup, recruitment or placement fees ("$0") | Hero stats, Pricing, FAQ |
| Most providers have an assistant working within about two weeks | Hero stats, How it works, FAQ |
| Step timing: call on day 1, proposal within 2 business days, assistant in week 2 | How it works |
| A cost estimate is given on the first call | How it works, contact steps |
| We reply within one business day | Contact steps, Thank you, Accessibility |
| You meet your assistant before they start | How it works |
| The same assistant every week | FAQ |
| A short update every week | About, How it works, FAQ |
| Assistants work Monday to Friday in the client's local business hours, in Australia, the US and Canada | Contact, FAQ |
| Background checks on every assistant | Security |
| Accounts in the client's own systems, least privilege, two-factor sign-in on every account | Security, FAQ |
| No downloads to personal devices | Security |
| Assistants follow the client's privacy law (APPs, HIPAA, PIPEDA and provincial law) | Security, About, FAQ |
| The "Good starting point" label on the 80-hour plan | Pricing |
| Assistants trained in the client's funding program's paperwork before they start | About, Programs, How it works |

### Australia (NDIS)

| Claim | Where |
|---|---|
| Trained in NDIS pricing, claiming and record keeping, for registered and unregistered providers | Programs (NDIS card), About |
| The admin listed on the NDIS card (payment requests, price-limit checks, audit evidence and so on) | Programs |
| Software: ShiftCare, Lumary, Brevity, SupportAbility, Astalty, Careview, Xero, MYOB | Software carousel |

### United States

| Claim | Where |
|---|---|
| Support for Medicaid HCBS waiver, state IDD, self-directed (fiscal intermediary) and Medicaid-funded ABA and therapy providers | Programs (US card), FAQ |
| Medicaid billing, authorizations and EVV paperwork for HCBS agencies | Programs (US card) |
| **Assistants complete HIPAA training, and the company signs a business associate agreement before any access** | Programs, How it works, FAQ. Confirm with a lawyer before launch. |
| Software: Therap, WellSky, AxisCare, HHAeXchange, Sandata, CentralReach, QuickBooks | Software carousel |

### Canada

| Claim | Where |
|---|---|
| Support for Ontario Passport and the Ontario Autism Program, Community Living BC, Alberta PDD and FSCD, and other provincial programs | Programs (Canada card), FAQ |
| Funding claims, intake and incident paperwork for provincial programs | Programs (Canada card) |
| Works under PIPEDA and provincial health privacy laws such as Ontario's PHIPA | Programs, Security, FAQ |
| Software: AlayaCare, ShareVision, Jane, Therap, QuickBooks, Xero | Software carousel |

Program names were written from general knowledge in November 2026. Check each one is current and that the business really supports it; remove any it doesn't. The program content is in `src/content/regions.ts`.

## 3. Content that's hidden until supplied

- **Client logos** ("Trusted by" strip under About): add real ones, with written permission, to `src/content/clients.ts` and `public/clients/`. The strip appears automatically.
- **Testimonials:** add real ones, with permission, to `src/content/testimonials.ts`. The section appears automatically. A US or Canadian client quote would help the new markets.
- **Team photos and bios**, with consent. No section is built yet.

## 4. Legal

- The privacy policy and terms are drafts written for Australia only (Privacy Act 1988, Australian Consumer Law, the OAIC). Now the site also sells to the US and Canada, a lawyer should review them for:
  - US visitors and clients: HIPAA business associate terms, and state privacy laws
  - Canadian visitors and clients: PIPEDA and provincial laws
  - how overseas data handling is described, and which law governs the terms
- The accessibility statement is ready. Update its "Last reviewed" date after each review.

## 5. Software logos

The "Trained in the systems you already use" carousel now shows a logo for 19 of the 20 systems. The files in `public/logos/` were taken from each company's own website on 27 November 2026, except Microsoft 365, which came from Wikimedia Commons. None of them is an approved file yet.
- Confirm the assistants are trained in each system listed in `softwareLogos` in `src/content/services.ts` . Remove any they aren't.
- Before launch, check each vendor's brand or partner rules, and get permission where they ask for it. Microsoft, Google and Intuit (QuickBooks) restrict logo use. Swap in files from their media kits where they offer them.
- Some files were changed to suit the white tiles. Ask these vendors for official versions:
  - AlayaCare, Astalty and Lumary: their site logos have white text, so the text was recoloured dark
  - Therap: the tagline was cropped off
  - Microsoft 365: only the icon was available, so the tile sets the name beside it
- Careview still shows its name: its website didn't load. Add a logo file when you have one.
- To add or replace a logo, put the file in `public/logos/` and set `logo` on the entry, for example `{ name: "Careview", logo: "careview.svg" }`. `height` evens out logo sizes by eye.
- Don't add the NDIS logo. The NDIS provider portal is mentioned in the text instead.

## 6. Photos

- Eight free Pexels photos are in use. They're listed in [IMAGE-CREDITS.md](IMAGE-CREDITS.md).
- For launch, consider paid stock with model releases for the photos showing identifiable people, especially the two showing participants.
- Never replace them with stock photos presented as the company's own team. Use real team photos only, with consent.

## 7. Example data (fine as is)

The week boards are labelled as examples and use participant initials only. Change them in `src/content/` if the client wants different tasks.
