import { ClipboardCheck, GraduationCap, Search } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { PointList } from "@/components/PointList";
import { site } from "@/config";
import { reasons } from "@/content/offer";
import { pageMeta } from "@/lib/meta";
import s from "@/styles/sections.module.css";
import styles from "./About.module.css";

export const metadata = pageMeta({
  path: "/about/",
  title: "About",
  description: `${site.name} gives NDIS providers trained virtual assistants, so the people who deliver supports spend less time on paperwork`,
});

const stages = [
  {
    Icon: Search,
    title: "Recruit",
    text: "We hire for admin experience and attention to detail, check references and complete a background check",
  },
  {
    Icon: GraduationCap,
    title: "Train",
    text: "Before placement, each assistant learns NDIS pricing and claiming, record keeping, privacy and the common NDIS systems",
  },
  {
    Icon: ClipboardCheck,
    title: "Support",
    text: "A team lead supervises every assistant, reviews their work and steps in with cover during leave",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={`About ${site.name}`}
        lead="We give NDIS providers trained virtual assistants, so the people who deliver supports spend less time on paperwork"
        visual={
          <Photo id="workspace" priority frame={4} sizes="(min-width: 1200px) 560px, (min-width: 1024px) 46vw, 92vw" />
        }
      >
        <BookingButton label="Book a free 30-minute call" />
      </PageHero>

      <section className="section" aria-labelledby="why-title">
        <div className={`container ${s.split}`}>
          <div className={s.splitCopy}>
            <h2 id="why-title" className="h2">
              Why we do this
            </h2>
            <p className={s.body}>
              NDIS providers carry a heavy admin load. Claims, service agreements, rosters, case notes and compliance
              records all have to be right, most of that work can&apos;t be billed, and it usually lands on the same
              people who deliver supports.
            </p>
            <p className={s.body}>
              We take that work on properly. Every assistant is trained in how the NDIS works before they start, works
              inside your systems with access you control, and stays with you week after week so they get to know your
              practice.
            </p>
          </div>
          <Photo id="time-together" frame={2} sizes="(min-width: 1200px) 560px, (min-width: 1024px) 46vw, 92vw" />
        </div>
      </section>

      <section className={`section ${s.band}`} aria-labelledby="reasons-title">
        <div className="container">
          <div className="section-head">
            <h2 id="reasons-title" className="h2">
              Why providers work with us
            </h2>
          </div>
          <PointList items={reasons} columns={3} surface="card" />
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <h2 id="how-title" className="h2">
              How we prepare and support assistants
            </h2>
            <p className="lead">Every assistant goes through the same three stages before and after they start with you</p>
          </div>
          <ol role="list" className={styles.stages}>
            {stages.map(({ Icon, title, text }, i) => (
              <li key={title} className={styles.stage} data-tone={i + 1}>
                <span className={styles.top}>
                  <span className={styles.badge}>
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className={`${styles.number} num`} aria-hidden="true">
                    {i + 1}
                  </span>
                </span>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.text}>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand spaced />
    </>
  );
}
