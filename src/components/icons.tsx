import { Brush, Droplets, FlaskConical, Presentation, Wifi, Zap, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  classroom: Presentation,
  laboratory: FlaskConical,
  electrical: Zap,
  plumbing: Droplets,
  cleaning: Brush,
  internet: Wifi,
};

export function CategoryIcon({ id, className }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? Presentation;
  return <Icon className={className ?? "h-5 w-5"} aria-hidden="true" />;
}
