import { ArrowRight, ClipboardList, HeartPulse, House, Route } from "lucide-react";
import Link from "next/link";
import { providers } from "@/content/providers";
import { Photo } from "./Photo";
import styles from "./ProviderTiles.module.css";

const icons: Record<string, typeof Route> = {
  "support-coordinators": Route,
  "plan-managers": ClipboardList,
  "allied-health": HeartPulse,
  "sil-providers": House,
};

type Props = {
  /** Show each provider type's photo at the top of its tile. */
  photos?: boolean;
  /** Leave one provider type out, for "Also for" on its own page. */
  exclude?: string;
  /** Small tiles without the summary. */
  compact?: boolean;
};

/** The provider types as colour-coded tiles, each linking to its page. */
export function ProviderTiles({ photos = false, exclude, compact = false }: Props) {
  const list = providers.filter((p) => p.slug !== exclude);
  return (
    <ul role="list" className={styles.tiles} data-compact={compact || undefined}>
      {list.map((p) => {
        const Icon = icons[p.slug] ?? Route;
        return (
          <li key={p.slug}>
            <Link href={`/services/${p.slug}/`} className={styles.tile} data-tone={p.tone} data-photo={photos || undefined}>
              {photos && (
                <Photo
                  id={p.photo}
                  ratio="16 / 9"
                  sizes="(min-width: 1200px) 560px, (min-width: 720px) 46vw, 92vw"
                  className={styles.photo}
                />
              )}
              <span className={styles.body}>
                <span className={styles.icon}>
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className={styles.name}>{p.name}</span>
                {!compact && <span className={styles.summary}>{p.summary}</span>}
                <span className={styles.more}>
                  {compact ? "See the page" : "See what we cover"}
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** A quiet row of links to the other provider pages, each with its category dot. */
export function ProviderLinks({ exclude }: { exclude?: string }) {
  return (
    <ul role="list" className={styles.links}>
      {providers
        .filter((p) => p.slug !== exclude)
        .map((p) => (
          <li key={p.slug}>
            <Link href={`/services/${p.slug}/`} className={styles.link} data-tone={p.tone}>
              <span className={styles.dot} aria-hidden="true" />
              {p.name}
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" className={styles.linkArrow} />
            </Link>
          </li>
        ))}
    </ul>
  );
}
