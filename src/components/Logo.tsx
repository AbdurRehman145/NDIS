import Link from "next/link";
import { site } from "@/config";
import styles from "./Logo.module.css";

/** Wordmark plus a flat mark: a tick in a rounded square, echoing the handover tick. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className={styles.logo} data-tone={tone} aria-label={`${site.name} home`}>
      <svg className={styles.mark} viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
        <rect width="28" height="28" rx="8" />
        <path d="M8.5 14.5l3.5 3.5L19.5 10" />
      </svg>
      <span className={styles.word}>{site.name}</span>
    </Link>
  );
}
