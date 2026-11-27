import { CtaBand } from "@/components/CtaBand";
import { Faq, FaqSchema } from "@/components/Faq";
import { JumpLinks, PageHero } from "@/components/PageHero";
import { faqGroups } from "@/content/faq";
import { pageMeta } from "@/lib/meta";
import s from "@/styles/sections.module.css";
import styles from "./FaqPage.module.css";

export const metadata = pageMeta({
  path: "/faq/",
  title: "FAQ",
  description: "Answers about getting started, pricing, security and working with an NDIS virtual assistant",
});

const slug = (t: string) => t.toLowerCase().replace(/\W+/g, "-");

export default function FaqPage() {
  const all = faqGroups.flatMap((g) => g.items);
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Questions providers ask"
        lead="About getting started, pricing, security and working with an assistant"
        below={<JumpLinks items={faqGroups.map((g) => ({ href: `#${slug(g.title)}`, label: g.title }))} />}
      />

      {faqGroups.map((group, i) => {
        const id = slug(group.title);
        return (
          <section
            key={group.title}
            id={id}
            className={`section ${i % 2 === 1 ? s.band : ""} ${styles.group}`}
            aria-labelledby={`${id}-title`}
          >
            <div className={`container ${s.faqGrid}`}>
              <div className={styles.head}>
                <h2 id={`${id}-title`} className="h2">
                  {group.title}
                </h2>
              </div>
              <Faq items={group.items} />
            </div>
          </section>
        );
      })}
      <FaqSchema items={all} />

      <CtaBand spaced title="Still have a question?" text="Ask us anything on a free 30-minute call" />
    </>
  );
}
