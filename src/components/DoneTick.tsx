import { Check } from "lucide-react";
import styles from "./DoneTick.module.css";

/** The signature detail: a handover tick with a time stamp. Completed tasks only. */
export function DoneTick({ when }: { when: string }) {
  return (
    <span className={styles.tick}>
      <Check size={16} strokeWidth={1.75} aria-hidden="true" className={styles.icon} />
      <span className="num">
        Done<span aria-hidden="true"> · </span>
        <span className="visually-hidden">, </span>
        {when}
      </span>
    </span>
  );
}
