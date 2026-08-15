import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/lib/services";

export default function NotFound() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="absolute inset-0 grid-texture opacity-50" aria-hidden="true" />
      <div
        className="absolute -top-24 left-1/2 h-80 w-[40rem] -translate-x-1/2 opacity-55"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, var(--color-brand-500) 38%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative text-center">
        <p className="font-display text-6xl font-semibold text-brand-400 text-glow sm:text-7xl">
          404
        </p>
        <h1 className="mt-5 text-3xl font-semibold text-white sm:text-4xl">
          Bu sayfanın ışığı sönmüş
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-ink-300">
          Aradığınız sayfa taşınmış veya hiç var olmamış olabilir. Aşağıdaki bağlantılardan devam
          edebilirsiniz.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Ana sayfaya dön
            <ArrowRight className="size-5" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/hizmetler" variant="ghost" size="lg">
            Hizmetlere göz at
          </ButtonLink>
        </div>

        <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-2">
          {services.map((service) => (
            <li key={service.slug}>
              <a
                href={`/hizmetler/${service.slug}`}
                className="block rounded-full border border-white/15 px-4 py-2 text-sm text-ink-300 transition-colors hover:border-brand-500 hover:text-white"
              >
                {service.navTitle}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
