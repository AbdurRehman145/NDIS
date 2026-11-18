import { software } from "@/content/services";
import styles from "./SoftwareList.module.css";

/** The systems assistants are trained in, as small tags. */
export function SoftwareList({ label = "Trained in the systems you already use" }: { label?: string }) {
  return (
    <div className={styles.software}>
      <p className={styles.label}>{label}</p>
      <ul role="list" className={styles.tags}>
        {software.map((s) => (
          <li key={s} className={styles.tag}>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
