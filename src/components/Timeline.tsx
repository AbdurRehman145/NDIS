import type { IconPoint } from "@/content/offer";
import { OfferIcon } from "./OfferIcon";
import styles from "./Timeline.module.css";

/** A vertical list joined by a line, each step with an icon box. */
export function Timeline({ items, ordered = true }: { items: IconPoint[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List role="list" className={styles.list}>
      {items.map((item) => (
        <li key={item.title} className={styles.item}>
          <span className={styles.icon}>
            <OfferIcon name={item.icon} />
          </span>
          <div className={styles.body}>
            {item.when && <p className={styles.when}>{item.when}</p>}
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
          </div>
        </li>
      ))}
    </List>
  );
}
