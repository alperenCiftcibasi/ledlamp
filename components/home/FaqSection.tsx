import { Section, SectionHeading } from "@/components/ui/Section";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { generalFaq } from "@/lib/content";
import { whatsappLink } from "@/lib/site.config";

export function FaqSection({
  items = generalFaq,
  eyebrow = "Sık sorulan sorular",
  title = "Merak ettikleriniz",
  description = "Tabela sürecinde en çok sorulan başlıkları derledik. Aradığınız cevabı bulamazsanız yazın, aynı gün dönüş yapalım.",
}: {
  items?: readonly AccordionItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <Section tone="light">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />

          <div className="mt-8 rounded-2xl border border-ink-200 bg-ink-50 p-6">
            <p className="mb-4 text-[0.95rem] leading-relaxed text-ink-600">
              Sorunuzu doğrudan sormak isterseniz cephe fotoğrafınızı WhatsApp&apos;tan gönderin,
              yaklaşık fiyat aralığını hemen paylaşalım.
            </p>
            <ButtonLink href={whatsappLink()} variant="whatsapp" size="sm">
              <WhatsAppIcon className="size-4" />
              WhatsApp&apos;tan sorun
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Accordion items={items} />
        </div>
      </div>
    </Section>
  );
}
