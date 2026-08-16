import type { Metadata } from "next";

import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SignMockup } from "@/components/SignMockup";
import { MachinePark } from "@/components/home/MachinePark";
import { CtaBand } from "@/components/home/CtaBand";
import { FeatureIcon, type FeatureIconName } from "@/components/ui/icons";
import { milestones, valueProps } from "@/lib/content";
import { breadcrumbJsonLd, jsonLdProps } from "@/lib/jsonld";
import { site } from "@/lib/site.config";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "LedLamp; pleksi, alüminyum ve paslanmaz tabela üretiminde kesimden montaja tüm süreci kendi atölyesinde yürüten bir reklam ve tabela firmasıdır.",
  alternates: { canonical: "/hakkimizda" },
};

const breadcrumb = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Hakkımızda", href: "/hakkimizda" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Hakkımızda"
        title="Tabelayı biz üretiyoruz, başkasına yaptırmıyoruz"
        description={`${site.name}, LED tabanlı reklam tabelaları ve türevlerini üreten bir imalat atölyesidir. Kesim, şekillendirme, kaynak, boya ve montaj süreçlerinin tamamı kendi ekibimizde.`}
        breadcrumb={breadcrumb}
      />

      {/* Hikâye */}
      <Section tone="light">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Biz kimiz?" title="Atölyeden çıkan iş, sözü verilen iş" />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-600">
              <p>
                Tabela sektöründe en sık karşılaşılan sorun, işin birden fazla atölyeye
                bölünmesidir. Kesim bir yerde, kaynak başka yerde, boya bir başka yerde yapıldığında
                hem teslim tarihi kimsenin kontrolünde olmaz hem de bir aksaklıkta sorumluluk
                dağılır.
              </p>
              <p>
                Biz bu yüzden makine yatırımını adım adım yaparak tüm süreci içeri aldık. Bugün CNC
                router, fiber lazer, CO₂ lazer, vakum pres ve lazer kaynak aynı çatı altında
                çalışıyor. Verdiğimiz teslim tarihi, başka bir atölyenin iş yoğunluğuna bağlı
                değil.
              </p>
              <p>
                Kullandığımız malzemede de aynı yaklaşımı izliyoruz: LED modül ve güç kaynağında
                bilinen markaları tercih ediyoruz, çünkü bir tabelanın ömrünü belirleyen şey harfin
                görünüşü değil, arkasındaki elektrik.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl border border-ink-200">
              <SignMockup text="Led" accent="blue" style="glow" className="aspect-square" />
            </div>
            <div className="mt-8 overflow-hidden rounded-2xl border border-ink-200">
              <SignMockup text="Lamp" accent="teal" style="halo" className="aspect-square" />
            </div>
            <div className="-mt-4 overflow-hidden rounded-2xl border border-ink-200">
              <SignMockup text="Krom" accent="yellow" style="metal" className="aspect-square" />
            </div>
            <div className="mt-4 overflow-hidden rounded-2xl border border-ink-200">
              <SignMockup text="Pleksi" accent="red" style="flat" className="aspect-square" />
            </div>
          </div>
        </div>
      </Section>

      {/*
        Kilometre taşları — gerçek tarihler girilene kadar gizli.
        lib/content.ts içindeki `milestones` dizisi doldurulunca geri gelir.
      */}
      {milestones.length > 0 && (
      <Section tone="muted">
        <SectionHeading
          eyebrow="Yolculuğumuz"
          title="Adım adım büyüyen bir atölye"
          description="Her yatırım, dışarıdan aldığımız bir hizmeti içeri almak için yapıldı."
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {milestones.map((milestone, index) => (
            <li key={milestone.year}>
              <Reveal delay={index * 0.07} className="h-full">
                <div className="h-full rounded-2xl bg-white p-6 shadow-sm shadow-ink-950/5">
                  <span className="spectrum-bar mb-4 block h-1 w-10 rounded-full" aria-hidden="true" />
                  <p className="mb-2 font-display text-xl font-semibold text-brand-700">
                    {milestone.year}
                  </p>
                  <h3 className="mb-2 font-display text-base font-semibold text-ink-950">
                    {milestone.title}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-ink-600">{milestone.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>
      )}

      {/* Çalışma ilkeleri */}
      <Section tone="light">
        <SectionHeading
          eyebrow="Çalışma ilkelerimiz"
          title="Müşterinin yaşamasını istemediğimiz sürprizler"
          description="Bu maddelerin her biri, sektörde sık yaşanan bir sorunun karşılığı olarak var."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {valueProps.map((item, index) => (
            <Reveal key={item.title} delay={Math.min(index, 5) * 0.06}>
              <div className="flex h-full gap-4 rounded-2xl border border-ink-200 p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <FeatureIcon name={item.icon as FeatureIconName} className="size-5.5" />
                </span>
                <div>
                  <h3 className="mb-1.5 font-display text-lg font-semibold text-ink-950">
                    {item.title}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-ink-600">{item.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <MachinePark />
      <CtaBand />

      <script {...jsonLdProps(breadcrumbJsonLd(breadcrumb))} />
    </>
  );
}
