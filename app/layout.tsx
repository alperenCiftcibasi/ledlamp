import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { SiteKabugu } from "@/components/layout/SiteKabugu";
import { site } from "@/lib/site.config";
import { organizationJsonLd } from "@/lib/jsonld";
import "./globals.css";

// latin-ext alt kümesi Türkçe'ye özgü ı, ğ, ş karakterleri için zorunlu.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | LED Tabela, Kutu Harf ve Pleksi Uygulamaları`,
    template: `%s | ${site.name}`,
  },
  description: site.shortDescription,
  applicationName: site.name,
  keywords: [
    "kutu harf",
    "led kutu harf",
    "pleksi kutu harf",
    "paslanmaz krom harf",
    "alüminyum kutu harf",
    "pleksi logo",
    "ışıklı tabela",
    "cnc kesim",
    "fiber lazer kesim",
    "vakum pleksi",
    "lazer kaynak",
    "reklam tabelası",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | LED Tabela ve Kutu Harf Üretimi`,
    description: site.shortDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | LED Tabela ve Kutu Harf Üretimi`,
    description: site.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#1973b8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${poppins.variable} ${inter.variable} h-full antialiased`}>
      <head>
        {/* JS kapalıysa Reveal bileşeninin gizlediği içerik görünür kalsın */}
        <noscript>
          <style>{".reveal{opacity:1}"}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-3 focus:text-white"
        >
          İçeriğe geç
        </a>

        {/* Pazarlama kabuğu yalnızca genel sayfalarda; /admin altında gizlenir. */}
        <SiteKabugu>
          <Header />
        </SiteKabugu>
        <main id="icerik" className="flex-1">
          {children}
        </main>
        <SiteKabugu>
          <Footer />
          <FloatingContact />
        </SiteKabugu>

        <script
          type="application/ld+json"
          // Kuruluş bilgileri statik ve güvenilir; kullanıcı girdisi içermez.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </body>
    </html>
  );
}
