"use client";

import Link from "next/link";
import { isCalendly, site } from "@/config";
import { buttonClass, type ButtonSize, type ButtonVariant } from "./Button";
import { loadCalendly } from "./calendly";

type Props = {
  label?: string;
  /** Optional icon shown before the label. */
  icon?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

/**
 * Every "Book a free call" button. Reads site.bookingUrl: a link to the
 * contact page for now, Calendly's popup once a Calendly URL is set.
 */
export function BookingButton({ label = "Book a free call", icon, variant = "primary", size = "lg", className }: Props) {
  const url = site.bookingUrl;
  const cls = buttonClass(variant, size, className);

  if (!isCalendly(url)) {
    return (
      <Link href={url} className={cls}>
        {icon}
        {label}
      </Link>
    );
  }

  return (
    <a
      href={url}
      className={cls}
      onClick={async (e) => {
        e.preventDefault();
        try {
          const calendly = await loadCalendly();
          calendly.initPopupWidget({ url });
        } catch {
          window.location.href = url;
        }
      }}
    >
      {icon}
      {label}
    </a>
  );
}
