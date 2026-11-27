import type { IconPoint } from "@/content/offer";
import { OfferIcon } from "./OfferIcon";
import styles from "./IconPoints.module.css";

/** Points in an open row: a coral icon, a title and one line, split by hairlines. No boxes. */
export function IconPoints({ items }: { items: IconPoint[] }) {
  return (
    <div className={styles.wrap}>
      <ul role="list" className={styles.list}>
        {items.map((item) => (
          <li key={item.title} className={styles.item}>
            <span className={styles.icon}>
              <OfferIcon name={item.icon} size={22} />
            </span>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
