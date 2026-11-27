import { localHireMonthly, money, pricing, type RegionId } from "@/config";
import styles from "./CostCompare.module.css";

type Props = {
  /** Which country's rate, currency and employer costs to use. */
  region?: RegionId;
  /** Local admin salary to compare against. */
  salary?: number;
  /** Hours a month: 40, 80 or 160. */
  hours?: number;
  /** Drop the card frame, for use inside another card. */
  bare?: boolean;
};

/** The pricing moment: one comparison, the accent only on the assistant. */
export function CostCompare({ region = "au", salary, hours = 160, bare = false }: Props) {
  const p = pricing.regions[region];
  salary ??= p.localHire.salary;
  const localHire = localHireMonthly(region, salary, hours);
  const assistant = p.hourlyRate * hours;
  const saving = Math.max(localHire - assistant, 0);
  const max = Math.ceil(localHire / 1000) * 1000 + 1000;
  const step = max > 5000 ? 2000 : 1000;
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step).filter((t) => t < max);
  const pct = (n: number) => `${(n / max) * 100}%`;
  const onCostPct = Number((p.localHire.onCostRate * 100).toFixed(2));
  const m = (n: number) => money(n, region);
  const full = hours === 160;

  return (
    <figure className={styles.card} data-bare={bare || undefined}>
      <figcaption className={styles.caption}>
        {full ? "Monthly cost of full-time admin" : `Monthly cost of ${hours} hours of admin`}
      </figcaption>

      <p className={`${styles.saving} num`}>{m(saving)}</p>
      <p className={styles.savingLabel}>
        less each month with an assistant, about <span className="num">{m(saving * 12)}</span> a year
      </p>

      <div
        className={styles.plot}
        role="img"
        aria-label={`Local admin hire costs about ${m(localHire)} a month. An assistant costs ${m(assistant)} a month.`}
      >
        {ticks.map((t) => (
          <span key={t} className={styles.gridline} style={{ left: pct(t) }} aria-hidden="true" />
        ))}

        <div className={styles.row}>
          <div className={styles.head}>
            <span>{full ? "Local admin hire, full time" : `Local admin hire, ${hours} hours`}</span>
            <span className={`${styles.value} num`}>{m(localHire)}</span>
          </div>
          <div className={styles.bar} style={{ width: pct(localHire) }} />
        </div>

        <div className={styles.row}>
          <div className={styles.head}>
            <span>Your assistant, {hours} hours</span>
            <span className={`${styles.value} ${styles.valueAccent} num`}>{m(assistant)}</span>
          </div>
          <div className={`${styles.bar} ${styles.barAccent}`} style={{ width: pct(assistant) }} />
        </div>

        <div className={`${styles.axis} num`} aria-hidden="true">
          {ticks.map((t) => (
            <span key={t} style={{ left: pct(t) }}>
              {t === 0 ? "$0" : `$${t / 1000}k`}
            </span>
          ))}
        </div>
      </div>

      <p className={styles.note}>
        Indicative only. Local hire based on a {m(salary)} salary plus {onCostPct}% {p.localHire.onCostLabel}
        {full ? "" : `, pro-rated to ${hours} hours a month`}, before {p.localHire.excludes}. Assistant at{" "}
        {m(p.hourlyRate)} an hour, {p.taxNote}.
      </p>
    </figure>
  );
}
