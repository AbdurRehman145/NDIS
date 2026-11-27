import { assistantHandles, staysWithTeam } from "@/content/security";
import styles from "./ScopeBand.module.css";

type Props = {
  title?: string;
  lead?: string;
};

/** The two lists on their own: what assistants handle, and what stays with the team. */
export function ScopeColumns() {
  return (
    <div className={styles.cols}>
      <div className={styles.col}>
        <h3 className={styles.colTitle}>Your assistant handles</h3>
        <ul role="list" className={styles.list}>
          {assistantHandles.map((item) => (
            <li key={item}>
              <span className={`${styles.marker} ${styles.markerDo}`} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.col}>
        <h3 className={styles.colTitle}>Stays with your team</h3>
        <ul role="list" className={styles.list}>
          {staysWithTeam.map((item) => (
            <li key={item}>
              <span className={`${styles.marker} ${styles.markerStay}`} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Dark harbour band: what assistants handle, and what stays with the provider's team. */
export function ScopeBand({
  title = "Clear about who does what",
  lead = "Assistants prepare, check and keep records. Decisions and anything that needs a qualified practitioner stay with you",
}: Props) {
  return (
    <section className={`section ${styles.band}`} aria-labelledby="scope-title">
      <div className="container">
        <div className="section-head">
          <h2 id="scope-title" className={`h2 ${styles.title}`}>
            {title}
          </h2>
          <p className={`lead ${styles.lead}`}>{lead}</p>
        </div>
        <div className={styles.cols}>
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Your assistant handles</h3>
            <ul role="list" className={styles.list}>
              {assistantHandles.map((item) => (
                <li key={item}>
                  <span className={`${styles.marker} ${styles.markerDo}`} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Stays with your team</h3>
            <ul role="list" className={styles.list}>
              {staysWithTeam.map((item) => (
                <li key={item}>
                  <span className={`${styles.marker} ${styles.markerStay}`} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
