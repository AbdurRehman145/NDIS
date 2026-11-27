"use client";

import { useState } from "react";
import { money, pricing, type RegionId } from "@/config";
import { CostCompare } from "./CostCompare";
import styles from "./SavingsCalculator.module.css";

/** Interactive version of the cost comparison: pick a local salary and the hours you need. */
export function SavingsCalculator({ region = "au" }: { region?: RegionId }) {
  const hire = pricing.regions[region].localHire;
  const [salary, setSalary] = useState(hire.salary);
  const [hours, setHours] = useState(160);

  return (
    <div className={styles.card}>
      <div className={styles.controls}>
        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label htmlFor="calc-salary">Local admin salary</label>
            <output htmlFor="calc-salary" className="num">
              {money(salary, region)} a year
            </output>
          </div>
          <input
            id="calc-salary"
            type="range"
            min={hire.min}
            max={hire.max}
            step={1000}
            value={salary}
            onChange={(e) => setSalary(Number(e.target.value))}
            aria-valuetext={`${money(salary, region)} a year`}
            className={styles.range}
          />
        </div>

        <fieldset className={styles.field}>
          <legend>Hours you need each month</legend>
          <div className={styles.segments}>
            {pricing.plans.map((plan) => (
              <label key={plan.hours} className={styles.segment}>
                <input
                  type="radio"
                  name="calc-hours"
                  value={plan.hours}
                  checked={hours === plan.hours}
                  onChange={() => setHours(plan.hours)}
                />
                <span className="num">{plan.hours} hours</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <CostCompare region={region} salary={salary} hours={hours} bare />
    </div>
  );
}
