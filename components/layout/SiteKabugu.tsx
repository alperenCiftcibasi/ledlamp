"use client";

import { usePathname } from "next/navigation";

/**
 * Pazarlama sitesinin kabuğunu (Header / Footer / WhatsApp balonu) yalnızca
 * genel sayfalarda gösterir, /admin altında gizler.
 *
 * Neden istemci bileşeni: kök layout'ta `await headers()` ile yol okumak tüm
 * siteyi SSG'den çıkarırdı — 10 hizmet sayfası ve ana sayfa dinamikleşirdi.
 * `usePathname()` ise sayfayı dinamik yapmaz.
 *
 * Sunucu bileşenleri (Header, Footer) children olarak geçtiği için sunucuda
 * render edilip buraya hazır prop olarak akar; istemciye taşınmazlar.
 */
export function SiteKabugu({ children }: { children: React.ReactNode }) {
  const yol = usePathname();

  if (yol?.startsWith("/admin")) return null;

  return <>{children}</>;
}
