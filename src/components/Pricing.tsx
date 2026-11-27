"use client";

import { money, pricing } from "@/config";
import { getRegion, regions } from "@/content/regions";
import { ChecklistGrid } from "./ChecklistGrid";
import { PlanCards } from "./PlanCards";
import { useRegion } from "./RegionContext";
import { SavingsCalculator } from "./SavingsCalculator";
import styles from "./Pricing.module.css";

/** Pricing for the chosen country: plans, the savings calculator and what a local hire costs on top. */
export function Pricing() {
  const { region } = useRegion();
  const p = pricing.regions[region];

  return (
    <>
      <div className="section-head" data-align="center">
        <h2 id="pricing-title" className="h2">
          Simple monthly plans
        </h2>
        <p className="lead">{money(p.hourlyRate, region)} an hour, all-inclusive, with no setup fees or lock-in</p>
      </div>

      <RegionPicker />
      <PlanCards region={region} />
      <p className={styles.note}>
        Prices in {p.currencyName}, {p.taxNote}, billed monthly
      </p>

      <div id="calculator" className={styles.calcGrid}>
        <div className={styles.calcCopy}>
          <h3 className={styles.subTitle}>Work out your savings</h3>
          <p className={styles.body}>Compare a local hire with an assistant for the hours you need.</p>
          <p className={styles.listTitle}>With an assistant you don&apos;t pay for</p>
          <ChecklistGrid items={getRegion(region).avoided} columns={1} />
        </div>
        {/* Keyed by country so the salary resets to that country's example */}
        <SavingsCalculator key={region} region={region} />
      </div>
    </>
  );
}

/** Country switcher for prices. Shares its choice with the program tabs. */
function RegionPicker() {
  const { region, setRegion } = useRegion();

  return (
    <fieldset className={styles.picker}>
      <legend className={styles.legend}>Show prices for</legend>
      <div className={styles.segments}>
        {regions.map((r) => (
          <label key={r.id} className={styles.segment}>
            <input
              type="radio"
              name="pricing-region"
              value={r.id}
              checked={region === r.id}
              onChange={() => setRegion(r.id)}
            />
            <span>{r.country}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
