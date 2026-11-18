import { taskGroups } from "@/content/services";
import { Icon } from "./Icon";
import styles from "./TaskCards.module.css";

/** Task groups as white cards with colour-coded icon badges. */
export function TaskCards() {
  return (
    <ul role="list" className={styles.cards}>
      {taskGroups.map((group, i) => (
        <li key={group.title} className={styles.card} data-tone={i + 1}>
          <span className={styles.badge}>
            <Icon name={group.icon} size={20} strokeWidth={1.75} />
          </span>
          <h3 className={styles.title}>{group.title}</h3>
          <ul role="list" className={styles.tasks}>
            {group.tasks.map((t) => (
              <li key={t}>
                <span className={styles.marker} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
