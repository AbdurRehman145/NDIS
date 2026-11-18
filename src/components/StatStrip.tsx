import { money, pricing, savingPct } from "@/config";
import styles from "./StatStrip.module.css";

/** Four numbers in a white strip that overlaps the bottom of the hero. */
export function StatStrip() {
  const stats = [
    { figure: `${savingPct}%`, label: "less than a full-time local admin hire" },
    { figure: money(pricing.hourlyRate), label: `an hour, ${pricing.gstNote}, all-inclusive` },
    { figure: "2 weeks", label: "from your first call to their first day" },
    { figure: "$0", label: "setup or recruitment fees" },
  ];
  return (
    <div className={`container ${styles.wrap}`}>
      <ul role="list" className={styles.strip}>
        {stats.map((s) => (
          <li key={s.label} className={styles.stat}>
            <span className={`${styles.figure} num`}>{s.figure}</span>
            <span className={styles.label}>{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
