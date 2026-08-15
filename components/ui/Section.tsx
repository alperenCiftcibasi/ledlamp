import { cn } from "@/lib/cn";
import { Container } from "./Container";

type Tone = "light" | "muted" | "dark";

const toneStyles: Record<Tone, string> = {
  light: "bg-white",
  muted: "bg-ink-50",
  // on-dark sınıfı globals.css'teki odak halkası kuralını devreye alır
  dark: "on-dark bg-ink-950 text-ink-200",
};

/** Dikey ritmi ve zemin tonlarını tek yerden yöneten bölüm sarmalayıcısı. */
export function Section({
  tone = "light",
  id,
  className,
  containerClassName,
  children,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("relative py-16 sm:py-20 lg:py-28", toneStyles[tone], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

/** Bölüm başlığı: üst etiket + başlık + açıklama. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: Tone;
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 flex items-center gap-2 text-sm font-semibold tracking-[0.14em] uppercase",
            align === "center" && "justify-center",
            dark ? "text-brand-300" : "text-brand-600",
          )}
        >
          <span className="spectrum-bar h-1 w-8 rounded-full" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-3xl font-semibold sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
          dark && "text-white",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-lg leading-relaxed", dark ? "text-ink-300" : "text-ink-600")}>
          {description}
        </p>
      )}
    </div>
  );
}
