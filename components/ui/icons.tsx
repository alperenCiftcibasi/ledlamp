import {
  Box,
  Clock,
  Cpu,
  Factory,
  Flame,
  Gem,
  Layers,
  Lightbulb,
  Ruler,
  Scissors,
  Shapes,
  ShieldCheck,
  Truck,
  Type,
  Zap,
  type LucideIcon,
} from "lucide-react";

import type { IconName } from "@/lib/services";

/** services.ts içindeki IconName değerlerinin bileşen karşılıkları. */
const serviceIcons: Record<IconName, LucideIcon> = {
  shapes: Shapes,
  type: Type,
  gem: Gem,
  box: Box,
  lightbulb: Lightbulb,
  cpu: Cpu,
  zap: Zap,
  scissors: Scissors,
  layers: Layers,
  flame: Flame,
};

export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = serviceIcons[name];
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}

/** content.ts içindeki değer önerisi ikonları. */
const featureIcons = {
  factory: Factory,
  ruler: Ruler,
  shield: ShieldCheck,
  truck: Truck,
  zap: Zap,
  clock: Clock,
} satisfies Record<string, LucideIcon>;

export type FeatureIconName = keyof typeof featureIcons;

export function FeatureIcon({ name, className }: { name: FeatureIconName; className?: string }) {
  const Icon = featureIcons[name];
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}

/* ---------------------------------------------------------------------------
   Marka ikonları — lucide-react marka ikonlarını kaldırdığı için elde çizildi.
--------------------------------------------------------------------------- */

type BrandIconProps = { className?: string };

export function WhatsAppIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.25-8.24a8.19 8.19 0 0 1 5.82 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.21-8.23 8.21Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34v7.03C18.34 21.24 22 17.08 22 12.06Z" />
    </svg>
  );
}

export function LinkedInIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 2H3.55C2.7 2 2 2.68 2 3.53v16.94C2 21.32 2.7 22 3.55 22h16.9c.85 0 1.55-.68 1.55-1.53V3.53C22 2.68 21.3 2 20.45 2ZM8.12 18.75H5.17V9.4h2.95v9.35ZM6.64 8.11a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.13 10.64h-2.94v-4.55c0-1.08-.02-2.48-1.51-2.48-1.52 0-1.75 1.18-1.75 2.4v4.63H9.63V9.4h2.82v1.28h.04c.39-.74 1.35-1.52 2.79-1.52 2.98 0 3.53 1.96 3.53 4.52v5.07Z" />
    </svg>
  );
}

export function YouTubeIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C21.86 15.24 22 13.63 22 12s-.14-3.24-.42-4.81ZM10 15.02V8.98L15.2 12 10 15.02Z" />
    </svg>
  );
}

export const socialIcons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
} as const;
