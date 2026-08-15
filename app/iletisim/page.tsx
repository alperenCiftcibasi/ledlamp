import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon, socialIcons } from "@/components/ui/icons";
import { QuoteForm } from "@/components/QuoteForm";
import { breadcrumbJsonLd, jsonLdProps } from "@/lib/jsonld";
import { formattedAddress, site, whatsappLink } from "@/lib/site.config";

export const metadata: Metadata = {
  title: "İletişim",
  description: `${site.legalName} iletişim bilgileri: telefon, WhatsApp, e-posta ve atölye adresi. Tabela projeleriniz için bize ulaşın.`,
  alternates: { canonical: "/iletisim" },
};

const breadcrumb = [
  { label: "Ana Sayfa", href: "/" },
  { label: "İletişim", href: "/iletisim" },
];

const socialLabels: Record<keyof typeof socialIcons, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  youtube: "YouTube",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="İletişim"
        title="Bize ulaşın"
        description="Telefonla arayın, WhatsApp'tan yazın ya da atölyemize gelin. Projenizi birlikte değerlendirelim."
        breadcrumb={breadcrumb}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`tel:${site.contact.phoneHref}`}>
            <Phone className="size-4" aria-hidden="true" />
            {site.contact.phoneDisplay}
          </ButtonLink>
          <ButtonLink href={whatsappLink()} variant="ghost">
            <WhatsAppIcon className="size-4.5" />
            WhatsApp&apos;tan yazın
          </ButtonLink>
        </div>
      </PageHero>

      {/* İletişim kartları */}
      <Section tone="light">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <ContactCard icon={<Phone className="size-5" />} title="Telefon">
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="text-ink-900 transition-colors hover:text-brand-700"
            >
              {site.contact.phoneDisplay}
            </a>
          </ContactCard>

          <ContactCard icon={<WhatsAppIcon className="size-5" />} title="WhatsApp">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-900 transition-colors hover:text-brand-700"
            >
              {site.contact.whatsappDisplay}
            </a>
          </ContactCard>

          <ContactCard icon={<Mail className="size-5" />} title="E-posta">
            <div className="flex flex-col gap-1">
              {[site.contact.email, site.contact.emailAlt].map((address) => (
                <a
                  key={address}
                  href={`mailto:${address}`}
                  className="break-all text-ink-900 transition-colors hover:text-brand-700"
                >
                  {address}
                </a>
              ))}
            </div>
          </ContactCard>

          <ContactCard icon={<MapPin className="size-5" />} title="Atölye">
            <span className="text-ink-900">{formattedAddress()}</span>
          </ContactCard>
        </div>

        {/* Çalışma saatleri + harita */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-ink-950">
              <Clock className="size-5 text-brand-600" aria-hidden="true" />
              Çalışma saatleri
            </h2>
            <dl className="divide-y divide-ink-100 rounded-2xl border border-ink-200">
              {site.hours.map((entry) => (
                <div key={entry.days} className="flex items-center justify-between px-5 py-3.5">
                  <dt className="text-ink-700">{entry.days}</dt>
                  <dd className="font-medium text-ink-900">
                    {entry.opens && entry.closes ? `${entry.opens} – ${entry.closes}` : "Kapalı"}
                  </dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-8 mb-4 font-display text-xl font-semibold text-ink-950">
              Sosyal medya
            </h2>
            <div className="flex gap-2">
              {(Object.keys(socialIcons) as (keyof typeof socialIcons)[]).map((key) => {
                const Icon = socialIcons[key];
                return (
                  <a
                    key={key}
                    href={site.social[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={socialLabels[key]}
                    className="flex size-11 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white"
                  >
                    <Icon className="size-5" />
                  </a>
                );
              })}
            </div>

            <h2 className="mt-8 mb-3 font-display text-xl font-semibold text-ink-950">
              Hizmet bölgeleri
            </h2>
            <ul className="flex flex-wrap gap-2">
              {site.regions.map((region) => (
                <li
                  key={region}
                  className="rounded-full border border-ink-200 px-3.5 py-1.5 text-sm text-ink-700"
                >
                  {region}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <div className="h-full min-h-96 overflow-hidden rounded-2xl border border-ink-200">
              <iframe
                src={site.contact.mapEmbedUrl}
                title={`${site.name} atölye konumu`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full min-h-96"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Form */}
      <Section tone="muted">
        <SectionHeading
          eyebrow="Mesaj gönderin"
          title="Projenizi yazın, size dönelim"
          description="Formu doldurmanız yeterli; en geç bir iş günü içinde dönüş yapıyoruz."
          align="center"
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <QuoteForm />
        </div>
      </Section>

      <script {...jsonLdProps(breadcrumbJsonLd(breadcrumb))} />
    </>
  );
}

function ContactCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-ink-200 p-6">
      <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
        {icon}
      </span>
      <h2 className="mb-1.5 font-display text-base font-semibold text-ink-950">{title}</h2>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}
