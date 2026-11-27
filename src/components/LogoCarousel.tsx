import { softwareLogos, type SoftwareLogo } from "@/content/services";
import styles from "./LogoCarousel.module.css";

function Tile({ name, logo, height = 30, showName }: SoftwareLogo) {
  if (!logo) {
    return (
      <li className={styles.tile}>
        <span className={styles.wordmark}>{name}</span>
      </li>
    );
  }
  return (
    <li className={styles.tile}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, small brand files */}
      <img
        src={`/logos/${logo}`}
        alt={showName ? "" : name}
        className={styles.logo}
        style={{ height }}
        loading="lazy"
        decoding="async"
      />
      {showName && <span className={styles.logoName}>{name}</span>}
    </li>
  );
}

/**
 * A sliding row of software logos. It pauses on hover, and stays still (as
 * wrapped rows) when the device asks for reduced motion.
 */
export function LogoCarousel() {
  return (
    <div className={styles.viewport}>
      <div className={styles.track}>
        <ul role="list" className={styles.list} aria-label="Software our assistants are trained in">
          {softwareLogos.map((s) => (
            <Tile key={s.name} {...s} />
          ))}
        </ul>
        {/* Second copy makes the loop seamless; hidden from screen readers */}
        <ul role="list" className={`${styles.list} ${styles.copy}`} aria-hidden="true">
          {softwareLogos.map((s) => (
            <Tile key={s.name} {...s} />
          ))}
        </ul>
      </div>
    </div>
  );
}
