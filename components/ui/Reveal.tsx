"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Görünür alana girince içeriği yukarı süzerek açar.
 *
 * Harici animasyon kütüphanesi yerine IntersectionObserver kullanılır.
 * prefers-reduced-motion açıkken globals.css animasyon sürelerini sıfırladığı
 * için içerik anında görünür hale gelir.
 */
export function Reveal({
  delay = 0,
  className,
  children,
}: {
  /** Saniye cinsinden gecikme — ızgaralarda sıralı açılma için. */
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(visible ? "reveal-visible" : "reveal", className)}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
