import { ArrowRight, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site.config";

export function CtaBand({
  title = "Cephenize ne yakışır, birlikte bakalım",
  description = "Cephe fotoğrafınızı ve yaklaşık ölçünüzü gönderin; aynı gün fiyat aralığı, ücretsiz keşif sonrası kesin teklif verelim.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink-950 py-16 sm:py-20">
      <div className="absolute inset-0 grid-texture opacity-50" aria-hidden="true" />
      <div
        className="absolute inset-x-0 -bottom-24 h-72 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 50% 100% at 50% 100%, color-mix(in srgb, var(--color-brand-500) 40%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <span className="spectrum-bar mx-auto mb-6 block h-1 w-20 rounded-full" aria-hidden="true" />
          <h2 className="text-3xl font-semibold text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-300">
            {description}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/teklif-al" size="lg">
              Ücretsiz Teklif Al
              <ArrowRight className="size-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="ghost" size="lg">
              <Phone className="size-5" aria-hidden="true" />
              {site.contact.phoneDisplay}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
