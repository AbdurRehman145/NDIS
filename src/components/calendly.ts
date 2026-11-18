"use client";

// Loads Calendly's widget only when someone asks for it, so its script and
// cookies never touch visitors who don't book.

type CalendlyApi = {
  initPopupWidget: (opts: { url: string }) => void;
  initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
};

declare global {
  interface Window {
    Calendly?: CalendlyApi;
    plausible?: (event: string, opts?: Record<string, unknown>) => void;
  }
}

let loading: Promise<CalendlyApi> | null = null;

export function track(event: string) {
  window.plausible?.(event);
}

export function loadCalendly(): Promise<CalendlyApi> {
  if (window.Calendly) return Promise.resolve(window.Calendly);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(css);

      const script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.onload = () => (window.Calendly ? resolve(window.Calendly) : reject(new Error("Calendly missing")));
      script.onerror = () => {
        loading = null;
        reject(new Error("Calendly failed to load"));
      };
      document.head.appendChild(script);

      // Record a conversion when a call is booked
      window.addEventListener("message", (e) => {
        if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") {
          track("Booked call");
        }
      });
    });
  }
  return loading;
}
