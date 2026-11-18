import { ShieldCheck } from "lucide-react";
import styles from "./ProfileCard.module.css";

const profile = {
  role: "NDIS admin assistant",
  handles: ["Claims and invoicing", "Rostering and timesheets", "CRM and participant records", "Case note formatting"],
  software: ["ShiftCare", "Xero", "Lumary", "Microsoft 365"],
  checks: ["Background checked", "NDA signed", "NDIS worker orientation module completed"],
  availability: "Monday to Friday, Australian business hours",
};

/** An example of the assistant a provider is matched with. No personal details. */
export function ProfileCard() {
  return (
    <article className={styles.card} aria-label="Example assistant profile">
      <header className={styles.head}>
        <h3 className={styles.role}>{profile.role}</h3>
        <span className={styles.tag}>Example profile</span>
      </header>

      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>Handles</dt>
          <dd>
            <ul role="list" className={styles.list}>
              {profile.handles.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div className={styles.row}>
          <dt>Software</dt>
          <dd>
            <ul role="list" className={styles.tags}>
              {profile.software.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div className={styles.row}>
          <dt>Checks</dt>
          <dd>
            <ul role="list" className={styles.list}>
              {profile.checks.map((c) => (
                <li key={c} className={styles.check}>
                  <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div className={styles.row}>
          <dt>Available</dt>
          <dd>{profile.availability}</dd>
        </div>
      </dl>
    </article>
  );
}
