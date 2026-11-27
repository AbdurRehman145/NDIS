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
  { title: "Your business hours", text: "Your assistant works Monday to Friday in your time zone, on a schedule agreed with you" },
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

/** Icon names used by the homepage sections (lucide-react). */
export type IconKey =
  | "Receipt"
  | "CalendarDays"
  | "UserPlus"
  | "FolderOpen"
  | "FileText"
  | "Inbox"
  | "ShieldCheck"
  | "Calculator"
  | "BadgeCheck"
  | "Monitor"
  | "MessageSquareText"
  | "PhoneCall"
  | "Handshake"
  | "Headset"
  | "ListChecks"
  | "CircleDollarSign"
  | "RefreshCw"
  | "CalendarRange";

export type IconPoint = Point & { icon: IconKey; when?: string };

/** Services grid on the homepage (3 + 2 + 3). */
export const services: IconPoint[] = [
  { icon: "Receipt", title: "Claims and invoicing", text: "NDIS and Medicaid claims, funder invoices, remittances and payment follow-up" },
  { icon: "CalendarDays", title: "Rostering and scheduling", text: "Rosters, shift changes, timesheets, appointments and reminders" },
  { icon: "UserPlus", title: "Intake and onboarding", text: "Referrals recorded, intake forms sent and missing paperwork chased" },
  { icon: "FolderOpen", title: "Participant records and CRM", text: "Participant files, referral stages and task lists kept current, so your team always knows what needs doing next" },
  { icon: "FileText", title: "Case notes and reports", text: "Progress notes, plan review reports and service agreements formatted in your templates, ready for sign-off" },
  { icon: "Inbox", title: "Inbox and phone", text: "Emails sorted, routine replies drafted and urgent messages flagged" },
  { icon: "ShieldCheck", title: "Compliance and audits", text: "Incident registers, screening records, policies and audit folders" },
  { icon: "Calculator", title: "Bookkeeping", text: "Reconciliations and bookkeeping in Xero, MYOB or QuickBooks" },
];

/** The four cards beside the week board in "About us". */
export const aboutPoints: IconPoint[] = [
  { icon: "BadgeCheck", title: "Program know-how", text: "Trained in NDIS, Medicaid or provincial paperwork before day one" },
  { icon: "ShieldCheck", title: "Privacy minded", text: "An NDA first, and only the access each task needs" },
  { icon: "Monitor", title: "Your systems", text: "The tools you already use, under your policies" },
  { icon: "MessageSquareText", title: "Weekly updates", text: "What's done and what's waiting on you" },
];

/** How it works, as a vertical timeline. */
export const howSteps: IconPoint[] = [
  { icon: "PhoneCall", when: "Day 1", title: "Free 30-minute call", text: "Tell us which tasks are taking your time and which systems you use. You get a cost estimate on the call" },
  { icon: "Handshake", when: "Within 2 business days", title: "Proposal and NDA", text: "A written scope, hours and price, and an NDA (plus a HIPAA business associate agreement in the US) signed before anyone sees your systems" },
  { icon: "Headset", when: "Week 2", title: "Meet your assistant", text: "We match an assistant trained for your type of practice and funding program, introduce you, and walk them through your workflows" },
  { icon: "ListChecks", when: "Every week", title: "Handover and weekly updates", text: "Your assistant starts on the agreed tasks, and you get a short update every week" },
];

/** Commitments, with icons for the "Why work with us" timeline. */
export const commitmentsWithIcons: IconPoint[] = [
  { icon: "CircleDollarSign", title: "No setup or recruitment fees", text: "You pay your monthly plan and nothing else to get started" },
  { icon: "Handshake", title: "Meet your assistant first", text: "We introduce you to the assistant we've matched before they start" },
  { icon: "RefreshCw", title: "Free replacement", text: "If your assistant isn't the right fit, we match and train another at no cost" },
  { icon: "CalendarRange", title: "Month to month", text: "No lock-in contract. Change your hours or stop with 30 days' notice" },
];
