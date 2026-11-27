import type { Board } from "./types";

export const taskGroups = [
  {
    icon: "Receipt",
    title: "Finance",
    tasks: [
      "NDIS claims and bulk uploads",
      "Invoicing and payment follow-up",
      "Remittance reconciliation",
      "Bookkeeping in Xero or MYOB",
      "Plan budget tracking",
    ],
  },
  {
    icon: "FolderOpen",
    title: "Participant admin",
    tasks: [
      "Referral intake and onboarding packs",
      "Service agreements",
      "CRM and participant record updates",
      "Plan review reminders and reports",
      "Case note formatting and filing",
    ],
  },
  {
    icon: "CalendarDays",
    title: "Operations",
    tasks: [
      "Rostering and shift changes",
      "Timesheet checks",
      "Appointment scheduling and reminders",
      "Inbox and phone message management",
      "Provider and family follow-ups",
    ],
  },
  {
    icon: "ShieldCheck",
    title: "Compliance",
    tasks: [
      "Incident and complaints registers",
      "Worker screening and training records",
      "Policy and document control",
      "Audit evidence folders",
      "Consent and document expiry tracking",
    ],
  },
] as const;

/** Systems assistants are trained in. To confirm with the client. */
export const software = [
  "ShiftCare",
  "Lumary",
  "Brevity",
  "SupportAbility",
  "Astalty",
  "Careview",
  "Xero",
  "MYOB",
  "Microsoft 365",
  "Google Workspace",
  "NDIS provider portal",
];

/**
 * The logo carousel: NDIS systems first, then US and Canadian ones, then the
 * office tools everyone uses. Each country's list is also in src/content/regions.ts.
 * `logo` is a file in public/logos/ (SVG or PNG). Without one the tile shows
 * the name. `height` balances logos by eye (default 30px): square and stacked
 * marks need more. `showName` sets the name beside a logo that is only an icon.
 * Every logo still needs the vendor's permission (CONTENT-TODO.md). The NDIS
 * provider portal is named in the section text instead: the NDIS logo can't be used.
 */
export type SoftwareLogo = { name: string; logo?: string; height?: number; showName?: boolean };

export const softwareLogos: SoftwareLogo[] = [
  { name: "ShiftCare", logo: "shiftcare.svg", height: 26 },
  { name: "Lumary", logo: "lumary.svg" },
  { name: "Brevity", logo: "brevity.png", height: 36 },
  { name: "SupportAbility", logo: "supportability.png", height: 48 },
  { name: "Astalty", logo: "astalty.svg", height: 28 },
  { name: "Careview" },
  { name: "Therap", logo: "therap.png", height: 34 },
  { name: "WellSky", logo: "wellsky.png", height: 32 },
  { name: "AxisCare", logo: "axiscare.png", height: 28 },
  { name: "HHAeXchange", logo: "hhaexchange.svg", height: 34 },
  { name: "Sandata", logo: "sandata.svg", height: 30 },
  { name: "CentralReach", logo: "centralreach.svg", height: 24 },
  { name: "AlayaCare", logo: "alayacare.svg", height: 34 },
  { name: "ShareVision", logo: "sharevision.png", height: 28 },
  { name: "Jane", logo: "jane.svg", height: 40 },
  { name: "Xero", logo: "xero.svg", height: 44 },
  { name: "MYOB", logo: "myob.svg", height: 30 },
  { name: "QuickBooks", logo: "quickbooks.svg", height: 22 },
  { name: "Microsoft 365", logo: "microsoft-365.svg", height: 32, showName: true },
  { name: "Google Workspace", logo: "google-workspace.svg", height: 22 },
];

/** The homepage hero board. Row 1 matches the remittance beside it. */
export const homeBoard: Board = {
  practice: "Support coordination practice",
  done: 12,
  total: 15,
  rows: [
    { task: "Claims batch submitted", meta: "14 invoices · $8,412.60", status: { kind: "done", when: "Mon 4:15 pm" } },
    { task: "Case notes filed", meta: "6 participants", status: { kind: "done", when: "Tue 9:40 am" } },
    { task: "Intake pack sent", meta: "New referral, J.M.", status: { kind: "done", when: "Tue 11:05 am" } },
    { task: "Plan review report drafted", meta: "A.K. · due Friday", status: { kind: "progress" } },
    { task: "Provider follow-ups", meta: "OT and physio quotes", status: { kind: "next", when: "Thu" } },
  ],
};

export const remittance = {
  batch: "0412",
  invoices: 14,
  amount: "$8,412.60",
};
