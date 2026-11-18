import { PageHero } from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { site } from "@/config";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  path: "/accessibility/",
  title: "Accessibility",
  description: `How the ${site.name} website is built to be accessible, and how to tell us about a problem`,
});

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        compact
        title="Accessibility"
        lead="We want everyone to be able to use this website, including people who use assistive technology"
      />
      <section className="section">
        <div className="container">
        <Prose>
          <h2>Our standard</h2>
          <p>
            This website is designed to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, and we
            test it with automated checks and by hand.
          </p>

          <h2>What we&apos;ve done</h2>
          <ul>
            <li>Text and controls meet AA contrast ratios.</li>
            <li>Every page works with a keyboard alone, with a visible focus outline and a link to skip to content.</li>
            <li>Pages use clear headings in order, and form fields have labels.</li>
            <li>Text can be enlarged to 200% without losing content.</li>
            <li>Motion is kept to a minimum and turned off if your device asks for reduced motion.</li>
            <li>We write in plain English.</li>
          </ul>

          <h2>Known limitations</h2>
          <p>
            Our booking calendar is provided by Calendly. We don&apos;t control its accessibility, so if it doesn&apos;t
            work for you, use the contact form instead and we&apos;ll arrange a time with you directly.
          </p>

          <h2>Tell us about a problem</h2>
          <p>
            If something on this website is hard to use, please let us know through{" "}
            {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <a href="/contact/">our contact page</a>}.
            We aim to reply within one business day.
          </p>

          <p>
            <strong>Last reviewed:</strong> November 2026
          </p>
        </Prose>
        </div>
      </section>
    </>
  );
}
