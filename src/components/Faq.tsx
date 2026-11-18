import { Plus } from "lucide-react";
import type { QA } from "@/content/types";
import styles from "./Faq.module.css";

/** Native <details>, so it works without JavaScript and with a keyboard. */
export function Faq({ items }: { items: QA[] }) {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <details key={item.q} className={styles.item}>
          <summary className={styles.summary}>
            <span>{item.q}</span>
            <Plus size={16} strokeWidth={1.75} aria-hidden="true" className={styles.icon} />
          </summary>
          <p className={styles.answer}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** FAQPage structured data for search engines. */
export function FaqSchema({ items }: { items: QA[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
