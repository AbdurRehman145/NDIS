import { clients } from "@/content/clients";
import styles from "./ClientLogos.module.css";

/** "Trusted by" strip of client logos. Real clients only; renders nothing while the list is empty. */
export function ClientLogos() {
  if (clients.length === 0) return null;

  return (
    <div className={styles.wrap}>
      <p className={styles.title}>Trusted by providers who hand over their admin</p>
      <ul role="list" className={styles.list}>
        {clients.map((c) => (
          <li key={c.name}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, small brand files */}
            <img src={`/clients/${c.logo}`} alt={c.name} className={styles.logo} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </div>
  );
}
