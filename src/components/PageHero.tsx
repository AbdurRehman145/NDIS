import Link from "next/link";
import styles from "./PageHero.module.css";

type Props = {
  title: string;
  lead?: string;
  /** Small link above the title, for example back to Services. */
  crumb?: { href: string; label: string };
  /** Shown above the title, for example a tick badge. */
  icon?: React.ReactNode;
  /** Buttons under the lead. */
  children?: React.ReactNode;
  /** Shown under the buttons, for example jump links. */
  below?: React.ReactNode;
  /** Board or photo on the right on wide screens. */
  visual?: React.ReactNode;
  /** Less vertical space, for short pages. */
  compact?: boolean;
};

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

/** Every inner page opens with this sky band. */
export function PageHero({ title, lead, crumb, icon, children, below, visual, compact = false }: Props) {
  return (
    <section className={styles.hero} data-compact={compact || undefined} aria-labelledby="page-title">
      <div className={`container ${styles.grid}`} data-visual={visual ? "" : undefined}>
        <div className={styles.copy}>
          {icon && <div className="rise">{icon}</div>}
          {crumb && (
            <p className={`${styles.crumb} rise`}>
              <Link href={crumb.href}>{crumb.label}</Link>
            </p>
          )}
          <h1 id="page-title" className={`${styles.title} rise`} style={i(1)}>
            {title}
          </h1>
          {lead && (
            <p className={`${styles.lead} rise`} style={i(2)}>
              {lead}
            </p>
          )}
          {children && (
            <div className={`${styles.actions} rise`} style={i(3)}>
              {children}
            </div>
          )}
          {below && (
            <div className={`${styles.below} rise`} style={i(3)}>
              {below}
            </div>
          )}
        </div>
        {visual && (
          <div className={`${styles.visual} rise`} style={i(2)}>
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}

/** Pill links that jump to sections further down the page. */
export function JumpLinks({ items }: { items: { href: string; label: string }[] }) {
  return (
    <nav aria-label="On this page">
      <ul role="list" className={styles.jump}>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
