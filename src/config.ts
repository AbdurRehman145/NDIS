// Site-wide settings. Everything the client still needs to confirm lives
// here, so swapping real details in is a one-file change. See CONTENT-TODO.md.

export const site = {
  /** Working name until the client confirms the real one. */
  name: "Handover",
  description:
    "Hire a trained virtual assistant for NDIS claims, rostering, case notes and intake, working in your systems during your business hours. For NDIS providers, and for disability providers on Medicaid and provincial programs in the US and Canada",
  /** Real domain goes here before launch. Used for the sitemap and social previews. */
  url: "https://www.example.com",
  email: "",
  phone: "",
  abn: "",
  hours: "Monday to Friday, during your local business hours",
  /**
   * Every "Book a free call" button reads this. Points to the contact section
   * on the homepage until the Calendly event link exists, then paste the
   * Calendly URL here (for example https://calendly.com/your-team/30min).
   */
  bookingUrl: "/#contact",
  /** Formspree (or similar) endpoint for the contact form. */
  formEndpoint: "",
  /** Set to true once a lawyer has reviewed the privacy policy and terms. */
  legalReviewed: false,
};

export const isCalendly = (url: string) => /^https:\/\/calendly\.com\//.test(url);

/** The countries the site sells to. Australia (NDIS) is the main market. */
export type RegionId = "au" | "us" | "ca";
export const regionIds: RegionId[] = ["au", "us", "ca"];

type RegionPricing = {
  /** Shown before every price, so a visitor never has to guess the currency. */
  symbol: string;
  currencyName: string;
  hourlyRate: number;
  taxNote: string;
  /** Example local hire used in the savings calculator. */
  localHire: {
    salary: number;
    min: number;
    max: number;
    /** Employer costs on top of salary, as a share of salary. */
    onCostRate: number;
    onCostLabel: string;
    /** Costs the calculator leaves out, so it stays conservative. */
    excludes: string;
  };
};

// Pricing. Every figure is a working value until the client confirms it
// (CONTENT-TODO.md). The US and Canadian rates are placeholders, roughly
// AU$15 converted, until the client sets real ones.
export const pricing = {
  regions: {
    au: {
      symbol: "AU$",
      currencyName: "Australian dollars",
      hourlyRate: 15,
      taxNote: "excluding GST",
      localHire: {
        salary: 70000,
        min: 55000,
        max: 100000,
        onCostRate: 0.12,
        onCostLabel: "superannuation",
        excludes: "leave loading, payroll tax, workers compensation, equipment and recruitment",
      },
    },
    us: {
      symbol: "US$",
      currencyName: "US dollars",
      hourlyRate: 10,
      taxNote: "plus any applicable taxes",
      localHire: {
        salary: 45000,
        min: 35000,
        max: 75000,
        onCostRate: 0.0765,
        onCostLabel: "employer Social Security and Medicare taxes",
        excludes: "health insurance, paid leave, unemployment insurance, workers' compensation, equipment and recruitment",
      },
    },
    ca: {
      symbol: "CA$",
      currencyName: "Canadian dollars",
      hourlyRate: 14,
      taxNote: "plus any applicable taxes",
      localHire: {
        salary: 50000,
        min: 40000,
        max: 80000,
        onCostRate: 0.08,
        onCostLabel: "employer CPP and EI contributions",
        excludes: "vacation pay, benefits, workers' compensation, equipment and recruitment",
      },
    },
  } satisfies Record<RegionId, RegionPricing>,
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
      covers: ["Everything in part time", "Funding claims and invoicing", "Intake and onboarding paperwork", "Report and case note formatting"],
    },
    {
      name: "Full time",
      hours: 160,
      goodFor: "Providers handing over most of their back office",
      covers: ["Everything in half time", "Rostering and timesheets", "Compliance registers and audit folders", "Most of your back office in one pair of hands"],
    },
  ],
};

/** A price with its currency prefix, for example AU$1,200. */
export const money = (n: number, region: RegionId = "au", cents = false) =>
  pricing.regions[region].symbol +
  n.toLocaleString("en-AU", {
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  });

/** Monthly cost of a local hire for the given hours, pro-rated from a full-time salary. */
export const localHireMonthly = (region: RegionId, salary: number, hours = 160) =>
  Math.round(((salary * (1 + pricing.regions[region].localHire.onCostRate)) / 12) * (hours / 160));

/** Single-page navigation, following the reference site: each link scrolls to a homepage section. */
export const nav = {
  main: [
    { href: "/#about", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/#programs", label: "Programs" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/#faq", label: "FAQ" },
  ],
  footer: [
    { href: "/#about", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/#providers", label: "Who we work with" },
    { href: "/#programs", label: "Programs we support" },
    { href: "/#how", label: "How it works" },
    { href: "/#security", label: "Security and privacy" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/#faq", label: "FAQ" },
    { href: "/#contact", label: "Contact" },
  ],
};
