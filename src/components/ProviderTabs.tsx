"use client";

import { ClipboardList, HeartPulse, House, Route } from "lucide-react";
import { useRef, useState } from "react";
import { providers } from "@/content/providers";
import { ChecklistGrid } from "./ChecklistGrid";
import { Photo } from "./Photo";
import styles from "./ProviderTabs.module.css";

const icons: Record<string, typeof Route> = {
  "support-coordinators": Route,
  "plan-managers": ClipboardList,
  "allied-health": HeartPulse,
  "sil-providers": House,
};

const short: Record<string, string> = {
  "support-coordinators": "Coordinators and case managers",
  "plan-managers": "Plan managers and fiscal intermediaries",
  "allied-health": "Allied health and therapy",
  "sil-providers": "Supported living and home care",
};

/** The four provider types as tabs: pick one to see the admin an assistant takes over. */
export function ProviderTabs() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = providers[current];

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const last = providers.length - 1;
    // Up and down too: on phones the tabs stack in one column
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown" ? (i === last ? 0 : i + 1) :
      e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i === 0 ? last : i - 1) :
      e.key === "Home" ? 0 :
      e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setCurrent(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className={styles.wrap}>
      <div role="tablist" aria-label="Provider types" className={styles.tablist}>
        {providers.map((prov, i) => {
          const Icon = icons[prov.slug] ?? Route;
          const selected = i === current;
          return (
            <button
              key={prov.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${prov.slug}`}
              aria-selected={selected}
              aria-controls={`panel-${prov.slug}`}
              tabIndex={selected ? 0 : -1}
              className={styles.tab}
              data-tone={prov.tone}
              onClick={() => setCurrent(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span className={styles.circle}>
                <Icon size={28} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className={styles.label}>{short[prov.slug] ?? prov.name}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${p.slug}`}
        aria-labelledby={`tab-${p.slug}`}
        className={styles.panel}
        data-tone={p.tone}
      >
        <div className={styles.panelCopy}>
          <h3 className={styles.title}>{p.title}</h3>
          <p className={styles.lead}>{p.lead}</p>
          <ChecklistGrid items={p.tasks} tone={p.tone} columns={2} surface="card" />
        </div>
        <Photo id={p.photo} ratio="4 / 5" sizes="(min-width: 1024px) 380px, 92vw" className={styles.photo} />
      </div>
    </div>
  );
}
