import { HeaderShell } from "./HeaderShell";
import { Logo } from "./Logo";
import { SiteNav } from "./SiteNav";
import styles from "./Header.module.css";

/** Floating capsule navigation; open (no capsule) over the white homepage hero until the page scrolls. */
export function Header() {
  return (
    <HeaderShell className={styles.header}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <div className={`container ${styles.capsule}`}>
        <Logo tone="light" />
        <SiteNav />
      </div>
    </HeaderShell>
  );
}
