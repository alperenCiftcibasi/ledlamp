import { cn } from "@/lib/cn";

/** Sayfa genelinde tek bir maksimum genişlik ve yatay boşluk kullanılır. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}
