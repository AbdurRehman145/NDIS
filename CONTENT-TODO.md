# Before launch: content to confirm or replace

The site is built with working content. Following unslop's rule on claims, everything below must be confirmed as true by the client, or changed or removed, before the site goes live.

## 1. Settings in `src/config.ts`

| Setting | Current value | Needed |
|---|---|---|
| `name` | Handover (working name) | Real company name |
| `url` | https://www.example.com | Real domain (used in the sitemap and social previews) |
| `email`, `phone`, `abn` | empty, so hidden on the site | Real details. They appear in the footer and on the Contact page once filled. |
| `bookingUrl` | `/contact/` | Calendly event link. Every booking button switches to the Calendly popup automatically. |
| `formEndpoint` | empty, so the form says it isn't connected | Formspree endpoint (or Netlify Forms) |
| `legalReviewed` | false, so a draft notice shows on Privacy and Terms | Set to true after a lawyer reviews them |
| `pricing.hourlyRate` | $15 | Real rate. Plan prices, the chart and the FAQ all update from it. |
| `pricing.gstNote` | excluding GST | Confirm GST treatment |
| `pricing.plans` | 40, 80 and 160 hours | Confirm plans |
| `pricing.localHire` | $70,000 salary + 12% super | Confirm the example used in the cost comparison |

## 2. Claims on the site

| Claim | Where |
|---|---|
| NDA signed before any access, by the assistant and the company | Home hero, How it works, Security, Safeguards |
| Month-to-month plans, no lock-in, 30 days' notice | Home hero, FAQ |
| Hours can change from the start of the next month | FAQ |
| Most providers have an assistant working within about two weeks | Home, FAQ |
| We reply within one business day | Contact, Thank you, Accessibility |
| Assistants trained in NDIS pricing, claiming, record keeping and privacy before placement | Home, About |
| NDIS worker orientation module completed | Profile card, Security |
| A team lead reviews work through the first month, and supervises ongoing | Home, About, Security, Pricing |
| The same assistant every week | Home |
| Cover during leave, and a trained replacement at no extra cost | Pricing, FAQ, About |
| A short update every week | How it works, Pricing, FAQ |
| Background checks on every assistant | Safeguards, Security, About |
| Accounts in the client's own systems, least privilege, two-factor sign-in on every account | Safeguards, Security |
| No downloads to personal devices | Safeguards, Security |
| Managed devices with screen lock, encrypted storage and security software | Security |
| Breach reported to the client straight away | Security |
| Written safeguard documentation available for audits | Security, FAQ |
| Assistants available Monday to Friday, Australian business hours | Hero, Profile card, Contact, FAQ |
| Software list: ShiftCare, Lumary, Brevity, SupportAbility, Astalty, Careview, Xero, MYOB, Microsoft 365, Google Workspace, NDIS provider portal | `src/content/services.ts` |
| Analytics collected without cookies | Privacy policy (depends on the analytics tool chosen) |
| The "Good starting point" label on the 80-hour plan | Homepage pricing cards |
| No setup, recruitment or placement fees ("$0") | Homepage stats and "Start without the risk", Pricing, FAQ, page description |
| You meet your assistant before they start | Homepage, FAQ |
| Example assistant profiles can be shared on request | Homepage ("Ask to see example profiles") |
| A free replacement if an assistant isn't the right fit | Homepage, Pricing, FAQ |
| Step timing: call on day 1, proposal within 2 business days, assistant in week 2 | How it works |
| A cost estimate is given on the first call | Closing band, Contact |
| Recruitment, reference and background checks, and time tracking, included in the rate | Pricing |
| Indicative saving of 63% vs a $70,000 local hire, and the calculator's 12% super assumption | Homepage stats, Pricing calculator |
| What each plan typically covers | Plan cards (Homepage and Pricing) |

## 3. Content that's hidden until supplied

- **Testimonials:** add real ones, with permission, to `src/content/testimonials.ts`. The section appears on the homepage automatically.
- **Team photos and bios** for the About page, with consent. No section is built yet.
- **Client logos**, with permission. No section is built yet.
- **Company story** for the About page. The current text describes what the company does, not its history.

## 4. Legal

- The privacy policy and terms are drafts. A lawyer should review them, including how overseas data handling is described and which state's law governs.
- The accessibility statement is ready. Update its "Last reviewed" date after each review.

## 5. Photos

- Eight free Pexels photos are in use. They're listed in [IMAGE-CREDITS.md](IMAGE-CREDITS.md).
- For launch, consider paid stock with model releases for the photos showing identifiable people, especially the two showing participants.
- Never replace them with stock photos presented as the company's own team. Use real team photos only, with consent.

## 6. Example data (fine as is)

The week boards, remittance, profile card and weekly update are labelled as examples and use participant initials only. Change them in `src/content/` if the client wants different tasks.
