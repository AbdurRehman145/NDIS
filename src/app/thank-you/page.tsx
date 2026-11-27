import { Check } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/meta";
import styles from "./ThankYou.module.css";

export const metadata = pageMeta({
  path: "/thank-you/",
  title: "Thank you",
  description: "Your message has been sent",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <PageHero
      icon={
        <span className={styles.tick}>
          <Check size={32} strokeWidth={1.75} aria-hidden="true" />
        </span>
      }
      title="Thanks, your message is on its way"
      lead="We'll reply within one business day, and if you booked a call, the invite is already in your inbox"
    >
      <ButtonLink href="/" variant="primary">
        Back to home
      </ButtonLink>
      <ButtonLink href="/#services" variant="ghost">
        Read about our services
      </ButtonLink>
    </PageHero>
  );
}
