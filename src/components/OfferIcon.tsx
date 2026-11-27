import {
  BadgeCheck,
  Calculator,
  CalendarDays,
  CalendarRange,
  CircleDollarSign,
  FileText,
  FolderOpen,
  Handshake,
  Headset,
  Inbox,
  ListChecks,
  MessageSquareText,
  Monitor,
  PhoneCall,
  Receipt,
  RefreshCw,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import type { IconKey } from "@/content/offer";

const icons: Record<IconKey, typeof Receipt> = {
  BadgeCheck,
  Calculator,
  CalendarDays,
  CalendarRange,
  CircleDollarSign,
  FileText,
  FolderOpen,
  Handshake,
  Headset,
  Inbox,
  ListChecks,
  MessageSquareText,
  Monitor,
  PhoneCall,
  Receipt,
  RefreshCw,
  ShieldCheck,
  UserPlus,
};

/** Icons for the homepage sections: one set, one stroke. */
export function OfferIcon({ name, size = 20 }: { name: IconKey; size?: number }) {
  const Component = icons[name];
  return <Component size={size} strokeWidth={1.75} aria-hidden="true" focusable="false" />;
}
