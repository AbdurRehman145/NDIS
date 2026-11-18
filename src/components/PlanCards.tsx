import { money, pricing } from "@/config";
import { BookingButton } from "./BookingButton";
import styles from "./PlanCards.module.css";

/** The three monthly plans as cards, with the middle plan highlighted. */
export function PlanCards({ highlight = 1 }: { highlight?: number }) {
  return (
    <ul role="list" className={styles.plans}>
      {pricing.plans.map((plan, i) => {
        const hi = i === highlight;
        return (
          <li key={plan.name} className={styles.plan} data-highlight={hi || undefined}>
            {hi && <span className={styles.label}>Good starting point</span>}
            <h3 className={styles.name}>{plan.name}</h3>
            <p className={`${styles.price} num`}>
              {money(plan.hours * pricing.hourlyRate)}
              <span className={styles.per}> a month</span>
            </p>
            <p className={`${styles.hours} num`}>{plan.hours} hours</p>
            <p className={styles.suits}>{plan.goodFor}</p>
            <ul role="list" className={styles.covers} aria-label={`What the ${plan.name.toLowerCase()} plan typically covers`}>
              {plan.covers.map((c) => (
                <li key={c}>
                  <span className={styles.marker} aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
            <BookingButton label="Book a call" variant={hi ? "primary" : "secondary"} className={styles.btn} />
          </li>
        );
      })}
    </ul>
  );
}
