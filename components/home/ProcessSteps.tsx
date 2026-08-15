import { ArrowRight } from "lucide-react";

import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/content";

export function ProcessSteps({ withCta = true }: { withCta?: boolean }) {
  return (
    <Section tone="light">
      <SectionHeading
        eyebrow="Nasıl çalışır?"
        title="Dört adımda cephenizde"
        description="İlk aramadan montaja kadar süreci nasıl yürüttüğümüzü baştan biliyorsunuz; her aşamada ne olacağı yazılı olarak paylaşılır."
      />

      <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, index) => (
          <li key={step.step}>
            <Reveal delay={index * 0.08} className="h-full">
              <div className="relative h-full rounded-2xl border border-ink-200 bg-white p-6">
                {/* Adımlar arası bağlantı çizgisi (yalnızca geniş ekran) */}
                {index < processSteps.length - 1 && (
                  <span
                    className="absolute top-11 -right-3 hidden h-px w-6 bg-ink-200 lg:block"
                    aria-hidden="true"
                  />
                )}

                <span className="mb-5 flex size-12 items-center justify-center rounded-xl bg-ink-950 font-display text-lg font-semibold text-white">
                  {step.step}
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

      {withCta && (
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/nasil-calisir" variant="outline">
            Süreci ayrıntılı incele
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      )}
    </Section>
  );
}
