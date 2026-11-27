import type { IconPoint } from "@/content/offer";
import { OfferIcon } from "./OfferIcon";
import styles from "./ServiceGrid.module.css";

/** Services on a dark band, laid out 3 + 2 + 3 on wide screens. */
export function ServiceGrid({ items }: { items: IconPoint[] }) {
  return (
    <ul role="list" className={styles.grid}>
      {items.map((s) => (
        <li key={s.title} className={styles.card}>
          <span className={styles.icon}>
            <OfferIcon name={s.icon} />
          </span>
          <h3 className={styles.title}>{s.title}</h3>
          <p className={styles.text}>{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
