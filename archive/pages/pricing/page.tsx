import { ChecklistGrid } from "@/components/ChecklistGrid";
import { CtaBand } from "@/components/CtaBand";
import { Faq, FaqSchema } from "@/components/Faq";
import { PageHero } from "@/components/PageHero";
import { PlanCards } from "@/components/PlanCards";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { money, pricing } from "@/config";
import { pricingFaqs } from "@/content/faq";
import { avoided, included } from "@/content/offer";
import { pageMeta } from "@/lib/meta";
import s from "@/styles/sections.module.css";
import styles from "./Pricing.module.css";

export const metadata = pageMeta({
  path: "/pricing/",
  title: "Pricing",
  description: `NDIS virtual assistants from ${money(pricing.hourlyRate)} an hour, ${pricing.gstNote}, in monthly plans of 40, 80 or 160 hours`,
});


export default function PricingPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Pricing"
        title="Simple monthly plans"
        lead={`One all-inclusive rate of ${money(pricing.hourlyRate)} an hour, ${pricing.gstNote}, with no setup or recruitment fees and plans you can change as your workload does`}
      />

      <section className={`section surface-dark ${styles.plansSection}`} aria-labelledby="plans-title">
        <div className="container">
          <h2 id="plans-title" className="visually-hidden">
            Monthly plans
          </h2>
          <PlanCards tone="dark" />
          <p className={styles.note}>Prices in Australian dollars, {pricing.gstNote}, billed monthly</p>
        </div>
      </section>

      <section className={`section ${s.band}`} aria-labelledby="included-title">
        <div className="container">
          <div className="section-head">
            <h2 id="included-title" className="h2">
              Every plan includes
            </h2>
            <p className="lead">All of this is in the hourly rate</p>
          </div>
          <ChecklistGrid items={included} surface="card" />
        </div>
      </section>

      <section id="calculator" className={`section ${styles.calcSection}`} aria-labelledby="compare-title">
        <div className={`container ${s.split} ${s.splitWide}`}>
          <div className={s.splitCopy}>
            <h2 id="compare-title" className="h2">
              Work out your savings
            </h2>
            <p className={s.body}>
              A local admin hire costs more than their salary, and you pay for quiet weeks too. Move the salary to match
              your area and pick the hours you need.
            </p>
            <div className={styles.avoided}>
              <p className={styles.avoidedTitle}>With an assistant you don&apos;t pay for</p>
              <ChecklistGrid items={avoided} columns={1} />
            </div>
          </div>
          <SavingsCalculator />
        </div>
      </section>

      <section className={`section ${s.band}`} aria-labelledby="faq-title">
        <div className={`container ${s.faqGrid}`}>
          <div className={s.faqHead}>
            <h2 id="faq-title" className="h2">
              Billing questions
            </h2>
          </div>
          <Faq items={pricingFaqs} />
        </div>
        <FaqSchema items={pricingFaqs} />
      </section>

      <CtaBand spaced />
    </>
  );
}
