/** Header ve footer gezinme yapısı. */

export interface NavLink {
  href: string;
  label: string;
}

/** Üst menü. Hizmetler kaydı mega menüyü açar (services.ts'ten beslenir). */
export const mainNav: (NavLink & { megaMenu?: boolean })[] = [
  { href: "/hizmetler", label: "Hizmetler", megaMenu: true },
  { href: "/nasil-calisir", label: "Nasıl Çalışır?" },
  { href: "/galeri", label: "İşlerimiz" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Kurumsal",
    links: [
      { href: "/hakkimizda", label: "Hakkımızda" },
      { href: "/nasil-calisir", label: "Nasıl Çalışır?" },
      { href: "/galeri", label: "İşlerimiz" },
      { href: "/iletisim", label: "İletişim" },
      { href: "/teklif-al", label: "Teklif Al" },
    ],
  },
];
