import { money, pricing } from "@/config";

const rate = (r: "au" | "us" | "ca") => money(pricing.regions[r].hourlyRate, r);
import type { QA } from "./types";

export const faqGroups: { title: string; items: QA[] }[] = [
  {
    title: "Getting started",
    items: [
      {
        q: "What tasks can an assistant take on?",
        a: "Most of the admin that doesn't need a qualified practitioner: claims and invoicing, rostering, CRM updates, case note formatting, intake paperwork, inbox management and compliance registers. We agree the exact list with you before starting.",
      },
      {
        q: "Do you work with providers outside Australia?",
        a: "Yes. The NDIS is our main focus, and we also support disability and care providers in the US and Canada, funded through Medicaid, state programs or provincial programs. Your assistant is trained in your program's paperwork and works during your business hours.",
      },
      {
        q: "How long does it take to get started?",
        a: "Most providers have an assistant working within two weeks of the first call. Handover takes a few days, depending on your systems.",
      },
      {
        q: "Can we meet our assistant before they start?",
        a: "Yes. We introduce you to the assistant we've matched before they start. If they're not the right fit, we'll find another.",
      },
      {
        q: "Can we start with a small number of hours?",
        a: "Yes. Many providers start on the 40-hour plan and add hours once they see what an assistant can take on.",
      },
      {
        q: "Do we need to change our systems?",
        a: "No. Your assistant works in the software you already use, with accounts you create and control.",
      },
    ],
  },
  {
    title: "Pricing and contracts",
    items: [
      {
        q: "How much does it cost?",
        a: `Assistants are ${rate("au")} an hour in Australia (${pricing.regions.au.taxNote}), ${rate("us")} in the US and ${rate("ca")} in Canada, in monthly plans of 40, 80 or 160 hours. The pricing section above shows the plans for your country and has a savings calculator.`,
      },
      {
        q: "Are there any upfront or setup fees?",
        a: "No. There are no setup, recruitment or placement fees. You pay for your monthly plan and nothing else.",
      },
      {
        q: "Is there a lock-in contract?",
        a: "No. Plans run month to month, and you can change your hours or cancel with 30 days' notice.",
      },
      {
        q: "Can we change our hours later?",
        a: "Yes. Move between plans as your workload changes, from the start of your next month.",
      },
      {
        q: "What if our assistant isn't the right fit?",
        a: "Tell us, and we'll match and train a replacement at no cost.",
      },
    ],
  },
  {
    title: "Security and privacy",
    items: [
      {
        q: "How do you protect participant information?",
        a: "Every assistant signs an NDA before access, uses two-factor sign-in and works only inside your systems, with the access each task needs, under the privacy law that applies to you: the Australian Privacy Principles, HIPAA in the US, or PIPEDA and provincial law in Canada. You can remove access at any time.",
      },
      {
        q: "Do you sign an NDA?",
        a: "Yes. Your assistant and our company both sign a non-disclosure agreement before any access is given.",
      },
      {
        q: "Will you sign a HIPAA business associate agreement?",
        a: "Yes. For US providers covered by HIPAA, we sign a business associate agreement before your assistant has any access, and your assistant completes HIPAA training first.",
      },
      {
        q: "Do assistants contact participants?",
        a: "Only for admin you ask them to handle, such as confirming an appointment. Assistants don't provide supports or advice to participants.",
      },
      {
        q: "Can you help with our privacy obligations?",
        a: "Yes. We can give you documentation about our safeguards for your privacy assessment and policies.",
      },
    ],
  },
  {
    title: "Working together",
    items: [
      {
        q: "What hours do assistants work?",
        a: "Monday to Friday during your local business hours, whether you're in Australia, the US or Canada, on a schedule agreed with you.",
      },
      {
        q: "Will we have the same assistant every week?",
        a: "Yes. You work with one dedicated assistant, so they learn your participants' files, your systems and the way your team likes things done.",
      },
      {
        q: "How do you check the quality of the work?",
        a: "A team lead reviews each assistant's work, closely in the first month and regularly after that, and checks in with you.",
      },
      {
        q: "What happens if our assistant is sick or leaves?",
        a: "We arrange cover during leave. If your assistant moves on, we match and train a replacement at no extra cost.",
      },
      {
        q: "How will we know what has been done?",
        a: "Your assistant keeps a task log and sends a short update every week, with what is done and anything waiting on you.",
      },
    ],
  },
];

const find = (q: string) => faqGroups.flatMap((g) => g.items).find((i) => i.q === q)!;

/** The homepage carries the most asked questions now the site is a single page. */
export const homeFaqs: QA[] = [
  find("What tasks can an assistant take on?"),
  find("How much does it cost?"),
  find("Do you work with providers outside Australia?"),
  find("Are there any upfront or setup fees?"),
  find("How long does it take to get started?"),
  find("Can we start with a small number of hours?"),
  find("Is there a lock-in contract?"),
  find("How do you protect participant information?"),
  find("Will you sign a HIPAA business associate agreement?"),
  find("Will we have the same assistant every week?"),
];

export const pricingFaqs: QA[] = [
  find("Are there any upfront or setup fees?"),
  find("Is there a lock-in contract?"),
  find("Can we start with a small number of hours?"),
  find("Can we change our hours later?"),
  find("What if our assistant isn't the right fit?"),
];
