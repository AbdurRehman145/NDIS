import Link from "next/link";
import { nav, site } from "@/config";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

const legal = [
  { href: "/privacy/", label: "Privacy policy" },
  { href: "/terms/", label: "Terms of service" },
  { href: "/accessibility/", label: "Accessibility" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo tone="light" />
          <p className={styles.blurb}>
            Trained virtual assistants for NDIS providers, and for disability providers in the US and Canada
          </p>
          {(site.email || site.phone) && (
            <ul role="list" className={styles.contact}>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              )}
              {site.phone && (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
                </li>
              )}
            </ul>
          )}
        </div>
        <FooterColumn title="Explore" links={nav.footer} wide />
        <FooterColumn title="Legal" links={legal} />
      </div>
      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {site.name}
          {site.abn && <span> · ABN {site.abn}</span>}
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  wide = false,
}: {
  title: string;
  links: { href: string; label: string }[];
  wide?: boolean;
}) {
  return (
    <div className={wide ? styles.wide : undefined}>
      <h2 className={styles.colTitle}>{title}</h2>
      <ul role="list" className={styles.list} data-wide={wide || undefined}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
