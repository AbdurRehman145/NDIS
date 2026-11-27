import { JumpLinks, PageHero } from "@/components/PageHero";
import { DraftNotice, Prose } from "@/components/Prose";
import { site } from "@/config";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  path: "/privacy/",
  title: "Privacy policy",
  description: `How ${site.name} collects, uses and protects personal information`,
});

export default function PrivacyPage() {
  const contact = site.email ? (
    <a href={`mailto:${site.email}`}>{site.email}</a>
  ) : (
    <a href="/#contact">our contact form</a>
  );

  return (
    <>
      <PageHero
        compact
        title="Privacy policy"
        lead="How we collect, use and protect personal information"
        below={<JumpLinks items={[{ href: "#collect", label: "What we collect" }, { href: "#use", label: "How we use it" }, { href: "#share", label: "Who we share it with" }, { href: "#clients", label: "Information we handle for clients" }, { href: "#secure", label: "Keeping information secure" }, { href: "#access", label: "Access, correction and complaints" }]} />}
      />
      <section className="section">
        <div className="container">
        {!site.legalReviewed && <DraftNotice />}
        <Prose>
          <p>
            {site.name} respects your privacy and handles personal information in line with the Australian Privacy
            Principles in the Privacy Act 1988.
          </p>

          <h2 id="collect">What we collect</h2>
          <ul>
            <li>Details you send through our contact form, such as your name, email, phone and business name.</li>
            <li>Details you give when you book a call through our booking calendar.</li>
            <li>Anonymous information about how people use this website, collected without cookies.</li>
          </ul>
          <p>Please don&apos;t send us participant names or health information through this website.</p>

          <h2 id="use">How we use it</h2>
          <p>
            We use your information to reply to your enquiry, arrange calls, prepare proposals and provide our
            services. We don&apos;t sell personal information or use it for unrelated marketing.
          </p>

          <h2 id="share">Who we share it with</h2>
          <p>
            We use trusted service providers to run this website, process form submissions and manage bookings. Some
            of these providers store information outside Australia. We only share what they need to provide their
            service.
          </p>

          <h2 id="clients">Information we handle for clients</h2>
          <p>
            When our assistants work in a client&apos;s systems, any participant information is handled under our
            service agreement with that client and the safeguards described in our <a href="/#security">security section</a>.
          </p>

          <h2 id="secure">Keeping information secure</h2>
          <p>
            We take reasonable steps to protect personal information from misuse, loss and unauthorised access, and we
            delete it when we no longer need it.
          </p>

          <h2 id="access">Access, correction and complaints</h2>
          <p>
            You can ask to see or correct the personal information we hold about you, or make a privacy complaint, by
            contacting us through {contact}. If you&apos;re not satisfied with our response, you can contact the Office
            of the Australian Information Commissioner at <a href="https://www.oaic.gov.au">oaic.gov.au</a>.
          </p>
        </Prose>
        </div>
      </section>
    </>
  );
}
