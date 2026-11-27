import type { RegionId } from "@/config";

// The funding programs we support in each country, shown as cards in the
// Programs section: the NDIS as the large featured card, the US and Canada
// below it. Every program name, task and privacy commitment here must be
// confirmed by the client (CONTENT-TODO.md).

export type Region = {
  id: RegionId;
  /** Country name, used on the cards, the pricing switcher and the contact form. */
  country: string;
  /** Language tag for the card, so each country's spelling is read correctly. */
  lang: string;
  /** Badge on the card, for the main market only. */
  badge?: string;
  /** The program, as the card title. */
  title: string;
  lead: string;
  /** The one list each card shows, and its label. */
  listTitle: string;
  list: string[];
  privacy: string;
  /** Link text that switches the pricing section to this country. */
  pricingLink: string;
  /** What a provider avoids paying, compared with a local hire (pricing calculator). */
  avoided: string[];
};

export const regions: Region[] = [
  {
    id: "au",
    country: "Australia",
    lang: "en-AU",
    badge: "Our main focus",
    title: "National Disability Insurance Scheme",
    lead: "Trained in NDIS pricing, claiming and record keeping, for registered and unregistered providers",
    listTitle: "Admin your assistant takes on",
    list: [
      "Bulk payment requests in the NDIS provider portal",
      "Invoices checked against the NDIS price limits",
      "Service agreements and plan review reports",
      "Rosters, timesheets and shift notes",
      "Incident and complaints registers",
      "Evidence folders for your NDIS audit",
    ],
    privacy: "Australian Privacy Principles, under the Privacy Act 1988",
    pricingLink: "See Australian pricing",
    avoided: [
      "Recruitment and agency fees",
      "Superannuation, leave and leave loading",
      "Payroll tax and workers compensation",
      "A desk, computer and equipment",
      "Paying for quiet weeks",
    ],
  },
  {
    id: "us",
    country: "United States",
    lang: "en-US",
    title: "Medicaid and state programs",
    lead: "Medicaid billing, authorizations and EVV paperwork for HCBS agencies",
    listTitle: "Programs we support",
    list: [
      "Medicaid HCBS waivers",
      "State developmental disability (IDD) programs",
      "Self-directed services and fiscal intermediaries",
      "Medicaid-funded ABA and therapy",
    ],
    privacy: "HIPAA, with a business associate agreement signed before any access",
    pricingLink: "See US pricing",
    avoided: [
      "Recruitment and agency fees",
      "Employer payroll taxes and unemployment insurance",
      "Health insurance and paid time off",
      "Workers' compensation insurance",
      "A desk, computer and equipment",
      "Paying for quiet weeks",
    ],
  },
  {
    id: "ca",
    country: "Canada",
    lang: "en-CA",
    title: "Provincial disability programs",
    lead: "Funding claims, intake and incident paperwork for your province's programs",
    listTitle: "Programs we support",
    list: [
      "Ontario Passport and the Ontario Autism Program",
      "Community Living BC",
      "Alberta PDD and FSCD",
      "Other provincial disability and home care programs",
    ],
    privacy: "PIPEDA and provincial health privacy laws, such as Ontario's PHIPA",
    pricingLink: "See Canadian pricing",
    avoided: [
      "Recruitment and agency fees",
      "CPP and EI contributions",
      "Vacation pay, statutory holidays and benefits",
      "Workers' compensation premiums",
      "A desk, computer and equipment",
      "Paying for quiet weeks",
    ],
  },
];

export const getRegion = (id: RegionId) => regions.find((r) => r.id === id)!;
