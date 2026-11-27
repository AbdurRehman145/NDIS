import { BookingButton } from "./BookingButton";
import { ButtonLink } from "./Button";
import styles from "./CtaBand.module.css";

type Props = {
  title?: string;
  text?: string;
  /** Adds section spacing above, for pages whose last section has no padding. */
  spaced?: boolean;
};

const steps = [
  { title: "We map your tasks and systems", text: "Which admin is taking your team's time, and where it lives" },
  { title: "You get a cost estimate on the call", text: "The hours you'd need and what that would cost each month" },
  { title: "A written proposal follows", text: "Scope, hours and price in writing, with no obligation to go ahead" },
];

/** Closing call to action: a dark harbour panel that echoes the hero, on every page but Contact. */
export function CtaBand({
  title = "Ready to hand over your admin?",
  text = "Book a free 30-minute call and find out which tasks an assistant could take off your team's plate",
  spaced = false,
}: Props) {
  return (
    <section className={`container ${styles.section} ${spaced ? styles.spaced : ""}`} aria-labelledby="cta-title">
      <div className={`surface-dark ${styles.panel}`}>
        <div className={styles.copy}>
          <p className="eyebrow">Free consultation</p>
          <h2 id="cta-title" className={`h2 ${styles.title}`}>
            {title}
          </h2>
          <p className={styles.text}>{text}</p>
          <div className={styles.actions}>
            <BookingButton label="Book a free 30-minute call" />
            <ButtonLink href="/#pricing" variant="ghost">
              See pricing
            </ButtonLink>
          </div>
        </div>

        <div className={styles.steps}>
          <p className={styles.stepsTitle}>What happens on the call</p>
          <ol role="list" className={styles.list}>
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className={`${styles.number} num`} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <p className={styles.stepTitle}>{s.title}</p>
                  <p className={styles.stepText}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
