import { CalendlyInline } from "@/components/CalendlyInline";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { site } from "@/config";
import { pageMeta } from "@/lib/meta";
import styles from "./Contact.module.css";

export const metadata = pageMeta({
  path: "/contact/",
  title: "Book a free call",
  description: "Tell us about your NDIS admin and book a free 30-minute call to see what an assistant could take on",
});

const next = [
  { title: "We reply within one business day", text: "With a few times for a call, or a booking link" },
  { title: "Free 30-minute call", text: "We map your tasks and systems, and give you a cost estimate on the call" },
  { title: "Written proposal", text: "Scope, hours and price in writing, with an NDA ready to sign and no obligation" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Free consultation"
        title="Book a free call"
        lead="Tell us about your admin, and we'll arrange a free 30-minute call at a time that suits you, with no obligation to go ahead"
      />

      <section className="section">
        <div className={`container ${styles.grid}`}>
          <div className={styles.main}>
            <CalendlyInline />
            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>Send us a message</h2>
              <ContactForm />
            </div>
          </div>

          <aside className={styles.aside} aria-labelledby="next-title">
            <Photo id="headset" ratio="16 / 10" sizes="(min-width: 960px) 360px, 92vw" className={styles.photo} />
            <div className={styles.asideBody}>
              <h2 id="next-title" className={styles.asideTitle}>
                What happens next
              </h2>
              <ol role="list" className={styles.next}>
                {next.map((step, i) => (
                  <li key={step.title}>
                    <span className={`${styles.number} num`} aria-hidden="true">
                      {i + 1}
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
          </aside>
        </div>
      </section>
    </>
  );
}
