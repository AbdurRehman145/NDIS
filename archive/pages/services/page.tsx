import { BookingButton } from "@/components/BookingButton";
import { ButtonLink } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { PointList } from "@/components/PointList";
import { ProviderTiles } from "@/components/ProviderTiles";
import { ScopeBand } from "@/components/ScopeBand";
import { TaskCards } from "@/components/TaskCards";
import { SoftwareList } from "@/components/SoftwareList";
import { roles } from "@/content/offer";
import { pageMeta } from "@/lib/meta";
import s from "@/styles/sections.module.css";

export const metadata = pageMeta({
  path: "/services/",
  title: "Services",
  description:
    "NDIS virtual assistants for claims and invoicing, rostering, intake, CRM updates, case notes, bookkeeping and compliance registers, working in your own systems",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="NDIS virtual assistant services"
        lead="A trained assistant takes on the admin that slows your team down, from claims and rosters to intake and compliance registers, in the systems you already use"
        visual={
          <Photo
            id="team-meeting"
            priority
            frame={1}
            sizes="(min-width: 1200px) 560px, (min-width: 1024px) 46vw, 92vw"
          />
        }
      >
        <BookingButton label="Book a free 30-minute call" />
        <ButtonLink href="/pricing/" variant="ghost">
          See pricing
        </ButtonLink>
      </PageHero>

      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="section-head">
            <h2 id="who-title" className="h2">
              Support for your type of practice
            </h2>
            <p className="lead">See the admin we take over for each kind of provider</p>
          </div>
          <ProviderTiles photos />
        </div>
      </section>

      <section className={`section ${s.band}`} aria-labelledby="roles-title">
        <div className="container">
          <div className="section-head">
            <h2 id="roles-title" className="h2">
              Roles your assistant can fill
            </h2>
            <p className="lead">One assistant often covers two or three of these, depending on your hours</p>
          </div>
          <PointList items={roles} columns={3} surface="card" />
        </div>
      </section>

      <section className="section" aria-labelledby="tasks-title">
        <div className="container">
          <div className="section-head">
            <h2 id="tasks-title" className="h2">
              Tasks your assistant can take on
            </h2>
            <p className="lead">We agree the exact list with you before your assistant starts</p>
          </div>
          <TaskCards />
          <SoftwareList />
        </div>
      </section>

      <ScopeBand />

      <CtaBand spaced />
    </>
  );
}
