import type { Metadata } from "next";

import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { GalleryFilter } from "@/components/gallery/GalleryFilter";
import { CtaBand } from "@/components/home/CtaBand";
import { breadcrumbJsonLd, jsonLdProps } from "@/lib/jsonld";
import { site } from "@/lib/site.config";

export const metadata: Metadata = {
  title: "İşlerimiz",
  description:
    "Kutu harf, krom harf, pleksi uygulama ve totem panolarda tamamladığımız tabela projelerinden bir seçki. Malzeme ve aydınlatma detaylarıyla birlikte.",
  alternates: { canonical: "/galeri" },
};

const breadcrumb = [
  { label: "Ana Sayfa", href: "/" },
  { label: "İşlerimiz", href: "/galeri" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="İşlerimiz"
        title="Tamamladığımız tabela projeleri"
        description={`Farklı malzeme ve aydınlatma kurgularıyla ürettiğimiz işler. ${site.regions.slice(0, 4).join(", ")} başta olmak üzere Türkiye genelinde montaj yapıyoruz.`}
        breadcrumb={breadcrumb}
      />

      <Section tone="light">
        <GalleryFilter />
      </Section>

      <CtaBand
        title="Sizin cepheniz nasıl görünür?"
        description="Cephe fotoğrafınızı gönderin, üzerine ölçekli tabela görselini hazırlayıp size gösterelim."
      />

      <script {...jsonLdProps(breadcrumbJsonLd(breadcrumb))} />
    </>
  );
}
