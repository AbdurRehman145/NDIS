import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingButton } from "@/components/BookingButton";
import { ButtonLink } from "@/components/Button";
import { ChecklistGrid } from "@/components/ChecklistGrid";
import { CtaBand } from "@/components/CtaBand";
import { Faq, FaqSchema } from "@/components/Faq";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { ProviderLinks } from "@/components/ProviderTiles";
import { SoftwareList } from "@/components/SoftwareList";
import { WeekBoard } from "@/components/WeekBoard";
import { getProvider, providers } from "@/content/providers";
import { pageMeta } from "@/lib/meta";
import s from "@/styles/sections.module.css";
import styles from "./Provider.module.css";

type Params = { provider: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return providers.map((p) => ({ provider: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { provider: slug } = await params;
  const p = getProvider(slug);
  if (!p) return {};
  return pageMeta({ path: `/services/${p.slug}/`, title: p.title, description: p.lead });
}

export default async function ProviderPage({ params }: { params: Promise<Params> }) {
  const { provider: slug } = await params;
  const p = getProvider(slug);
  if (!p) notFound();

  return (
    <>
      <PageHero
        title={p.title}
        lead={p.lead}
        crumb={{ href: "/services/", label: "Services" }}
        visual={<WeekBoard board={p.board} />}
      >
        <BookingButton label="Book a free 30-minute call" />
        <ButtonLink href="/pricing/" variant="ghost">
          See pricing
        </ButtonLink>
      </PageHero>

      <section className="section" aria-labelledby="tasks-title">
        <div className={`container ${styles.tasks}`}>
          <Photo id={p.photo} frame={p.tone} ratio="1 / 1" sizes="(min-width: 1200px) 520px, (min-width: 1024px) 42vw, 92vw" />
          <div className={styles.taskCopy}>
            <div className="section-head" style={{ marginBottom: "var(--s-6)" }}>
              <h2 id="tasks-title" className="h2">
                Admin your assistant takes over
              </h2>
              <p className="lead">The usual starting list, agreed with you on the first call</p>
            </div>
            <ChecklistGrid items={p.tasks} tone={p.tone} columns={1} />
          </div>
        </div>
        <div className="container">
          <SoftwareList />
        </div>
      </section>

      <section className={`section ${s.band}`} aria-labelledby="faq-title">
        <div className={`container ${s.faqGrid}`}>
          <div className={s.faqHead}>
            <h2 id="faq-title" className="h2">
              Common questions
            </h2>
            <Link href="/faq/" className="text-link">
              All questions
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
          <Faq items={p.faqs} />
        </div>
        <FaqSchema items={p.faqs} />
      </section>

      <nav className={styles.also} aria-labelledby="others-title">
        <div className="container">
          <h2 id="others-title" className={styles.alsoTitle}>
            Also for
          </h2>
          <ProviderLinks exclude={p.slug} />
        </div>
      </nav>

      <CtaBand />
    </>
  );
}
