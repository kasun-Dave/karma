import {
  BatteryLow,
  CloudRain,
  Flame,
  HeartPulse,
  Moon,
  Orbit,
  Repeat,
  Shield,
  Sparkles,
  Users,
  Waves,
  Wind,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "cloud-rain": CloudRain,
  wind: Wind,
  sparkles: Sparkles,
  orbit: Orbit,
  waves: Waves,
  repeat: Repeat,
  shield: Shield,
  "heart-pulse": HeartPulse,
  "battery-low": BatteryLow,
  users: Users,
  moon: Moon,
  flame: Flame,
};

export function TopicIcon({ icon, className }: { icon: string; className?: string }) {
  const Icon = ICONS[icon] ?? Sparkles;
  return <Icon className={className} aria-hidden />;
}
