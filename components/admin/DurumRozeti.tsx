import { cn } from "@/lib/cn";
import type { TeklifDurumu } from "@/lib/supabase/tipler";
import { durumEtiketi, durumRozetSinifi } from "@/lib/teklif-durum";

export function DurumRozeti({ durum, className }: { durum: TeklifDurumu; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset",
        durumRozetSinifi[durum],
        className,
      )}
    >
      {durumEtiketi[durum]}
    </span>
  );
}
