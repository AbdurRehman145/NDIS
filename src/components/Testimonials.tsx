import { testimonials } from "@/content/testimonials";
import styles from "./Testimonials.module.css";

/** Real testimonials only. Renders nothing while the list is empty. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  const [lead, ...rest] = testimonials;

  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-head">
          <h2 id="testimonials-title" className="h2">
            What providers say
          </h2>
        </div>
        <div className={styles.grid}>
          <figure className={`${styles.quote} ${styles.lead}`}>
            <blockquote>{lead.quote}</blockquote>
            <figcaption>
              <span className={styles.name}>{lead.name}</span>
              <span className={styles.role}>
                {lead.role}, {lead.business}
              </span>
            </figcaption>
          </figure>
          {rest.slice(0, 2).map((t) => (
            <figure key={t.name} className={styles.quote}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className={styles.name}>{t.name}</span>
                <span className={styles.role}>
                  {t.role}, {t.business}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
