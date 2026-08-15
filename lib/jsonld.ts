/**
 * Yapılandırılmış veri (schema.org) üreticileri.
 * Çıktılar sayfalarda <script type="application/ld+json"> içine basılır.
 */

import type { Service } from "./services";
import { formattedAddress, site } from "./site.config";

const DAY_MAP: Record<string, string[]> = {
  "Pazartesi – Cuma": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  Cumartesi: ["Saturday"],
  Pazar: ["Sunday"],
};

/** LocalBusiness — firma kimliği, tüm sayfalarda kök layout üzerinden basılır. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}#business`,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: site.contact.phoneHref,
    email: site.contact.email,
    image: `${site.url}/logo/ledlamp-mark.png`,
    logo: `${site.url}/logo/ledlamp-mark.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.address.street,
      addressLocality: site.contact.address.locality,
      addressRegion: site.contact.address.region,
      postalCode: site.contact.address.postalCode,
      addressCountry: site.contact.address.country,
    },
    areaServed: site.regions.map((region) => ({ "@type": "Place", name: region })),
    openingHoursSpecification: site.hours
      .filter((entry) => entry.opens && entry.closes)
      .map((entry) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAY_MAP[entry.days] ?? [],
        opens: entry.opens,
        closes: entry.closes,
      })),
    sameAs: Object.values(site.social),
  };
}

/** Service — hizmet sayfalarında sunulan hizmeti tanımlar. */
export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seo.description,
    url: `${site.url}/hizmetler/${service.slug}`,
    serviceType: service.title,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${site.url}#business`,
      name: site.name,
      telephone: site.contact.phoneHref,
      address: formattedAddress(),
    },
    areaServed: site.regions.map((region) => ({ "@type": "Place", name: region })),
  };
}

/** BreadcrumbList — arama sonuçlarındaki kırıntı yolu. */
export function breadcrumbJsonLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${site.url}${item.href}`,
    })),
  };
}

/** FAQPage — SSS bölümlerinin zengin sonuç olarak görünmesini sağlar. */
export function faqJsonLd(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Sayfalarda tekrar eden script etiketini tek yerden üretir. */
export function jsonLdProps(data: object) {
  return {
    type: "application/ld+json" as const,
    dangerouslySetInnerHTML: { __html: JSON.stringify(data) },
  };
}
