import Image from "next/image";
import Link from "next/link";

import logoDark from "@/public/logo/ledlamp-logo.svg";
import logoWhite from "@/public/logo/ledlamp-logo-white.svg";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site.config";

/**
 * Logo, kaynak PDF'ten çıkarılan vektörel SVG'dir (scripts/export-logo.py).
 * Koyu zeminlerde beyaz wordmark varyantı kullanılır.
 */
export function Logo({
  variant = "dark",
  className,
  priority = false,
}: {
  /** dark = gri wordmark (açık zemin), light = beyaz wordmark (koyu zemin) */
  variant?: "dark" | "light";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={`${site.name} ana sayfa`}
    >
      <Image
        src={variant === "light" ? logoWhite : logoDark}
        alt={`${site.name} — ${site.tagline}`}
        priority={priority}
        className="h-full w-auto"
      />
    </Link>
  );
}
