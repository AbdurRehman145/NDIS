import { BookingButton } from "@/components/BookingButton";
import { ButtonLink } from "@/components/Button";
import { ChecklistGrid } from "@/components/ChecklistGrid";
import { CostCompare } from "@/components/CostCompare";
import { DoneTick } from "@/components/DoneTick";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { PlanCards } from "@/components/PlanCards";
import { ProfileCard } from "@/components/ProfileCard";
import { ProviderTiles } from "@/components/ProviderTiles";
import { WeekBoard } from "@/components/WeekBoard";
import { providers } from "@/content/providers";
import { pageMeta } from "@/lib/meta";
import styles from "./Styleguide.module.css";

export const metadata = pageMeta({
  path: "/styleguide/",
  title: "Style guide",
  description: "Design tokens and components",
  noindex: true,
});

const colours = [
  ["Harbour", "#0b3954", "Headlines, dark bands, footer"],
  ["Coral", "#ff7a5c", "Buttons, closing band"],
  ["Ocean", "#0e6ba8", "Links, icons, progress"],
  ["Sky", "#e3f0fa", "Page headers"],
  ["Band", "#f4f8fc", "Tinted sections"],
  ["Ink", "#0f2233", "Body text"],
  ["Seafoam", "#ddf4ef", "Support coordinators"],
  ["Coral tint", "#ffe6df", "Plan managers"],
  ["Sky tint", "#e1effa", "Allied health"],
  ["Butter", "#fff2cf", "SIL and support work"],
];

const type = [
  ["Hero title", "Plus Jakarta Sans 700, 38–62px", "heroSample"],
  ["Page title", "Plus Jakarta Sans 700, 36–48px", "pageSample"],
  ["Section title", "Plus Jakarta Sans 700, 28–40px", "h2Sample"],
  ["Lead", "Figtree 400, 19px", "lead"],
  ["Body", "Figtree 400, 17px", "body"],
  ["Meta", "Figtree 400, 13px", "meta"],
];

export default function StyleguidePage() {
  return (
    <>
      <PageHero compact eyebrow="Internal" title="Style guide" lead="Harbour and coral: tokens and components, rendered from the live code" />

      <div className={`container ${styles.page}`}>
        <section className={styles.block} aria-labelledby="sg-colour">
          <h2 id="sg-colour" className={styles.blockTitle}>
            Colour
          </h2>
          <ul role="list" className={styles.swatches}>
            {colours.map(([name, hex, use]) => (
              <li key={name}>
                <span className={styles.swatch} style={{ background: hex }} />
                <span className={styles.token}>{name}</span>
                <span className={styles.hex}>{hex}</span>
                <span className={styles.use}>{use}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.block} aria-labelledby="sg-type">
          <h2 id="sg-type" className={styles.blockTitle}>
            Type
          </h2>
          <ul role="list" className={styles.type}>
            {type.map(([name, spec, cls]) => (
              <li key={name}>
                <span className={styles.typeSpec}>
                  {name}
                  <br />
                  {spec}
                </span>
                <span className={styles[cls] ?? cls}>Claims, rosters and case notes, handled</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.block} aria-labelledby="sg-buttons">
          <h2 id="sg-buttons" className={styles.blockTitle}>
            Buttons and chips
          </h2>
          <div className={styles.row}>
            <BookingButton label="Book a free 30-minute call" />
            <ButtonLink href="/pricing/" variant="secondary">
              Secondary
            </ButtonLink>
            <BookingButton size="sm" />
            <DoneTick when="Tue 9:40 am" />
          </div>
          <div className={`${styles.row} ${styles.sky}`}>
            <BookingButton label="Primary on sky" />
            <ButtonLink href="/pricing/" variant="ghost">
              Ghost on sky
            </ButtonLink>
          </div>
          <div className={`${styles.row} ${styles.coral}`}>
            <BookingButton label="Dark on coral" variant="dark" />
          </div>
          <div className={`${styles.row} ${styles.dark}`}>
            <BookingButton label="Light on harbour" variant="light" />
          </div>
        </section>

        <section className={styles.block} aria-labelledby="sg-tiles">
          <h2 id="sg-tiles" className={styles.blockTitle}>
            Provider tiles and checklists
          </h2>
          <ProviderTiles compact />
          <div className={styles.spacer} />
          <ChecklistGrid items={providers[0].tasks.slice(0, 4)} tone={1} />
        </section>

        <section className={styles.block} aria-labelledby="sg-moments">
          <h2 id="sg-moments" className={styles.blockTitle}>
            Moments
          </h2>
          <div className={styles.two}>
            <WeekBoard board={providers[1].board} />
            <CostCompare />
          </div>
        </section>

        <section className={styles.block} aria-labelledby="sg-photos">
          <h2 id="sg-photos" className={styles.blockTitle}>
            Photos with tile-colour frames
          </h2>
          <div className={styles.photos}>
            <Photo id="support-coordinator" frame={1} sizes="(min-width: 960px) 360px, 92vw" />
            <Photo id="plan-manager" frame={2} sizes="(min-width: 960px) 360px, 92vw" />
            <Photo id="allied-health" frame={3} sizes="(min-width: 960px) 360px, 92vw" />
          </div>
        </section>

        <section className={styles.block} aria-labelledby="sg-cards">
          <h2 id="sg-cards" className={styles.blockTitle}>
            Plans and profile
          </h2>
          <PlanCards />
          <div className={styles.spacer} />
          <div className={styles.two}>
            <ProfileCard />
          </div>
        </section>
      </div>
    </>
  );
}
