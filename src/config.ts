// Site-wide settings. Everything the client still needs to confirm lives
// here, so swapping real details in is a one-file change. See CONTENT-TODO.md.

export const site = {
  /** Working name until the client confirms the real one. */
  name: "Handover",
  description:
    "Hire a trained NDIS virtual assistant for claims, rostering, case notes and intake, working in your systems during Australian business hours, from $15 an hour with no setup fees",
  /** Real domain goes here before launch. Used for the sitemap and social previews. */
  url: "https://www.example.com",
  email: "",
  phone: "",
  abn: "",
  hours: "Monday to Friday, Australian business hours",
  /**
   * Every "Book a free call" button reads this. Points to the contact page
   * until the Calendly event link exists, then paste the Calendly URL here
   * (for example https://calendly.com/your-team/30min).
   */
  bookingUrl: "/contact/",
  /** Formspree (or similar) endpoint for the contact form. */
  formEndpoint: "",
  /** Set to true once a lawyer has reviewed the privacy policy and terms. */
  legalReviewed: false,
};

export const isCalendly = (url: string) => /^https:\/\/calendly\.com\//.test(url);

// Pricing. Figures are working values until the client confirms them.
export const pricing = {
  hourlyRate: 15,
  gstNote: "excluding GST",
  plans: [
    {
      name: "Part time",
      hours: 40,
      goodFor: "Sole practitioners and small teams with a steady admin load",
      covers: ["Inbox and email management", "Scheduling and reminders", "CRM and record updates", "A weekly update"],
    },
    {
      name: "Half time",
      hours: 80,
      goodFor: "Growing practices with daily claims, rosters and intake",
      covers: ["Everything in part time", "NDIS claims and invoicing", "Intake and onboarding paperwork", "Report and case note formatting"],
    },
    {
      name: "Full time",
      hours: 160,
      goodFor: "Providers handing over most of their back office",
      covers: ["Everything in half time", "Rostering and timesheets", "Compliance registers and audit folders", "Most of your back office in one pair of hands"],
    },
  ],
  /** Example local hire used in the cost comparison. */
  localHire: { salary: 70000, superRate: 0.12 },
};

export const money = (n: number, cents = false) =>
  n.toLocaleString("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  });

export const monthly = {
  localHire: Math.round((pricing.localHire.salary * (1 + pricing.localHire.superRate)) / 12),
  assistant: pricing.hourlyRate * 160,
};

/** Indicative saving of a full-time assistant against the example local hire. */
export const savingPct = Math.round((1 - monthly.assistant / monthly.localHire) * 100);

export const nav = {
  services: [
    { href: "/services/", label: "All services" },
    { href: "/services/support-coordinators/", label: "Support coordinators" },
    { href: "/services/plan-managers/", label: "Plan managers" },
    { href: "/services/allied-health/", label: "Allied health practices" },
    { href: "/services/sil-providers/", label: "SIL and support work providers" },
  ],
  main: [
    { href: "/pricing/", label: "Pricing" },
    { href: "/security/", label: "Security" },
    { href: "/about/", label: "About" },
    { href: "/faq/", label: "FAQ" },
  ],
};
