import { DoneTick } from "./DoneTick";
import styles from "./Steps.module.css";

const steps = [
  {
    when: "Day 1",
    title: "Free 30-minute call",
    text: "Tell us which tasks are taking your time and which systems you use",
  },
  {
    when: "Within 2 business days",
    title: "Proposal and NDA",
    text: "You get a written scope, hours and price, and we sign an NDA before anyone sees your systems",
  },
  {
    when: "Week 2",
    title: "Meet your assistant",
    text: "We match an assistant trained for your type of practice, introduce you, and walk them through your workflows",
  },
  {
    when: "Every week",
    title: "Handover and weekly updates",
    text: "Your assistant starts on the agreed tasks, and you get a short update every week",
  },
];

export function Steps() {
  return (
    <ol role="list" className={styles.steps}>
      {steps.map((step, i) => (
        <li key={step.title} className={styles.step}>
          <span className={`${styles.number} num`} aria-hidden="true">
            {i + 1}
          </span>
          <p className={styles.when}>{step.when}</p>
          <h3 className={styles.title}>{step.title}</h3>
          <p className={styles.text}>{step.text}</p>
          {i === steps.length - 1 && (
            <div className={styles.update}>
              <DoneTick when="Fri 4:30 pm" />
              <p className="num">Weekly update: 41 tasks done, 2 waiting on you</p>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
