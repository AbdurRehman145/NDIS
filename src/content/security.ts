// Safeguards shown on the homepage and Security page.
// Every item must be confirmed as true by the client before launch.

export const safeguards = [
  {
    icon: "FileSignature",
    title: "NDA before access",
    text: "Signed before your assistant sees any system or record",
  },
  {
    icon: "KeyRound",
    title: "Only the access each task needs",
    text: "Accounts are created in your systems, and you can remove them at any time",
  },
  {
    icon: "Smartphone",
    title: "Two-factor sign-in",
    text: "Required on every account your assistant uses",
  },
  {
    icon: "CloudOff",
    title: "No downloads to personal devices",
    text: "Work stays inside your systems and cloud storage",
  },
  {
    icon: "UserCheck",
    title: "Background checked",
    text: "Every assistant is screened before placement",
  },
  {
    icon: "Building2",
    title: "Back office only",
    text: "Assistants handle admin and don't provide supports to participants",
  },
] as const;

/** Who does what: shown on the Services and Security pages. */
export const assistantHandles = [
  "Claims, invoicing and payment follow-up",
  "Rosters, timesheets and scheduling",
  "CRM, participant records and case note formatting",
  "Registers, screening records and audit folders",
  "Admin contact with participants and families, when you ask",
];

export const staysWithTeam = [
  "Supports, care and advice to participants",
  "Clinical and coordination content",
  "Approving payments and claim runs",
  "Reportable incident notifications to the NDIS Commission",
];
