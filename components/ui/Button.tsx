import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "whatsapp";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30 active:scale-[0.98]",
  secondary:
    "bg-ink-950 text-white hover:bg-ink-800 active:scale-[0.98]",
  // Koyu zeminlerde kullanılır: yarı saydam beyaz kenarlık
  ghost:
    "border border-white/25 bg-white/5 text-white backdrop-blur-sm hover:border-white/45 hover:bg-white/10 active:scale-[0.98]",
  outline:
    "border border-ink-200 bg-white text-ink-800 hover:border-brand-600 hover:text-brand-700 active:scale-[0.98]",
  whatsapp:
    "bg-[#25D366] text-white shadow-lg shadow-[#25D366]/25 hover:bg-[#1FB855] active:scale-[0.98]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-13 px-8 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = CommonProps &
  Omit<React.ComponentPropsWithoutRef<"button">, keyof CommonProps>;

type AnchorProps = CommonProps & {
  href: string;
  /** Dış bağlantılar <a> ile açılır, iç bağlantılar next/link kullanır. */
  external?: boolean;
} & Omit<React.ComponentPropsWithoutRef<"a">, keyof CommonProps | "href">;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  href,
  external,
  children,
  ...props
}: AnchorProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
