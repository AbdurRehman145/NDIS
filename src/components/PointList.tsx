import type { Point } from "@/content/offer";
import styles from "./PointList.module.css";

type Props = {
  items: Point[];
  columns?: 1 | 2 | 3;
  /** Row background: tinted (default) or white, for use on tinted sections. */
  surface?: "band" | "card";
};

/** Titled points, each with a small ocean marker. */
export function PointList({ items, columns = 2, surface = "band" }: Props) {
  return (
    <ul role="list" className={styles.list} data-cols={columns} data-surface={surface}>
      {items.map((item) => (
        <li key={item.title} className={styles.item}>
          <span className={styles.marker} aria-hidden="true" />
          <span>
            <span className={styles.title}>{item.title}</span>
            <span className={styles.text}>{item.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
