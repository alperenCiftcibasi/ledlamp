import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface Crumb {
  label: string;
  href?: string;
}

/** Sayfa içi konum göstergesi. JSON-LD karşılığı lib/jsonld.ts içinde üretilir. */
export function Breadcrumb({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";

  return (
    <nav aria-label="Sayfa konumu">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((item, index) => {
          const last = index === items.length - 1;

          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    dark ? "text-ink-400 hover:text-white" : "text-ink-500 hover:text-brand-700",
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={cn("font-medium", dark ? "text-white" : "text-ink-900")} aria-current="page">
                  {item.label}
                </span>
              )}
              {!last && (
                <ChevronRight
                  className={cn("size-3.5", dark ? "text-ink-600" : "text-ink-300")}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
