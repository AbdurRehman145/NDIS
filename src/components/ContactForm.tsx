"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { site } from "@/config";
import { getRegion, regions } from "@/content/regions";
import { buttonClass } from "./Button";
import { track } from "./calendly";
import { useRegion } from "./RegionContext";
import styles from "./ContactForm.module.css";

type State = "idle" | "sending" | "error" | "unconnected";

export function ContactForm() {
  const router = useRouter();
  const [state, setState] = useState<State>("idle");
  const { region } = useRegion();
  // Follows the page's country until the visitor picks one here
  const [chosenCountry, setChosenCountry] = useState<string | null>(null);
  const country = chosenCountry ?? getRegion(region).country;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!site.formEndpoint) {
      setState("unconnected");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      track("Contact form sent");
      router.push("/thank-you/");
    } catch {
      setState("error");
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
      <div className={styles.pair}>
        <Field label="Name" name="name" autoComplete="name" required />
        <Field label="Work email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className={styles.pair}>
        <Field label="Business name" name="business" autoComplete="organization" required />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" optional />
      </div>
      <div className={styles.pair}>
        <div className={styles.field}>
          <label htmlFor="country">Country</label>
          <select
            id="country"
            name="country"
            value={country}
            onChange={(e) => setChosenCountry(e.target.value)}
            required
          >
            {regions.map((r) => (
              <option key={r.id}>{r.country}</option>
            ))}
            <option>Other</option>
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="provider-type">Type of provider</label>
          <select id="provider-type" name="provider_type" defaultValue="" required>
            <option value="" disabled>
              Choose one
            </option>
            <option>Support coordination or case management</option>
            <option>Plan management or fiscal intermediary</option>
            <option>Allied health or therapy</option>
            <option>Supported living, group home or home care</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className={styles.pair}>
        <div className={styles.field}>
          <label htmlFor="hours">Hours you might need</label>
          <select id="hours" name="hours" defaultValue="Not sure yet">
            <option>Not sure yet</option>
            <option>About 40 a month</option>
            <option>About 80 a month</option>
            <option>Full time, 160 a month</option>
          </select>
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="message">What admin would you like help with?</label>
        <textarea id="message" name="message" rows={5} aria-describedby="message-note" required />
        <p id="message-note" className={styles.note}>
          Please don&apos;t include participant names or health details
        </p>
      </div>

      {/* Spam trap for bots, hidden from people */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="gotcha">Leave this empty</label>
        <input id="gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.submitRow}>
        <button type="submit" className={buttonClass("primary", "lg")} disabled={state === "sending"}>
          {state === "sending" ? "Sending" : "Send message"}
        </button>
      </div>

      <div aria-live="polite">
        {state === "error" && (
          <p className={styles.error}>
            The message didn&apos;t send. Please try again
            {site.email ? (
              <>
                {" "}
                or email <a href={`mailto:${site.email}`}>{site.email}</a>
              </>
            ) : null}
          </p>
        )}
        {state === "unconnected" && (
          <p className={styles.error}>The form isn&apos;t connected yet. Add a form endpoint in src/config.ts</p>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required,
  optional,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
}) {
  const id = `field-${name}`;
  return (
    <div className={styles.field}>
      <label htmlFor={id}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      <input id={id} name={name} type={type} autoComplete={autoComplete} required={required} />
    </div>
  );
}
