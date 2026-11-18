import { PageHero } from "@/components/PageHero";
import { DraftNotice, Prose } from "@/components/Prose";
import { site } from "@/config";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  path: "/terms/",
  title: "Terms of service",
  description: `Terms for using the ${site.name} website`,
});

export default function TermsPage() {
  return (
    <>
      <PageHero compact title="Terms of service" lead="The terms for using this website" />
      <section className="section">
        <div className="container">
        {!site.legalReviewed && <DraftNotice />}
        <Prose>
          <p>
            By using this website you agree to these terms. Our assistant services are provided under a separate
            written service agreement.
          </p>

          <h2>Information on this website</h2>
          <p>
            We keep the information on this website accurate and up to date, but it is general information only.
            Prices and services are confirmed in your written proposal.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The content and design of this website belong to {site.name}. You may view and share it for personal or
            business reference, but not copy or reuse it without permission.
          </p>

          <h2>Links to other websites</h2>
          <p>
            This website links to services run by others, such as our booking calendar. We aren&apos;t responsible for
            their content or privacy practices.
          </p>

          <h2>Liability</h2>
          <p>
            To the extent the law allows, we aren&apos;t liable for loss arising from use of this website. Nothing in
            these terms limits your rights under the Australian Consumer Law.
          </p>

          <h2>Changes</h2>
          <p>We may update these terms from time to time. The current version is always on this page.</p>
        </Prose>
        </div>
      </section>
    </>
  );
}
