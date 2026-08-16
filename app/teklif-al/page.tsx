import type { Metadata } from "next";
import { Check, Clock, Phone } from "lucide-react";

import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { QuoteForm } from "@/components/QuoteForm";
import { breadcrumbJsonLd, jsonLdProps } from "@/lib/jsonld";
import { paramlariCoz, teklifOnDoldur } from "@/lib/fiyat";
import { site, whatsappLink } from "@/lib/site.config";

export const metadata: Metadata = {
  title: "Teklif Al",
  description:
    "Tabela projeniz için ücretsiz teklif alın. Cephe fotoğrafınızı ve ölçünüzü paylaşın, aynı gün fiyat aralığı verelim.",
  alternates: { canonical: "/teklif-al" },
};

const breadcrumb = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Teklif Al", href: "/teklif-al" },
];

const expectations = [
  "Formu doldurduktan sonra genellikle aynı gün, en geç bir iş günü içinde dönüş yapıyoruz.",
  "İlk aşamada fiyat aralığı veriyoruz; kesin fiyat için ücretsiz keşif yapıyoruz.",
  "Cephe fotoğrafınız varsa üzerine ölçekli tabela görselini hazırlayıp gösteriyoruz.",
  "Teklif kalem kalem hazırlanır: malzeme, aydınlatma, montaj ve varsa söküm ayrı gösterilir.",
];

export default async function QuotePage({
  searchParams,
}: {
  // Next 16: searchParams bir Promise; senkron erişim kaldırıldı.
  // Bu prop'u okumak sayfayı statikten dinamik render'a geçirir — form
  // sayfası olduğu ve veri çekmediği için kabul edilen bir maliyet.
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // Fiyat hesaplayıcıdan gelindiyse formu ön doldur.
  // Aralık burada YENİDEN hesaplanır; URL'den fiyat kabul edilmez.
  const durum = paramlariCoz(await searchParams);
  const baslangic = durum ? teklifOnDoldur(durum) : undefined;

  return (
    <>
      <PageHero
        eyebrow="Teklif"
        title="Projenizi anlatın, fiyatı birlikte netleştirelim"
        description="Aşağıdaki formu doldurmanız yeterli. Ölçüyü bilmiyorsanız sorun değil — cephe fotoğrafı bile başlangıç için yeterli oluyor."
        breadcrumb={breadcrumb}
      />

      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div id="teklif-formu" className="lg:col-span-7 scroll-mt-24">
            {baslangic && (
              <p className="mb-5 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-[0.95rem] leading-relaxed text-ink-700">
                Fiyat hesaplayıcıdaki seçimleriniz forma aktarıldı. Dilediğiniz
                alanı değiştirebilirsiniz.
              </p>
            )}
            <QuoteForm baslangic={baslangic} />
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2 className="mb-5 font-display text-xl font-semibold text-ink-950">
                Teklif sürecinde ne oluyor?
              </h2>
              <ul className="space-y-4">
                {expectations.map((item) => (
                  <li key={item} className="flex items-start gap-3 leading-relaxed text-ink-600">
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-100">
                      <Check className="size-3 text-brand-700" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-ink-200 bg-white p-6">
                <p className="mb-1 flex items-center gap-2 font-display text-lg font-semibold text-ink-950">
                  <Clock className="size-5 text-brand-600" aria-hidden="true" />
                  Acele mi ediyorsunuz?
                </p>
                <p className="mb-5 leading-relaxed text-ink-600">
                  Formu beklemeden doğrudan ulaşın; cephe fotoğrafını WhatsApp&apos;tan gönderirseniz
                  fiyat aralığını hemen paylaşabiliriz.
                </p>
                <div className="flex flex-col gap-3">
                  <ButtonLink href={whatsappLink()} variant="whatsapp">
                    <WhatsAppIcon className="size-4.5" />
                    WhatsApp&apos;tan yazın
                  </ButtonLink>
                  <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="outline">
                    <Phone className="size-4" aria-hidden="true" />
                    {site.contact.phoneDisplay}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <script {...jsonLdProps(breadcrumbJsonLd(breadcrumb))} />
    </>
  );
}
