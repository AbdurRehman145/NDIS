import { FileSignature, KeyRound, Laptop, ShieldAlert, UserCheck, Scale } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { JumpLinks, PageHero } from "@/components/PageHero";
import { Safeguards } from "@/components/Safeguards";
import { ScopeBand } from "@/components/ScopeBand";
import { pageMeta } from "@/lib/meta";
import s from "@/styles/sections.module.css";
import styles from "./Security.module.css";

export const metadata = pageMeta({
  path: "/security/",
  title: "Security and privacy",
  description:
    "How we protect participant information when an assistant works in your systems: NDAs, least-privilege access, two-factor sign-in and background checks",
});

// Every statement here must be confirmed by the client (CONTENT-TODO.md)
const sections = [
  {
    id: "before-access",
    Icon: FileSignature,
    tone: 1,
    title: "Before your assistant has access",
    points: [
      "Your assistant and our company both sign a non-disclosure agreement before any access is given.",
      "We agree in writing which systems and records your assistant will use, and for which tasks. Nothing outside that list is touched.",
    ],
  },
  {
    id: "access",
    Icon: KeyRound,
    tone: 2,
    title: "How access works",
    points: [
      "You create the accounts in your own systems, in your assistant's name. Logins are never shared.",
      "Each account has only the access its tasks need. You can change or remove it at any time, and we ask you to remove it when work ends.",
      "Two-factor sign-in is required on every account your assistant uses.",
    ],
  },
  {
    id: "devices",
    Icon: Laptop,
    tone: 3,
    title: "Devices and storage",
    points: [
      "Work stays inside your systems and cloud storage.",
      "Participant information is never downloaded to personal devices, or copied into personal email or messaging apps.",
      "Assistants work on managed devices with screen lock, encrypted storage and up-to-date security software.",
    ],
  },
  {
    id: "people",
    Icon: UserCheck,
    tone: 4,
    title: "People",
    points: [
      "Every assistant is background checked before placement.",
      "Assistants complete confidentiality and privacy training, including the NDIS worker orientation module, before they start.",
      "A team lead supervises each assistant and reviews their work.",
    ],
  },
  {
    id: "obligations",
    Icon: Scale,
    tone: 1,
    title: "Your privacy obligations",
    points: [
      "As an NDIS provider you stay responsible for the participant information you hold, under the Privacy Act and the NDIS Practice Standards.",
      "We give you written documentation of these safeguards for your privacy assessment, policies and audits.",
    ],
  },
  {
    id: "breach",
    Icon: ShieldAlert,
    tone: 2,
    title: "If something goes wrong",
    points: [
      "If we become aware of a possible breach involving your information, we tell you straight away and help you assess it, so you can meet your obligations under the Notifiable Data Breaches scheme.",
    ],
  },
] as const;

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Security and privacy"
        lead="How we protect participant information when an assistant works in your systems"
        below={<JumpLinks items={sections.map((x) => ({ href: `#${x.id}`, label: x.title }))} />}
      />

      <section className="section" aria-labelledby="glance-title">
        <div className="container">
          <div className="section-head">
            <h2 id="glance-title" className="h2">
              Safeguards at a glance
            </h2>
          </div>
          <Safeguards />
        </div>
      </section>

      <section className={`section ${s.band}`} aria-labelledby="detail-title">
        <div className="container">
          <h2 id="detail-title" className="visually-hidden">
            The detail
          </h2>
          <div className={styles.blocks}>
            {sections.map(({ id, Icon, tone, title, points }) => (
              <article key={id} id={id} className={styles.block} aria-labelledby={`${id}-title`}>
                <div className={styles.blockHead}>
                  <span className={styles.badge} data-tone={tone}>
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 id={`${id}-title`} className={styles.blockTitle}>
                    {title}
                  </h3>
                </div>
                <ul role="list" className={styles.points}>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ScopeBand title="What assistants do and don't do" />

      <CtaBand
        spaced
        title="Questions about security?"
        text="We can walk your team or your auditor through these safeguards on a free call"
      />
    </>
  );
}
