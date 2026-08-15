import { ArrowRight, Check } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SignMockup } from "@/components/SignMockup";
import { site, whatsappLink } from "@/lib/site.config";

const trustPoints = [
  "Kendi atölyemizde üretim",
  "Ücretsiz keşif ve ölçü",
  "2 yıl garanti",
];

export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink-950">
      {/* Cephe dokusu ve LED parıltısı */}
      <div className="absolute inset-0 grid-texture opacity-60" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 h-[42rem] w-[72rem] -translate-x-1/2 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, var(--color-brand-500) 34%, transparent), transparent 68%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 bottom-0 h-96 w-96 opacity-45"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in srgb, var(--color-spectrum-teal) 40%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative py-16 sm:py-20 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pr-4 pl-2 text-sm font-medium text-ink-200 backdrop-blur-sm">
              <span className="spectrum-bar h-1.5 w-10 rounded-full" aria-hidden="true" />
              {site.tagline}
            </p>

            <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
              Işıklı tabela ve kutu harfte{" "}
              <span className="relative text-brand-400 text-glow">tasarımdan montaja</span> tek adres
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">
              Pleksi logo, kutu harf, paslanmaz krom ve alüminyum tabelaları kendi atölyemizde
              üretiyoruz. CNC kesim, fiber lazer, vakum pleksi ve lazer kaynak süreçlerinin tamamı
              tek çatı altında — aracı yok, sürprizli maliyet yok.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/teklif-al" size="lg">
                Ücretsiz Teklif Al
                <ArrowRight className="size-5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={whatsappLink()} variant="ghost" size="lg">
                <WhatsAppIcon className="size-5" />
                WhatsApp&apos;tan yazın
              </ButtonLink>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-ink-300">
                  <span className="flex size-5 items-center justify-center rounded-full bg-brand-600/20">
                    <Check className="size-3 text-brand-400" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <HeroComposition />
        </div>

        {/* Rakamlarla firma */}
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-10 lg:mt-20 lg:grid-cols-4">
          {site.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-3xl font-semibold text-white sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-sm text-ink-400">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/** Üç tabela mockup'ından oluşan derinlikli kompozisyon. */
function HeroComposition() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50">
        <SignMockup text="LedLamp" accent="blue" style="glow" className="aspect-[5/3]" />
      </div>

      <div className="absolute -bottom-8 -left-4 w-40 overflow-hidden rounded-2xl border border-white/10 shadow-xl shadow-black/50 sm:-left-8 sm:w-52">
        <SignMockup text="Vera" accent="yellow" style="metal" className="aspect-4/3" />
      </div>

      <div className="absolute -top-6 -right-3 w-32 overflow-hidden rounded-2xl border border-white/10 shadow-xl shadow-black/50 sm:-right-6 sm:w-40">
        <SignMockup text="Atlas" accent="teal" style="halo" className="aspect-square" />
      </div>
    </div>
  );
}
