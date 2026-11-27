import { safeguards } from "@/content/security";
import { Icon } from "./Icon";
import styles from "./Safeguards.module.css";

export function Safeguards({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <ul role="list" className={styles.grid} data-tone={tone}>
      {safeguards.map((s) => (
        <li key={s.title} className={styles.item}>
          <span className={styles.icon}>
            <Icon name={s.icon} size={22} strokeWidth={1.75} />
          </span>
          <div>
            <h3 className={styles.title}>{s.title}</h3>
            <p className={styles.text}>{s.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
