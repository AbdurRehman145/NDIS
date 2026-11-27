"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * The fixed header element. At the top of the homepage it is "open": no
 * capsule, dark links on the white hero. Once the page scrolls, and on every
 * other page, it is the dark floating capsule.
 */
export function HeaderShell({ className, children }: { className: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const open = pathname === "/" && !scrolled;

  return (
    <header className={className} data-variant={open ? "open" : "capsule"}>
      {children}
    </header>
  );
}
