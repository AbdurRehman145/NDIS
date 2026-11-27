import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CalendlyInline } from "@/components/CalendlyInline";
import { ClientLogos } from "@/components/ClientLogos";
import { ContactForm } from "@/components/ContactForm";
import { Faq, FaqSchema } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { IconPoints } from "@/components/IconPoints";
import { LogoCarousel } from "@/components/LogoCarousel";
import { Photo } from "@/components/Photo";
import { Pricing } from "@/components/Pricing";
import { Programs } from "@/components/Programs";
import { ProviderTabs } from "@/components/ProviderTabs";
import { RegionProvider } from "@/components/RegionContext";
import { Safeguards } from "@/components/Safeguards";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Testimonials } from "@/components/Testimonials";
import { Timeline } from "@/components/Timeline";
import { site } from "@/config";
import { homeFaqs } from "@/content/faq";
import { aboutPoints, howSteps, services } from "@/content/offer";
import { pageMeta } from "@/lib/meta";
import styles from "./Home.module.css";

export const metadata = pageMeta({ path: "/", description: site.description });

// Commitments, each led by its figure. To confirm with the client (CONTENT-TODO.md).
const callSteps = [
  { title: "We reply within one business day", text: "With a few times for a call, or a booking link" },
  { title: "Free 30-minute call", text: "We map your tasks and systems, and give you a cost estimate on the call" },
  { title: "Written proposal", text: "Scope, hours and price in writing, with an NDA ready to sign and no obligation" },
];

// Section order: promise (hero), why it works (about), the offer (services,
// software), fit (provider types, then funding programs and countries),
// getting started (how it works, security), cost (pricing), questions (FAQ)
// and the close (contact). NDIS first; the US and Canada are covered in
// Programs and Pricing.
export default function HomePage() {
  return (
    <RegionProvider>
      {/* 1. Hero: copy on white, a harbour panel on the right, photo collage across both */}
      <Hero />

      {/* 2. About: heading and intro side by side, four open points below, client logos once supplied */}
      <section id="about" className="section surface-light" aria-labelledby="about-title">
        <div className="container">
          <div className={styles.aboutHead}>
            <h2 id="about-title" className={`h2 ${styles.aboutTitle}`}>
              Admin help that works the way your team does
            </h2>
            <div className={styles.aboutIntro}>
              <p className="lead">A dedicated assistant who knows your paperwork and works inside your systems</p>
              <Link href="/#how" className="text-link">
                See how it works
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <IconPoints items={aboutPoints} />
          <ClientLogos />
        </div>
      </section>

      {/* 3. Services: dark band, 3 + 2 + 3 grid */}
      <section id="services" className="section surface-dark" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head" data-align="center">
            <h2 id="services-title" className="h2">
              Hand over the admin that fills your week
            </h2>
            <p className="lead">Pick the tasks you want off your plate</p>
          </div>
          <ServiceGrid items={services} />
        </div>
      </section>

      {/* 4. Software: a sliding row of logos */}
      <section id="software" className="section surface-light" aria-labelledby="software-title">
        <div className="container">
          <div className="section-head" data-align="center">
            <h2 id="software-title" className="h2">
              Trained in the systems you already use
            </h2>
            <p className="lead">No new tools for your team to learn</p>
          </div>
        </div>
        <LogoCarousel />
      </section>

      {/* 5. Provider types as tabs, with the admin each one hands over */}
      <section id="providers" className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="section-head">
            <h2 id="who-title" className="h2">
              Built for every kind of provider
            </h2>
            <p className="lead">Your assistant is trained in your kind of paperwork</p>
          </div>
          <ProviderTabs />
        </div>
      </section>

      {/* 6. Programs: one ruled row per country, the NDIS first */}
      <section id="programs" className="section surface-light" aria-labelledby="programs-title">
        <div className="container">
          <div className="section-head">
            <h2 id="programs-title" className="h2">
              Trained in the program that funds your work
            </h2>
            <p className="lead">The NDIS is our focus, with US and Canadian programs covered too</p>
          </div>
          <Programs />
        </div>
      </section>

      {/* 7. How it works: photo beside a timeline */}
      <section id="how" className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head" data-align="center">
            <h2 id="how-title" className="h2">
              From first call to first day in about two weeks
            </h2>
            <p className="lead">Four steps from first call to handover</p>
          </div>
          <div className={styles.howGrid}>
            <Photo id="headset" ratio="4 / 5" sizes="(min-width: 1024px) 480px, 92vw" className={styles.howPhoto} />
            <Timeline items={howSteps} />
          </div>
        </div>
      </section>

      {/* 8. Security: heading left, six safeguard cards right */}
      <section id="security" className="section surface-light" aria-labelledby="security-title">
        <div className={`container ${styles.securityGrid}`}>
          <div className={styles.securityCopy}>
            <h2 id="security-title" className="h2">
              Participant information stays protected
            </h2>
            <p className="lead">Access you control, under the privacy law that applies to you</p>
          </div>
          <Safeguards />
        </div>
      </section>

      {/* 9. Pricing: country switcher, plans and the savings calculator */}
      <section id="pricing" className="section" aria-labelledby="pricing-title">
        <div className="container">
          <Pricing />
        </div>
      </section>

      {/* 10. FAQ beside a photo */}
      <section id="faq" className="section surface-light" aria-labelledby="faq-title">
        <div className={`container ${styles.faqGrid}`}>
          <div className={styles.faqCopy}>
            <div className="section-head" style={{ marginBottom: "var(--s-8)" }}>
              <h2 id="faq-title" className="h2">
                Questions providers ask
              </h2>
              <p className="lead">Quick answers before you book a call</p>
            </div>
            <Faq items={homeFaqs} />
          </div>
          <Photo id="time-together" ratio="4 / 5" sizes="(min-width: 1024px) 460px, 92vw" className={styles.faqPhoto} />
        </div>
        <FaqSchema items={homeFaqs} />
      </section>

      {/* 11. Testimonials (hidden until real ones exist) */}
      <Testimonials />

      {/* 12. Contact: the closing call to action and the form together */}
      <section id="contact" className="section" aria-labelledby="contact-title">
        <div className={`container ${styles.contactGrid}`}>
          <div className={styles.contactCopy}>
            <div className="section-head" style={{ marginBottom: "var(--s-8)" }}>
              <h2 id="contact-title" className="h2">
                Ready to hand over your admin?
              </h2>
              <p className="lead">Tell us what you need, and we&apos;ll set up a free 30-minute call</p>
            </div>
            <div className={styles.callSteps}>
              <p className={styles.listTitle}>What happens next</p>
              <ol role="list" className={styles.stepList}>
                {callSteps.map((step, n) => (
                  <li key={step.title}>
                    <span className={`${styles.stepNumber} num`} aria-hidden="true">
                      {n + 1}
                    </span>
                    <div>
                      <p className={styles.stepTitle}>{step.title}</p>
                      <p className={styles.stepText}>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <dl className={styles.details}>
                <div>
                  <dt>Hours</dt>
                  <dd>{site.hours}</dd>
                </div>
                {site.email && (
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${site.email}`}>{site.email}</a>
                    </dd>
                  </div>
                )}
                {site.phone && (
                  <div>
                    <dt>Phone</dt>
                    <dd>
                      <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
          <div className={styles.formCol}>
            <CalendlyInline />
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Send us a message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </RegionProvider>
  );
}
