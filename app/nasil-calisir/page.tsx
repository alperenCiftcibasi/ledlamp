import type { Metadata } from "next";

import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { MachinePark } from "@/components/home/MachinePark";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaBand } from "@/components/home/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { breadcrumbJsonLd, faqJsonLd, jsonLdProps } from "@/lib/jsonld";
import { generalFaq } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nasıl Çalışır?",
  description:
    "Ölçü ve keşiften tasarıma, üretimden montaja kadar tabela sürecinin dört adımı. Teslim süreleri, ödeme ve garanti koşulları.",
  alternates: { canonical: "/nasil-calisir" },
};

const breadcrumb = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Nasıl Çalışır?", href: "/nasil-calisir" },
];

/** Sürecin dışında ayrıca netleştirilmesi gereken pratik başlıklar. */
const practicalNotes = [
  {
    title: "Ne kadar sürede teslim edilir?",
    body: "Pleksi kutu harf 5–8, alüminyum ve paslanmaz harf 6–10, vakum pleksi 7–12 iş günü. Süre onaylı görselden itibaren işler; acil işlerde öncelikli üretim seçeneğimiz var.",
  },
  {
    title: "Ödeme nasıl planlanır?",
    body: "Sipariş onayında peşinat, teslimde bakiye. Kurumsal müşterilerle vadeli çalışıyor, kredi kartına taksit imkânı sunuyoruz.",
  },
  {
    title: "Belediye izni kimin sorumluluğunda?",
    body: "Başvuru işletme sahibi adına yapılır. Gereken ölçekli görsel ve teknik çizimleri biz hazırlar, süreçte yönlendirme yaparız.",
  },
  {
    title: "Garanti neleri kapsıyor?",
    body: "LED modül, güç kaynağı ve montaj işçiliği 2 yıl garantilidir. Fiziksel darbe ve doğal afet kaynaklı hasarlar kapsam dışıdır; bu durumlarda da onarım desteği veriyoruz.",
  },
  {
    title: "Uzak illerde nasıl çalışıyorsunuz?",
    body: "Ölçüyü sizin göndereceğiniz fotoğraf ve ölçülerle alır, üretimi tamamlayıp montaj şablonu ve bağlantı elemanlarıyla gönderiyoruz. Anlaşmalı montaj ekiplerimizin bulunduğu illerde kurulumu da üstleniyoruz.",
  },
  {
    title: "Mevcut tabelanın sökümü dahil mi?",
    body: "Talep edilirse eski tabelanın sökümü ve cephe onarımı da aynı ekiple yapılır, teklif kaleminde ayrıca gösterilir.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="Süreç"
        title="İlk aramadan montaja kadar ne oluyor?"
        description="Tabela işinde en sık yaşanan sorun, sürecin belirsiz olması. Biz her aşamada ne yapılacağını, ne kadar süreceğini ve neyin ne kadar tutacağını baştan yazılı olarak paylaşıyoruz."
        breadcrumb={breadcrumb}
      />

      <ProcessSteps withCta={false} />

      <Section tone="muted">
        <SectionHeading
          eyebrow="Pratik başlıklar"
          title="Sürecin sık atlanan detayları"
          description="Teklif aşamasında en çok sorulan ama çoğu zaman geç konuşulan konular."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {practicalNotes.map((note, index) => (
            <Reveal key={note.title} delay={Math.min(index, 5) * 0.06}>
              <div className="h-full rounded-2xl bg-white p-6 shadow-sm shadow-ink-950/5">
                <h3 className="mb-2 font-display text-lg font-semibold text-ink-950">
                  {note.title}
                </h3>
                <p className="leading-relaxed text-ink-600">{note.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <MachinePark />

      <FaqSection
        eyebrow="Diğer sorular"
        title="Aklınıza takılan başka bir şey var mı?"
        description="Süreçle ilgili en sık gelen soruların cevaplarını burada topladık."
      />

      <CtaBand />

      <script {...jsonLdProps(breadcrumbJsonLd(breadcrumb))} />
      <script {...jsonLdProps(faqJsonLd(generalFaq))} />
    </>
  );
}
