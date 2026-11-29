import {
  BarChart3,
  ClipboardList,
  Database,
  ExternalLink,
  Globe2,
  LineChart,
  MapPin,
  MessageCircle,
  Mail,
  Phone,
  ShieldCheck,
  Sigma,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { cx } from "../../lib/cx";

/** Registry mapping data-file icon names to lucide components. */
const iconMap: Record<string, LucideIcon> = {
  Database,
  Globe2,
  LineChart,
  BarChart3,
  ShieldCheck,
  Sigma,
  ClipboardList,
  Users,
  Workflow,
  Mail,
  Phone,
  MessageCircle,
  ExternalLink,
  MapPin,
};

export function Icon({
  name,
  className,
  size = 20,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const Component = iconMap[name] ?? Database;
  return (
    <Component
      className={cx("shrink-0", className)}
      size={size}
      strokeWidth={1.75}
      aria-hidden="true"
    />
  );
}
