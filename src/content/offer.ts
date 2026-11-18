// Offer content adapted from the reference sites into our own words.
// Every promise here must be confirmed by the client (CONTENT-TODO.md).

export type Point = { title: string; text: string };

/** Roles an assistant fills (Services). */
export const roles: Point[] = [
  { title: "NDIS claims and invoicing assistant", text: "Bulk claims, invoices, remittances and payment follow-up" },
  { title: "Rostering coordinator", text: "Rosters, shift changes, timesheets and worker availability" },
  { title: "Intake and onboarding assistant", text: "Referrals, intake forms, service agreements and missing paperwork" },
  { title: "Support coordination assistant", text: "Meeting bookings, provider follow-ups and plan review paperwork" },
  { title: "Plan management processor", text: "Invoice checks, payment requests and participant budget statements" },
  { title: "Records and CRM assistant", text: "Participant files, referral stages and task lists kept current" },
  { title: "Compliance and audit assistant", text: "Registers, screening records, policy control and audit folders" },
  { title: "NDIS bookkeeper", text: "Reconciliations and bookkeeping in Xero or MYOB" },
  { title: "Inbox and reception assistant", text: "Email, phone messages, appointment reminders and routine replies" },
];

/** Risk-reversal commitments (Home). */
export const commitments: Point[] = [
  { title: "No setup or recruitment fees", text: "You pay your monthly plan and nothing else to get started" },
  { title: "Meet your assistant first", text: "We introduce you to the assistant we've matched before they start" },
  { title: "Free replacement", text: "If your assistant isn't the right fit, we match and train another at no cost" },
  { title: "Month to month", text: "No lock-in contract. Change your hours or stop with 30 days' notice" },
];

/** Why providers work with us (About). */
export const reasons: Point[] = [
  { title: "NDIS know-how", text: "Assistants are trained in NDIS pricing, claiming and record keeping before they start" },
  { title: "Your systems, your rules", text: "Work happens in the tools you already use, under your own policies and approvals" },
  { title: "Clear weekly updates", text: "You see what's done, what's in progress and what's waiting on you" },
  { title: "Flexible hours", text: "Start with 40 hours a month and change your plan as your workload does" },
  { title: "Privacy minded", text: "An NDA before any access, and only the access each task needs" },
  { title: "Australian business hours", text: "Your assistant works Monday to Friday on a schedule agreed with you" },
];

/** What the hourly rate includes (Pricing). */
export const included = [
  "Recruitment, reference and background checks",
  "Training in NDIS admin before they start",
  "Handover of your systems and workflows",
  "Work in your own systems, under your policies",
  "A team lead who checks the work",
  "Cover when your assistant is on leave",
  "A replacement at no cost if it's not the right fit",
  "Time tracking and a short weekly update",
];

/** Costs a provider avoids compared with hiring locally (Pricing). */
export const avoided = [
  "Recruitment and agency fees",
  "Superannuation, leave and leave loading",
  "Payroll tax and workers compensation",
  "A desk, computer and equipment",
  "Paying for quiet weeks",
];
