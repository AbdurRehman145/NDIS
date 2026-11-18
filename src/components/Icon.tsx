import {
  Building2,
  CalendarDays,
  CloudOff,
  FileSignature,
  FolderOpen,
  KeyRound,
  Receipt,
  ShieldCheck,
  Smartphone,
  UserCheck,
  type LucideProps,
} from "lucide-react";

const icons = {
  Building2,
  CalendarDays,
  CloudOff,
  FileSignature,
  FolderOpen,
  KeyRound,
  Receipt,
  ShieldCheck,
  Smartphone,
  UserCheck,
} as const;

export type IconName = keyof typeof icons;

/** One icon set, one size, one stroke (unslop icons pass). */
export function Icon({ name, size = 16, ...rest }: { name: IconName; size?: number } & Omit<LucideProps, "ref">) {
  const Component = icons[name];
  return <Component size={size} strokeWidth={1.75} aria-hidden="true" focusable="false" {...rest} />;
}
