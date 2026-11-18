import type { Board } from "@/content/types";
import { remittance as remittanceData } from "@/content/services";
import { DoneTick } from "./DoneTick";
import styles from "./WeekBoard.module.css";

type Props = {
  board: Board;
  /** Show the paper remittance overlapping the board (homepage hero only). */
  remittance?: boolean;
  /** Rows hidden on small screens so the preview simplifies instead of shrinking. */
  mobileRows?: number;
};

/** The hero moment: one week of an assistant's admin queue. */
export function WeekBoard({ board, remittance = false, mobileRows = 3 }: Props) {
  const pct = Math.round((board.done / board.total) * 100);
  return (
    <figure className={styles.figure} data-remittance={remittance || undefined}>
      <figcaption className="visually-hidden">
        Example of an assistant&apos;s task board for one week at a {board.practice.toLowerCase()}
      </figcaption>
      <div className={styles.window}>
        <div className={styles.bar}>
          <div>
            <p className={styles.title}>This week</p>
            <p className={styles.sub}>Example · {board.practice}</p>
          </div>
          <p className={styles.shift}>
            <span className={styles.dot} aria-hidden="true" />
            Assistant on shift
          </p>
        </div>

        <div className={styles.progress}>
          <p className={`${styles.progressLabel} num`}>
            <span>
              {board.done} of {board.total} tasks done
            </span>
            <span className={styles.pct}>{pct}%</span>
          </p>
          <div className={styles.track} aria-hidden="true">
            <div className={styles.fill} style={{ width: `${pct}%` }} />
          </div>
        </div>

        <ul role="list" className={styles.rows}>
          {board.rows.map((row, i) => (
            <li key={row.task} className={styles.row} data-hide-mobile={i >= mobileRows || undefined}>
              <div className={styles.taskCol}>
                <p className={styles.task}>{row.task}</p>
                <p className={`${styles.meta} num`}>{row.meta}</p>
              </div>
              <div className={styles.status}>
                {row.status.kind === "done" && <DoneTick when={row.status.when} />}
                {row.status.kind === "progress" && <span className={`${styles.chip} ${styles.prog}`}>In progress</span>}
                {row.status.kind === "next" && <span className={`${styles.chip} ${styles.due}`}>Due {row.status.when}</span>}
              </div>
            </li>
          ))}
        </ul>

        <p className={`${styles.footer} num`}>Weekly update to you · Fri 4:30 pm</p>
      </div>

      {remittance && (
        <div className={styles.remittance} aria-hidden="true">
          <div className={styles.paper}>
            <p className={styles.remTitle}>Payment remittance</p>
            <p className={`${styles.remSub} num`}>
              Batch {remittanceData.batch} · {remittanceData.invoices} invoices
            </p>
            <p className={`${styles.remAmount} num`}>{remittanceData.amount}</p>
            <span className={styles.stamp}>Paid</span>
          </div>
        </div>
      )}
    </figure>
  );
}
