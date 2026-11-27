import { ArrowRight, ArrowUpRight, BadgeCheck, CalendarCheck, HeartHandshake, PhoneCall, Wallet } from "lucide-react";
import Link from "next/link";
import { BookingButton } from "./BookingButton";
import { Photo } from "./Photo";
import { RegionRate } from "./RegionContext";
import styles from "./Hero.module.css";

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

const stats = [
  { key: "rate", figure: <RegionRate />, label: "an hour, all-inclusive", Icon: Wallet },
  { key: "start", figure: "2 weeks", label: "to your first day", Icon: CalendarCheck },
  { key: "setup", figure: "$0", label: "setup fees", Icon: BadgeCheck },
];

/**
 * Homepage hero: copy on white, a harbour panel on the right, and a photo
 * collage that straddles the two. On phones the collage sits on its own
 * harbour block below the copy.
 */
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.panel} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={`${styles.title} rise`} style={i(1)}>
            <span className={styles.titleSoft}>NDIS admin,</span>
            <span className={styles.titleStrong}>handled for you</span>
          </h1>

          <p className={`${styles.lede} rise`} style={i(2)}>
            A trained virtual assistant takes over your claims, rosters and paperwork, so your team gets its time back
          </p>

          <div className={`${styles.actions} rise`} style={i(3)}>
            <BookingButton
              label="Book a free call"
              icon={<PhoneCall size={18} strokeWidth={1.75} aria-hidden="true" />}
            />
            <Link href="/#services" className={styles.textCta}>
              See what we handle
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <ul role="list" className={`${styles.stats} rise`} style={i(4)}>
            {stats.map(({ key, figure, label, Icon }) => (
              <li key={key}>
                <span className={`${styles.statFigure} num`}>{figure}</span>
                <span className={styles.statLabel}>
                  <Icon size={14} strokeWidth={2} aria-hidden="true" />
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${styles.collage} rise`} style={i(2)}>
          <div className={styles.colA}>
            <Photo id="allied-health" priority ratio="4 / 5" sizes="(min-width: 1024px) 280px, 44vw" />
            <Link href="/#providers" className={styles.tile}>
              <span className={styles.tileTop}>
                <span className={styles.tileIcon}>
                  <HeartHandshake size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <ArrowUpRight size={20} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className={styles.tileText}>More time for the people you support</span>
            </Link>
          </div>

          <div className={styles.colB}>
            <Photo id="support-work" priority ratio="1 / 1" sizes="(min-width: 1024px) 280px, 44vw" />
            <div className={styles.captioned}>
              <Photo id="plan-manager" ratio="5 / 4" sizes="(min-width: 1024px) 280px, 44vw" />
              <p className={styles.caption}>
                Claims sent.
                <br />
                Rosters sorted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
