"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav } from "@/config";
import { BookingButton } from "./BookingButton";
import styles from "./SiteNav.module.css";

export function SiteNav() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);

  // Close menus after navigating
  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close the services menu on outside click or Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const current = (href: string) => (pathname === href ? "page" : undefined);
  const inServices = pathname.startsWith("/services");

  return (
    <>
      <nav aria-label="Main" className={styles.desktop}>
        <ul role="list" className={styles.links}>
          <li ref={servicesRef} className={styles.dropdown}>
            <button
              type="button"
              className={styles.link}
              data-active={inServices || undefined}
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((o) => !o)}
            >
              Services
              <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" className={styles.chevron} />
            </button>
            <div id="services-menu" className={styles.menu} data-open={servicesOpen || undefined}>
              <ul role="list">
                {nav.services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={styles.menuItem}
                      aria-current={current(item.href)}
                      onClick={() => setServicesOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
          {nav.main.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.link} aria-current={current(item.href)}>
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
        {mobileOpen ? <X size={20} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.75} aria-hidden="true" />}
      </button>

      <div id="mobile-menu" className={styles.mobilePanel} hidden={!mobileOpen}>
        <nav aria-label="Main" className="container">
          <p className={styles.mobileLabel}>Services</p>
          <ul role="list" className={styles.mobileList}>
            {nav.services.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.mobileItem}
                  aria-current={current(item.href)}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul role="list" className={`${styles.mobileList} ${styles.mobileMain}`}>
            {nav.main.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.mobileItem}
                  aria-current={current(item.href)}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <BookingButton className={styles.mobileCta} />
        </nav>
      </div>
    </>
  );
}
