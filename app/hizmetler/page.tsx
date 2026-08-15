import type { Metadata } from "next";

import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/home/ServiceGrid";
import { CtaBand } from "@/components/home/CtaBand";
import { categoryLabels, servicesByCategory } from "@/lib/services";
import { breadcrumbJsonLd, jsonLdProps } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description:
    "Pleksi logo, kutu harf, paslanmaz krom harf ve alüminyum tabela üretimi; CNC kesim, fiber lazer, pleksi lazer, vakum pleksi ve lazer kaynak hizmetleri.",
  alternates: { canonical: "/hizmetler" },
};

const breadcrumb = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Hizmetler", href: "/hizmetler" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Hizmetlerimiz"
        title="Tabela üretiminin on ayrı başlığı"
        description="Cepheye monte edilmeye hazır ürünlerden, kendi imalatınız için verdiğimiz fason kesim ve birleştirme hizmetlerine kadar tüm süreçler kendi atölyemizde."
        breadcrumb={breadcrumb}
      />

      {(["urun", "uretim"] as const).map((category, index) => (
        <Section key={category} tone={index === 0 ? "light" : "muted"} id={category}>
          <SectionHeading
            eyebrow={index === 0 ? "Ürünler" : "Üretim"}
            title={categoryLabels[category].title}
            description={categoryLabels[category].description}
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesByCategory(category).map((service, cardIndex) => (
              <Reveal key={service.slug} delay={Math.min(cardIndex, 5) * 0.06}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Section>
      ))}

      <CtaBand />

      <script {...jsonLdProps(breadcrumbJsonLd(breadcrumb))} />
    </>
  );
}
