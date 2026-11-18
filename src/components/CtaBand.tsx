import { BookingButton } from "./BookingButton";
import styles from "./CtaBand.module.css";

type Props = {
  title?: string;
  text?: string;
  /** Adds section spacing above, for pages whose last section has no padding. */
  spaced?: boolean;
};

/** The one dark band, used as the closing call to action. */
export function CtaBand({
  title = "Tell us where admin is slowing your team down",
  text = "In 30 minutes we'll work out which tasks an assistant can take on, how many hours you need and what it would cost, with no obligation to go ahead",
  spaced = false,
}: Props) {
  return (
    <section className={`container ${styles.section} ${spaced ? styles.spaced : ""}`} aria-labelledby="cta-title">
      <div className={styles.band}>
        <div className={styles.copy}>
          <h2 id="cta-title" className={`h2 ${styles.title}`}>
            {title}
          </h2>
          <p className={styles.text}>{text}</p>
        </div>
        <div className={styles.action}>
          <BookingButton label="Book a free 30-minute call" variant="dark" />
          <ol role="list" className={styles.next}>
            <li>
              <span className="num">1</span> We map your tasks and systems
            </li>
            <li>
              <span className="num">2</span> You get a cost estimate on the call
            </li>
            <li>
              <span className="num">3</span> A written proposal follows, yours to keep
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
