import { Info } from "lucide-react";
import styles from "./Prose.module.css";

/** Long-form text: security, legal and about pages. */
export function Prose({ children }: { children: React.ReactNode }) {
  return <div className={styles.prose}>{children}</div>;
}

/** Shown on legal pages until site.legalReviewed is true, so a draft can't ship unnoticed. */
export function DraftNotice() {
  return (
    <p className={styles.notice} role="note">
      <Info size={16} strokeWidth={1.75} aria-hidden="true" />
      Draft for legal review. This wording has not been checked by a lawyer and must be reviewed before the site goes
      live.
    </p>
  );
}
