import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { regions } from "@/content/regions";
import { RegionLink } from "./RegionContext";
import styles from "./Programs.module.css";

/**
 * The funding programs we support, as three ruled rows on one panel: a
 * country tile, the program and its privacy law, then what we handle. The
 * NDIS comes first with a "main focus" badge. Each pricing link switches the
 * pricing section to that country.
 */
export function Programs() {
  return (
    <div className={styles.panel}>
      {regions.map((r) => (
        <article
          key={r.id}
          className={styles.row}
          data-region={r.id}
          lang={r.lang}
          aria-labelledby={`program-${r.id}`}
        >
          <div className={styles.head}>
            <span className={styles.code} aria-hidden="true">
              {r.id.toUpperCase()}
            </span>
            <span className={styles.country}>{r.country}</span>
            {r.badge && <span className={styles.badge}>{r.badge}</span>}
          </div>

          <div className={styles.copy}>
            <h3 id={`program-${r.id}`} className={styles.title}>
              {r.title}
            </h3>
            <p className={styles.lead}>{r.lead}</p>
            <p className={styles.privacy}>
              <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>
                <span className="visually-hidden">Privacy: </span>
                {r.privacy}
              </span>
            </p>
          </div>

          <div className={styles.detail}>
            <p className={styles.listTitle}>{r.listTitle}</p>
            <ul role="list" className={styles.items}>
              {r.list.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <RegionLink region={r.id} className={`text-link ${styles.link}`}>
              {r.pricingLink}
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </RegionLink>
          </div>
        </article>
      ))}
    </div>
  );
}
