import styles from "./ChecklistGrid.module.css";

type Props = {
  items: string[];
  /** Tile colour for the markers (1 to 4). Ocean when not set. */
  tone?: 1 | 2 | 3 | 4;
  columns?: 1 | 2 | 3;
  /** Background of each row: tinted (default) or white, for use on tinted sections. */
  surface?: "band" | "card";
};

/**
 * A list of short items, each with a small marker in the provider's colour.
 * Not a tick: the tick is kept for completed tasks (the handover signature).
 */
export function ChecklistGrid({ items, tone, columns = 2, surface = "band" }: Props) {
  return (
    <ul role="list" className={styles.grid} data-tone={tone} data-cols={columns} data-surface={surface}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          <span className={styles.marker} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
