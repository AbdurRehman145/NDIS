import { CircleCheck } from "lucide-react";
import { money, pricing, type RegionId } from "@/config";
import { BookingButton } from "./BookingButton";
import styles from "./PlanCards.module.css";

type Props = {
  /** Which country's prices to show. */
  region?: RegionId;
  /** Which plan to highlight. */
  highlight?: number;
  /** Dark cards for a dark band, light cards elsewhere. */
  tone?: "light" | "dark";
};

/** The three monthly plans as cards, with the middle plan highlighted. */
export function PlanCards({ region = "au", highlight = 1, tone = "light" }: Props) {
  const rate = pricing.regions[region].hourlyRate;
  return (
    <ul role="list" className={styles.plans} data-tone={tone}>
      {pricing.plans.map((plan, i) => {
        const hi = i === highlight;
        return (
          <li key={plan.name} className={styles.plan} data-highlight={hi || undefined}>
            {hi && <span className={styles.label}>Good starting point</span>}
            <h3 className={styles.name}>{plan.name}</h3>
            <p className={styles.suits}>{plan.goodFor}</p>
            <p className={`${styles.price} num`}>
              {money(plan.hours * rate, region)}
              <span className={styles.per}> / month</span>
            </p>
            <div className={styles.including}>
              <p className={styles.includingTitle}>Including</p>
              <ul role="list" className={styles.covers}>
                <li className="num">
                  <CircleCheck size={16} strokeWidth={1.75} aria-hidden="true" />
                  {plan.hours} hours of assistant time
                </li>
                {plan.covers.map((c) => (
                  <li key={c}>
                    <CircleCheck size={16} strokeWidth={1.75} aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <BookingButton
              label="Book a call"
              variant={hi ? "primary" : tone === "dark" ? "ghost" : "secondary"}
              className={styles.btn}
            />
          </li>
        );
      })}
    </ul>
  );
}
