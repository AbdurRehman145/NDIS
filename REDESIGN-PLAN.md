# Redesign rollout plan: Harbour and coral, plus stock photos

> **Status, 15 Nov 2026: done.** All pages use the new design. Eight photos are in place (see IMAGE-CREDITS.md). Every page builds, the automated accessibility check finds no issues, and there's no sideways scrolling at 320, 375 or 768px.
>
> **Defaults used, because the decisions in section 6 were left open:**
> - free Pexels photos
> - participants shown respectfully and actively in three photos
> - photos added to the homepage tiles
> - the optional "More time with participants" strip not added
>
> **Changes from this plan:**
> - Slot A2 was dropped.
> - The cooking photo is a landscape shot from the same set, so it could be cropped without cutting off faces.

The homepage is done in direction B. This plan carries the same design to every other page and adds stock photos where they help.

**Starting point.** The header, footer, buttons, closing band, colours and fonts are already shared, so every page has them. What's left is each page's own layout, a few older components, and the photos.

---

## 1. Rules every page follows

- **Page header:** every page opens with a sky band (`--sky`) holding a harbour-blue headline. The homepage has a board or photo on the right; inner pages may have a board, a photo, or nothing.
- **Section rhythm:** sections alternate white and tinted (`--band`), with at most one dark harbour band per page. Every page except the contact page ends with the coral closing band.
- **One colour per provider type, used everywhere:**

  | Provider type | Tile colour |
  |---|---|
  | Support coordinators | Seafoam (`--t1`) |
  | Plan managers | Coral (`--t2`) |
  | Allied health | Sky (`--t3`) |
  | SIL and support work | Butter (`--t4`) |

  Each provider page uses its colour for its checkmarks, icon badges and photo frame.
- **Cards and tiles:** 18px corners. Icons sit in coloured badges. Lists use checkmarks in the accent or tile colour.
- **Unslop rules we still follow:** no gradients, glows or emoji, sentence case, no exclamation marks, no unverified claims, and every text colour passes WCAG AA.

---

## 2. Shared building blocks

| Component | Change |
|---|---|
| `PageHero` | Becomes a sky band with an optional breadcrumb, a lead, buttons and an optional visual on the right (board or photo). Used by every inner page. |
| `Photo` (new) | Responsive `<picture>` built from optimised WebP files, with fixed width and height so the layout doesn't jump. Rounded 18px corners and an optional offset colour frame in the tile colour. Lazy-loads unless it's in the first screen. |
| `ProviderTiles` | An optional photo at the top of each tile. Used on the homepage and the Services page. |
| `ProviderList` (ruled list) | Retired. Services uses tiles instead. |
| `TaskGroups` | Replaced by `TaskCards` on Services. `SoftwareList` stays. |
| `Safeguards` (light) | Already restyled as tinted cards with sky icon badges. Used on the Security page. |
| `CostCompare` | Restyled to match: ocean bar for the assistant, neutral bar for the local hire, harbour figures, 18px card. |
| `Prose` | Harbour headings, ocean links, coral list markers, more spacing between sections. |
| `DraftNotice` | A butter-coloured notice box. |
| `ContactForm` | 12px fields, ocean focus ring, and the form inside a white card. |
| `ChecklistGrid` (new) | Two-column list with tile-coloured checkmarks. Replaces the plain ruled lists on provider pages and Pricing. |
| `StaysWithYou` (new) | Dark harbour band listing what stays with the provider's team. Used on Services and Security. |

---

## 3. Page by page

### Services overview
1. Sky header: "Admin support for NDIS providers", buttons, and a photo of a provider team at work (photo **S1**).
2. Provider tiles with photos (**P1–P4**), the same as the homepage.
3. Task cards on a tinted band, plus the software list.
4. "What stays with your team" as a dark band.
5. Coral closing band.

### The four provider pages (one template)
1. Sky header with breadcrumb, headline, buttons, and that provider type's week board (as now, restyled).
2. "Admin your assistant takes over": the provider's photo (**P1–P4**) in a frame of its tile colour on one side, the checklist with tile-coloured checks on the other.
3. Software list.
4. FAQ on a tinted band.
5. "Also for": three small coloured tiles linking to the other provider pages.
6. Coral closing band.

### Pricing
1. Sky header: "Pricing" and the rate line.
2. Plan cards, with the 80-hour plan highlighted (the same component as the homepage).
3. "Every plan includes" as six small cards, each with an icon in a coloured badge.
4. The cost comparison chart on a tinted band, beside a short explanation.
5. Billing questions.
6. Coral closing band.
7. No photos. The numbers are the visual.

### Security and privacy
1. Sky header.
2. The six safeguards as tinted cards.
3. Detailed sections as two-column blocks: heading on the left, text on the right. A small list of section links at the top jumps to each part.
4. "What assistants do and don't do" as a dark band.
5. Coral closing band ("Questions about security?").
6. No photos. Security stock images (padlocks, hackers) are clichés, so icons do the work.

### About
1. Sky header with a photo of a calm, organised workspace (**A1**).
2. "Why we do this": text beside the outcome photo of a support worker and participant (**O1**).
3. "How we prepare and support assistants": three numbered cards (seafoam, coral, sky) for Recruit, Train and Support.
4. The team section stays hidden until real photos are supplied. Stock people are never shown as staff.
5. Coral closing band.

### FAQ
1. Sky header with four group links (Getting started, Pricing, Security, Working together) that jump down the page.
2. Each group as its own section, alternating white and tinted, with the group heading beside its questions.
3. Coral closing band.
4. No photos.

### Contact
1. A short sky header.
2. The form in a white card. Beside it, a photo of someone on a video call at a desk, face not shown (**C1**), above "What happens next" with coral step numbers.
3. The Calendly panel styled as a card.
4. No closing band, because this page is the call to action.

### Thank you and 404
- Thank you: sky header with a large coral tick badge and two buttons. No photo.
- 404: sky header plus three tiles linking to Services, Pricing and Contact.

### Privacy, Terms and Accessibility
- A short sky header, restyled prose, and the draft notice where needed.
- A short contents list at the top on longer pages.
- No photos.

### Style guide
- Updated swatches and type samples, plus the new components: plan cards, provider tiles, task cards, chips and photo frames.

### Homepage additions
- Photos at the top of the four provider tiles (**P1–P4**).
- Optional: a "More time with participants" strip after "How it works", using the outcome photo (**O1**) beside one short line. Say if you want it.

---

## 4. Stock photos

### Photo list (9 slots)

| ID | Used on | Subject | Shape | Faces |
|---|---|---|---|---|
| P1 | Home and Services tiles, Support coordinators page | A support coordinator at a desk with a laptop, phone and planner, in natural light | 3:2 | Fine, or turned away |
| P2 | Home and Services tiles, Plan managers page | Hands sorting invoices next to a laptop showing a spreadsheet | 3:2 | None |
| P3 | Home and Services tiles, Allied health page | An occupational therapist and a client working on an activity together in a bright clinic room | 3:2 | Respectful, client active |
| P4 | Home and Services tiles, SIL page | A support worker and a participant cooking together in a home kitchen | 3:2 | Respectful, participant active |
| S1 | Services header | A small provider team around a table with laptops and coffee, in a bright Australian office | 4:3 | Fine |
| O1 | About (and the optional homepage strip) | A support worker and a participant outdoors, gardening or walking, both clearly enjoying it | 3:2 | Respectful, participant active |
| A1 | About header | A tidy desk with a laptop showing a calendar, a notebook and a headset | 4:3 | None |
| A2 | About, "How we prepare" (optional) | A notebook and laptop, someone mid-task, close crop | 16:9 | None |
| C1 | Contact | Someone on a video call at a home-office desk, seen from the side or behind | 4:5 | Not shown |

### Rules for choosing photos
- **Natural and warm:** real light and real places, with an Australian feel where possible. No staged handshakes, smiling call-centre headsets or arrows-and-graphs business clichés.
- **People with disability are shown as active and in control,** doing something alongside a worker. No "helping hands" or pity shots.
- **Stock people are never presented as the team, assistants, clients or testimonials.** The example profile card stays photo-free. This also keeps the decision not to show where assistants are based.
- **No text, logos or screens with readable data** in any image.
- **One consistent treatment:** 18px corners, similar colour temperature, and an optional offset frame in the tile colour.

### Licences
- **Free:** Unsplash and Pexels allow commercial use without attribution, but they don't guarantee model releases for people in the photos. They're fine for P2, A1, A2 and C1, which show no identifiable faces.
- **Paid stock with model releases** (for example Adobe Stock or iStock) is recommended for P3, P4 and O1, which show identifiable participants on a commercial site.
- Every photo's source, photographer, licence and link is recorded in `IMAGE-CREDITS.md`.

### How photos get chosen
1. I search for two or three candidates per slot and show them on a private comparison page, like the colour directions.
2. You pick, or send your own or paid images.
3. I download the originals into `assets/photos/` (not published), crop them, and run `npm run images`. That uses Sharp, already installed with Next.js, to create WebP files at 640, 1024 and 1600px wide in `public/images/`.
4. I add them through the `Photo` component with alt text.

### Speed
- Each photo is about 120KB or less at 1024px wide.
- Only first-screen photos load immediately (the Services and About headers). The rest load as you scroll.
- Until a photo is chosen, its space shows a plain tinted block of the exact size with no text, so pages can be built before photos arrive and nothing unfinished can go live.

---

## 5. Order of work and review points

| Step | Work | Review |
|---|---|---|
| 1 | Shared building blocks (section 2), the photo pipeline and the `Photo` component | |
| 2 | Services overview and the provider page template | **Review A:** screenshots, because this sets the pattern for the rest |
| 3 | Photo shortlist page (can run alongside steps 2–4) | **You pick the photos** |
| 4 | Pricing, Security, About, FAQ, Contact, Thank you, 404, legal pages, style guide | |
| 5 | Add the chosen photos, including the homepage tiles | **Review B:** every page at phone, tablet and desktop |
| 6 | Checks: build, zero accessibility issues, no sideways scrolling, page weight, social preview | |
| 7 | Update PLAN.md section 2, README, CONTENT-TODO.md and `IMAGE-CREDITS.md` | |

---

## 6. Decisions needed

1. **Where photos come from:** free only (Unsplash or Pexels), or paid stock for the three photos that show participants (P3, P4, O1)?
2. **People with disability in photos:** OK to show them, respectfully and active, in P3, P4 and O1? If not, those slots use workspace and team shots instead.
3. **Homepage additions:** photos at the top of the provider tiles, and the optional "More time with participants" strip?
