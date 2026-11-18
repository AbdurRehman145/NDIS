import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BookingButton } from "@/components/BookingButton";
import { ButtonLink } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Faq, FaqSchema } from "@/components/Faq";
import { PlanCards } from "@/components/PlanCards";
import { ProfileCard } from "@/components/ProfileCard";
import { PointList } from "@/components/PointList";
import { StatStrip } from "@/components/StatStrip";
import { ProviderTiles } from "@/components/ProviderTiles";
import { Safeguards } from "@/components/Safeguards";
import { Steps } from "@/components/Steps";
import { TaskCards } from "@/components/TaskCards";
import { SoftwareList } from "@/components/SoftwareList";
import { Testimonials } from "@/components/Testimonials";
import { WeekBoard } from "@/components/WeekBoard";
import { pricing, site } from "@/config";
import { homeFaqs } from "@/content/faq";
import { commitments } from "@/content/offer";
import { homeBoard } from "@/content/services";
import { pageMeta } from "@/lib/meta";
import s from "@/styles/sections.module.css";
import styles from "./Home.module.css";

export const metadata = pageMeta({ path: "/", description: site.description });

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

export default function HomePage() {
  return (
    <>
      {/* 1. Hero, on sky */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <h1 id="hero-title" className={`${styles.heroTitle} rise`}>
              NDIS admin, <em>handled</em> by a virtual assistant trained for it
            </h1>
            <p className={`${styles.lede} rise`} style={i(1)}>
              A dedicated assistant takes on your claims, rostering, case notes and intake, working in your own systems
              during Australian business hours, so your team gets its time back for participants
            </p>
            <div className={`${styles.actions} rise`} style={i(2)}>
              <BookingButton label="Book a free 30-minute call" />
              <ButtonLink href="/pricing/#calculator" variant="ghost">
                Work out your savings
              </ButtonLink>
            </div>
          </div>
          <div className={`${styles.heroVisual} rise`} style={i(2)}>
            <WeekBoard board={homeBoard} remittance />
          </div>
        </div>
      </section>

      {/* 2. Four numbers, overlapping the hero */}
      <StatStrip />

      {/* 3. Who we work with */}
      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="section-head">
            <h2 id="who-title" className="h2">
              Who we work with
            </h2>
            <p className="lead">Each type of provider has its own paperwork, and your assistant is trained in yours</p>
          </div>
          <ProviderTiles photos />
        </div>
      </section>

      {/* 4. Tasks */}
      <section className={`section ${s.band}`} aria-labelledby="tasks-title">
        <div className="container">
          <div className="section-head">
            <h2 id="tasks-title" className="h2">
              What your assistant takes off your desk
            </h2>
            <p className="lead">We agree the exact list with you before your assistant starts</p>
          </div>
          <TaskCards />
          <SoftwareList />
        </div>
      </section>

      {/* 5. Example assistant */}
      <section className="section" aria-labelledby="assistant-title">
        <div className={`container ${s.split}`}>
          <div className={s.splitCopy}>
            <h2 id="assistant-title" className="h2">
              Every assistant is trained in NDIS admin before they start
            </h2>
            <p className={s.body}>
              We recruit for admin experience, then train each assistant in the NDIS Pricing Arrangements, claiming,
              record keeping and privacy before they&apos;re matched with a provider. A team lead reviews their work
              through the first month.
            </p>
            <p className={s.body}>
              You work with the same assistant every week, so they learn your participants&apos; files, your systems and
              the way your team likes things done. You meet them before they start.
            </p>
            <div>
              <ButtonLink href="/contact/" variant="secondary">
                Ask to see example profiles
              </ButtonLink>
            </div>
          </div>
          <ProfileCard />
        </div>
      </section>

      {/* 6. How it works */}
      <section className={`section ${s.band}`} style={{ "--ring": "var(--band)" } as React.CSSProperties} aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <h2 id="how-title" className="h2">
              How it works
            </h2>
            <p className="lead">Most providers go from the first call to a working assistant in about two weeks</p>
          </div>
          <Steps />
        </div>
      </section>

      {/* 6b. Start without the risk */}
      <section className="section" aria-labelledby="risk-title">
        <div className={`container ${s.split}`}>
          <div className={s.splitCopy}>
            <h2 id="risk-title" className="h2">
              Start without the risk
            </h2>
            <p className={s.body}>
              Trying an assistant shouldn&apos;t cost you a recruitment fee or a long contract. You pay your monthly plan
              and nothing else, and you can stop with 30 days&apos; notice.
            </p>
          </div>
          <PointList items={commitments} columns={1} />
        </div>
      </section>

      {/* 7. Security, dark harbour band */}
      <section className={`section ${styles.dark}`} aria-labelledby="security-title">
        <div className="container">
          <div className="section-head">
            <h2 id="security-title" className="h2">
              Participant information stays protected
            </h2>
            <p className="lead">Your assistant works inside your systems, with access you control</p>
          </div>
          <Safeguards tone="dark" />
          <p className={styles.darkMore}>
            <Link href="/security/" className={styles.darkLink}>
              How we protect participant information
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* 8. Pricing */}
      <section className="section" aria-labelledby="pricing-title">
        <div className="container">
          <div className="section-head">
            <h2 id="pricing-title" className="h2">
              One hourly rate, no extra fees
            </h2>
            <p className="lead">
              Recruitment, training, supervision and cover are included, and you can change your hours as your workload
              does
            </p>
          </div>
          <PlanCards />
          <div className={styles.pricingNote}>
            <p>Prices in Australian dollars, {pricing.gstNote}</p>
            <Link href="/pricing/#calculator" className="text-link">
              Work out your savings
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Testimonials (hidden until real ones exist) */}
      <Testimonials />

      {/* 10. FAQ */}
      <section className={`section ${s.band}`} aria-labelledby="faq-title">
        <div className={`container ${s.faqGrid}`}>
          <div className={s.faqHead}>
            <h2 id="faq-title" className="h2">
              Questions providers ask
            </h2>
            <Link href="/faq/" className="text-link">
              All questions
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
          <Faq items={homeFaqs} />
        </div>
        <FaqSchema items={homeFaqs} />
      </section>

      {/* 11. Closing call to action, coral */}
      <CtaBand spaced />
    </>
  );
}
