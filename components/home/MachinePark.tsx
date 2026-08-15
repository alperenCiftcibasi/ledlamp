import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { machinePark } from "@/lib/content";

export function MachinePark() {
  return (
    <Section tone="dark" className="overflow-hidden">
      <div className="absolute inset-0 grid-texture opacity-40" aria-hidden="true" />
      <div
        className="absolute top-1/2 -left-40 h-96 w-96 -translate-y-1/2 opacity-40"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in srgb, var(--color-brand-500) 45%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative">
        <SectionHeading
          tone="dark"
          eyebrow="Makine parkuru"
          title="Üretimi dışarıya vermiyoruz"
          description="Kesim, şekillendirme ve birleştirme için gereken makinelerin tamamı kendi atölyemizde. Bu yüzden teslim tarihi başka bir atölyenin yoğunluğuna bağlı kalmıyor."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {machinePark.map((machine, index) => (
            <Reveal key={machine.name} delay={Math.min(index, 5) * 0.06}>
              <Link
                href={`/hizmetler/${machine.service}`}
                className="group flex h-full flex-col bg-ink-950 p-6 transition-colors hover:bg-ink-900"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-white">{machine.name}</h3>
                  <ArrowUpRight
                    className="size-4.5 shrink-0 text-ink-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-400"
                    aria-hidden="true"
                  />
                </div>
                <p className="mb-3 font-mono text-sm text-brand-400">{machine.detail}</p>
                <p className="text-[0.95rem] leading-relaxed text-ink-400">{machine.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
