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
