import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { FeatureIcon, type FeatureIconName } from "@/components/ui/icons";
import { valueProps } from "@/lib/content";
import { site } from "@/lib/site.config";

export function WhyUs() {
  return (
    <Section tone="muted">
      <SectionHeading
        eyebrow={`Neden ${site.name}?`}
        title="Aracı yok, üretim bizde"
        description="Kesimden montaja kadar her adım kendi ekibimizde olduğu için fiyatı da teslim tarihini de doğrudan biz taahhüt ediyoruz."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {valueProps.map((item, index) => (
          <Reveal key={item.title} delay={Math.min(index, 5) * 0.06}>
            <div className="flex h-full gap-4 rounded-2xl bg-white p-6 shadow-sm shadow-ink-950/5">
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
  );
}
