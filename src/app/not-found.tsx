import { ArrowRight, CircleHelp, Compass, PhoneCall } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/meta";
import styles from "./NotFound.module.css";

export const metadata = pageMeta({
  path: "/404/",
  title: "Page not found",
  description: "This page doesn't exist",
  noindex: true,
});

const links = [
  { href: "/services/", label: "Services", text: "What an assistant can take on", Icon: Compass },
  { href: "/faq/", label: "FAQ", text: "Answers to common questions", Icon: CircleHelp },
  { href: "/contact/", label: "Contact", text: "Book a free 30-minute call", Icon: PhoneCall },
];

export default function NotFound() {
  return (
    <>
      <PageHero compact title="Page not found" lead="The page may have moved, or the link may be mistyped" />
      <section className="section">
        <ul role="list" className={`container ${styles.links}`}>
          {links.map(({ href, label, text, Icon }, i) => (
            <li key={href}>
              <Link href={href} className={styles.tile} data-tone={i + 1}>
                <span className={styles.badge}>
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className={styles.label}>{label}</span>
                <span className={styles.text}>{text}</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" className={styles.arrow} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
