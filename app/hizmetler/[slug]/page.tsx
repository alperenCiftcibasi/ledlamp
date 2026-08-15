import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";

import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { ServiceIcon, WhatsAppIcon } from "@/components/ui/icons";
import { SignMockup } from "@/components/SignMockup";
import { GalleryCard } from "@/components/gallery/GalleryCard";
import { CtaBand } from "@/components/home/CtaBand";
import { ServiceCard } from "@/components/home/ServiceGrid";
import { accentStyles } from "@/lib/accent";
import { cn } from "@/lib/cn";
import { galleryItems } from "@/lib/gallery";
import { breadcrumbJsonLd, faqJsonLd, jsonLdProps, serviceJsonLd } from "@/lib/jsonld";
import { getService, relatedServices, services } from "@/lib/services";
import { whatsappLink } from "@/lib/site.config";

/** 10 hizmet sayfasının tamamı derleme anında statik üretilir. */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata(
  props: PageProps<"/hizmetler/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getService(slug);

  if (!service) return {};

  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: { canonical: `/hizmetler/${service.slug}` },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      url: `/hizmetler/${service.slug}`,
      type: "article",
    },
  };
}

export default async function ServiceDetailPage(props: PageProps<"/hizmetler/[slug]">) {
  const { slug } = await props.params;
  const service = getService(slug);

  if (!service) notFound();

  const accent = accentStyles[service.accent];
  const related = relatedServices(service);
  const examples = galleryItems.filter((item) => item.service === service.slug);

  const breadcrumb = [
    { label: "Ana Sayfa", href: "/" },
    { label: "Hizmetler", href: "/hizmetler" },
    { label: service.title, href: `/hizmetler/${service.slug}` },
  ];

  return (
    <>
      <PageHero
        eyebrow={service.category === "urun" ? "Tabela ürünü" : "Üretim hizmeti"}
        title={service.title}
        description={service.intro}
        breadcrumb={breadcrumb}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/teklif-al">
            Bu hizmet için teklif al
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink
            href={whatsappLink(`Merhaba, ${service.title} hakkında bilgi almak istiyorum.`)}
            variant="ghost"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp&apos;tan sorun
          </ButtonLink>
        </div>
      </PageHero>

      {/* Açıklama + teknik özellikler */}
      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-4">
              <span
                className={cn(
                  "flex size-14 items-center justify-center rounded-2xl",
                  accent.chip,
                )}
              >
                <ServiceIcon name={service.icon} className="size-7 text-ink-800" />
              </span>
              <h2 className="font-display text-2xl font-semibold text-ink-950">
                {service.title} nedir, nasıl üretilir?
              </h2>
            </div>

            <div className="space-y-5">
              {service.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-lg leading-relaxed text-ink-600">
                  {paragraph}
                </p>
              ))}
            </div>

            <h3 className="mt-10 mb-4 font-display text-xl font-semibold text-ink-950">
              Kullanım alanları
            </h3>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {service.applications.map((application) => (
                <li key={application} className="flex items-start gap-2.5 text-ink-600">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-50">
                    <Check className="size-3 text-brand-700" aria-hidden="true" />
                  </span>
                  {application}
                </li>
              ))}
            </ul>
          </div>

          {/* Teknik özellik tablosu */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-2xl border border-ink-200">
                <div className={cn("h-1", accent.bar)} aria-hidden="true" />
                <div className="bg-ink-50 px-6 py-4">
                  <h2 className="font-display text-lg font-semibold text-ink-950">
                    Teknik özellikler
                  </h2>
                </div>
                <dl className="divide-y divide-ink-100 bg-white">
                  {service.specs.map((spec) => (
                    <div key={spec.label} className="grid grid-cols-5 gap-4 px-6 py-3.5">
                      <dt className="col-span-2 text-sm font-medium text-ink-500">{spec.label}</dt>
                      <dd className="col-span-3 text-sm text-ink-900">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-ink-200">
                <SignMockup
                  text={service.navTitle.split(" ")[0]}
                  accent={service.accent}
                  style={service.mockupStyle}
                  className="aspect-16/9"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Avantajlar */}
      <Section tone="muted">
        <SectionHeading
          eyebrow="Öne çıkanlar"
          title={`${service.title} işinde neye dikkat ediyoruz?`}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {service.highlights.map((highlight, index) => (
            <Reveal key={highlight.title} delay={Math.min(index, 3) * 0.06}>
              <div className="h-full rounded-2xl bg-white p-6 shadow-sm shadow-ink-950/5">
                <span
                  className={cn("mb-4 block h-1 w-10 rounded-full", accent.bar)}
                  aria-hidden="true"
                />
                <h3 className="mb-2 font-display text-lg font-semibold text-ink-950">
                  {highlight.title}
                </h3>
                <p className="leading-relaxed text-ink-600">{highlight.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Üretim akışı */}
      <Section tone="light">
        <SectionHeading eyebrow="Üretim akışı" title="Siparişten teslime" />

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-ink-200 bg-white p-6">
                  <span className="mb-4 flex size-10 items-center justify-center rounded-xl bg-ink-950 font-display text-sm font-semibold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-2 font-display text-lg font-semibold text-ink-950">
                    {step.title}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-ink-600">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Bu hizmetle yapılmış işler */}
      {examples.length > 0 && (
        <Section tone="muted">
          <SectionHeading
            eyebrow="Örnek işler"
            title={`${service.title} uygulamalarımız`}
            description="Farklı sektörlerde tamamladığımız çalışmalardan bir seçki."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {examples.map((item, index) => (
              <Reveal key={item.id} delay={Math.min(index, 3) * 0.06}>
                <GalleryCard item={item} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Hizmete özel SSS */}
      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Sık sorulanlar"
              title={`${service.title} hakkında merak edilenler`}
            />
          </div>
          <div className="lg:col-span-7">
            <Accordion items={service.faq} />
          </div>
        </div>
      </Section>

      {/* İlgili hizmetler */}
      {related.length > 0 && (
        <Section tone="muted">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="İlgili hizmetler"
              title="Bunlar da ilginizi çekebilir"
              className="mb-0"
            />
            <Link
              href="/hizmetler"
              className="flex shrink-0 items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800"
            >
              Tüm hizmetler
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </Section>
      )}

      <CtaBand
        title={`${service.title} için teklif alın`}
        description="Ölçünüzü ve cephe fotoğrafınızı paylaşın; aynı gün fiyat aralığı, keşif sonrası kesin teklif verelim."
      />

      <script {...jsonLdProps(serviceJsonLd(service))} />
      <script {...jsonLdProps(breadcrumbJsonLd(breadcrumb))} />
      <script {...jsonLdProps(faqJsonLd(service.faq))} />
    </>
  );
}
