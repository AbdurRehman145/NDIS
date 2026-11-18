import type { PhotoId } from "@/components/Photo";
import type { Board, QA } from "./types";

export type Provider = {
  slug: string;
  name: string;
  /** Tile colour used for this provider type everywhere (1 seafoam, 2 coral, 3 sky, 4 butter). */
  tone: 1 | 2 | 3 | 4;
  photo: PhotoId;
  /** One line on the admin that weighs on this provider type. */
  summary: string;
  title: string;
  lead: string;
  tasks: string[];
  board: Board;
  faqs: QA[];
};

export const providers: Provider[] = [
  {
    slug: "support-coordinators",
    tone: 1,
    photo: "support-coordinator",
    name: "Support coordinators",
    summary: "Service agreements, meeting bookings, progress notes and provider follow-ups",
    title: "NDIS admin for support coordinators",
    lead: "Your assistant handles service agreements, bookings, progress notes and provider follow-ups, so your billable hours go to participants",
    tasks: [
      "Service agreements and onboarding packs",
      "Booking meetings with participants, families and providers",
      "Formatting progress notes and plan review reports",
      "Chasing quotes, reports and invoices from providers",
      "Keeping your CRM and participant files current",
      "Claiming coordination hours and tracking budgets",
    ],
    board: {
      practice: "Support coordination practice",
      done: 9,
      total: 11,
      rows: [
        { task: "Service agreement prepared", meta: "New participant, R.T.", status: { kind: "done", when: "Mon 10:20 am" } },
        { task: "OT meeting booked", meta: "A.K. · Wed 2:00 pm", status: { kind: "done", when: "Mon 3:45 pm" } },
        { task: "Progress notes formatted", meta: "11 participants", status: { kind: "done", when: "Tue 9:40 am" } },
        { task: "Plan review report drafted", meta: "L.W. · due Friday", status: { kind: "progress" } },
      ],
    },
    faqs: [
      {
        q: "Can an assistant draft plan review reports?",
        a: "Yes. Your assistant assembles the report from your notes and records in your template, ready for you to review and sign off. The coordinator stays responsible for the content.",
      },
      {
        q: "Will our assistant contact participants?",
        a: "Only if you ask them to, and only for admin such as confirming a meeting time. Coordination itself stays with your team.",
      },
      {
        q: "Do you work with our CRM?",
        a: "Most likely. Assistants are trained in the common NDIS systems, and they learn your setup during handover.",
      },
    ],
  },
  {
    slug: "plan-managers",
    tone: 2,
    photo: "plan-manager",
    name: "Plan managers",
    summary: "Invoice processing, claims, remittances and budget statements",
    title: "NDIS admin for plan managers",
    lead: "Your assistant processes invoices, submits claims and answers provider queries, so you can take on more participants without growing your back office",
    tasks: [
      "Invoice intake, checking and data entry",
      "Payment requests through the NDIS provider portal",
      "Remittance reconciliation and payment follow-up",
      "Monthly budget statements for participants",
      "Provider and participant enquiries by email",
      "Duplicate and over-budget invoice checks",
    ],
    board: {
      practice: "Plan management team",
      done: 7,
      total: 9,
      rows: [
        { task: "Invoices processed", meta: "86 invoices · 41 participants", status: { kind: "done", when: "Mon 5:10 pm" } },
        { task: "Payment requests submitted", meta: "$27,904.15", status: { kind: "done", when: "Tue 9:40 am" } },
        { task: "Budget statements sent", meta: "41 participants", status: { kind: "done", when: "Tue 2:30 pm" } },
        { task: "Provider queries answered", meta: "7 open", status: { kind: "progress" } },
      ],
    },
    faqs: [
      {
        q: "Can an assistant process invoices in our plan management software?",
        a: "Yes. Assistants work in your own systems with the access you give them, and follow your checking rules before anything is paid.",
      },
      {
        q: "Who approves payments?",
        a: "You do. Assistants prepare and check, and your team keeps approval of every payment run.",
      },
      {
        q: "Can you handle busy periods?",
        a: "Yes. You can move to a larger plan for busy months and scale back afterwards.",
      },
    ],
  },
  {
    slug: "allied-health",
    tone: 3,
    photo: "allied-health",
    name: "Allied health practices",
    summary: "Scheduling, NDIS invoicing, report formatting and intake paperwork",
    title: "NDIS admin for allied health practices",
    lead: "Your assistant books sessions, sends NDIS invoices and formats reports, so your clinicians spend their day with clients instead of paperwork",
    tasks: [
      "Appointment booking, reminders and cancellations",
      "NDIS invoicing against the right support items",
      "Formatting assessment and progress reports",
      "Intake forms, consent and referral paperwork",
      "Waitlist management",
      "Practice software and inbox upkeep",
    ],
    board: {
      practice: "Occupational therapy practice",
      done: 10,
      total: 12,
      rows: [
        { task: "Appointments confirmed", meta: "32 sessions this week", status: { kind: "done", when: "Mon 9:15 am" } },
        { task: "NDIS invoices sent", meta: "28 invoices · $5,816.40", status: { kind: "done", when: "Tue 9:40 am" } },
        { task: "Progress report formatted", meta: "OT report for S.P.", status: { kind: "done", when: "Wed 11:30 am" } },
        { task: "Intake forms chased", meta: "3 new referrals", status: { kind: "progress" } },
      ],
    },
    faqs: [
      {
        q: "Which practice software do you know?",
        a: "Assistants are trained in common practice and NDIS systems, and they learn your setup during handover. Tell us what you use on the first call.",
      },
      {
        q: "Can an assistant format clinical reports?",
        a: "Yes, for layout and consistency. Clinical content and sign-off stay with your clinicians.",
      },
      {
        q: "Can we start with just a few hours?",
        a: "Yes. The smallest plan is 40 hours a month, which suits many sole practitioners.",
      },
    ],
  },
  {
    slug: "sil-providers",
    tone: 4,
    photo: "support-work",
    name: "SIL and support work providers",
    summary: "Rosters, timesheets, shift notes, incident logs and claims",
    title: "NDIS admin for SIL and support work providers",
    lead: "Your assistant manages rosters, checks timesheets and prepares claims, so your coordinators can focus on houses, workers and participants",
    tasks: [
      "Rosters, shift swaps and last-minute changes",
      "Timesheet checks against rostered shifts",
      "Shift notes and incident report filing",
      "Claims preparation and payment reconciliation",
      "Worker screening and training record tracking",
      "Onboarding paperwork for new workers",
    ],
    board: {
      practice: "Supported independent living provider",
      done: 14,
      total: 17,
      rows: [
        { task: "Next week's roster published", meta: "3 houses · 24 workers", status: { kind: "done", when: "Mon 4:00 pm" } },
        { task: "Timesheets checked", meta: "212 shifts", status: { kind: "done", when: "Tue 9:40 am" } },
        { task: "Shift notes filed", meta: "3 houses", status: { kind: "done", when: "Tue 1:15 pm" } },
        { task: "Claims batch prepared", meta: "$41,260.80", status: { kind: "progress" } },
      ],
    },
    faqs: [
      {
        q: "Can an assistant manage our roster?",
        a: "Yes, in your rostering system. They make the changes you approve and keep workers informed.",
      },
      {
        q: "Do assistants handle incidents?",
        a: "They file and track incident reports in your system. Decisions and reportable incident notifications stay with your team.",
      },
      {
        q: "Can you track worker screening expiry?",
        a: "Yes. Your assistant keeps your screening and training register up to date and flags expiries ahead of time.",
      },
    ],
  },
];

export const getProvider = (slug: string) => providers.find((p) => p.slug === slug);
