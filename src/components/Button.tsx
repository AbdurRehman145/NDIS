import Link from "next/link";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "dark" | "light";
export type ButtonSize = "lg" | "md" | "sm";

export const buttonClass = (variant: ButtonVariant = "primary", size: ButtonSize = "lg", extra?: string) =>
  [styles.btn, styles[variant], styles[size], extra].filter(Boolean).join(" ");

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

export function ButtonLink({ href, children, variant, size, className }: Props) {
  const cls = buttonClass(variant, size, className);
  if (/^https?:/.test(href)) {
    return (
      <a className={cls} href={href}>
        {children}
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      {children}
    </Link>
  );
}
