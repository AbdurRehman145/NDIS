"use client";

import { useRef, useState } from "react";
import { isCalendly, site } from "@/config";
import { buttonClass } from "./Button";
import { loadCalendly } from "./calendly";
import styles from "./CalendlyInline.module.css";

/**
 * Calendly's inline calendar for the Contact page. Renders nothing until
 * site.bookingUrl is a Calendly link, and loads Calendly only on click.
 */
export function CalendlyInline() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "shown" | "error">("idle");

  if (!isCalendly(site.bookingUrl)) return null;

  async function show() {
    setState("loading");
    try {
      const calendly = await loadCalendly();
      if (ref.current) calendly.initInlineWidget({ url: site.bookingUrl, parentElement: ref.current });
      setState("shown");
    } catch {
      setState("error");
    }
  }

  return (
    <div className={styles.panel}>
      {state !== "shown" && (
        <div className={styles.intro}>
          <h2 className={styles.title}>Pick a time for your free call</h2>
          <p className={styles.text}>Opens our booking calendar, provided by Calendly</p>
          <button type="button" className={buttonClass("secondary", "md")} onClick={show} disabled={state === "loading"}>
            {state === "loading" ? "Loading times" : "Show available times"}
          </button>
          {state === "error" && (
            <p className={styles.text}>
              The calendar didn&apos;t load. <a href={site.bookingUrl}>Open it on Calendly</a>
            </p>
          )}
        </div>
      )}
      <div ref={ref} className={styles.widget} data-shown={state === "shown" || undefined} />
    </div>
  );
}
