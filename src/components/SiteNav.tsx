"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/config";
import { BookingButton } from "./BookingButton";
import styles from "./SiteNav.module.css";

const ids = nav.main.map((l) => l.href.split("#")[1]);

/** Links that scroll to homepage sections. The one in view is highlighted. */
export function SiteNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Highlight the section currently in view (homepage only). Every section is
  // watched, so the highlight clears over the hero and sections not in the menu.
  useEffect(() => {
    if (pathname !== "/") {
      setActive(null);
      return;
    }
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(ids.includes(e.target.id) ? e.target.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    // A tap anywhere outside the header closes the menu, as on most phone sites
    const onPointer = (e: PointerEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest("header")) setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => (active && href.endsWith(`#${active}`) ? "true" : undefined);

  return (
    <>
      <nav aria-label="Main" className={styles.desktop}>
        <ul role="list" className={styles.links}>
          {nav.main.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.link} aria-current={isActive(item.href)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <BookingButton size="sm" />
      </nav>

      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        onClick={() => setMobileOpen((o) => !o)}
      >
        {mobileOpen ? (
          <X size={20} strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>

      <div id="mobile-menu" className={styles.mobilePanel} hidden={!mobileOpen}>
        <nav aria-label="Main">
          <ul role="list" className={styles.mobileList}>
            {nav.main.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.mobileItem}
                  aria-current={isActive(item.href)}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div onClick={() => setMobileOpen(false)}>
            <BookingButton className={styles.mobileCta} />
          </div>
        </nav>
      </div>
    </>
  );
}
