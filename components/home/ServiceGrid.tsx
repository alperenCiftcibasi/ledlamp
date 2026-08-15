import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/icons";
import { accentStyles } from "@/lib/accent";
import { cn } from "@/lib/cn";
import { services, type Service } from "@/lib/services";

export function ServiceGrid() {
  return (
    <Section tone="light" id="hizmetler">
      <SectionHeading
        eyebrow="Hizmetlerimiz"
        title="Tabelanın her aşaması tek atölyede"
        description="Cepheye monte edilen bitmiş ürünlerden, kendi imalatınız için verdiğimiz fason kesim ve kaynak hizmetlerine kadar on ayrı başlıkta üretim yapıyoruz."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.slug} delay={Math.min(index, 5) * 0.06}>
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  const accent = accentStyles[service.accent];

  return (
    <Link
      href={`/hizmetler/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink-300 hover:shadow-xl hover:shadow-ink-950/8"
    >
      {/* Aksan şeridi — logodaki LED ışın renklerinden */}
      <span
        className={cn(
          "absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
          accent.bar,
        )}
        aria-hidden="true"
      />

      <span
        className={cn(
          "mb-5 flex size-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
          accent.chip,
        )}
      >
        <ServiceIcon name={service.icon} className="size-6 text-ink-800" />
      </span>

      <h3 className="mb-2 font-display text-xl font-semibold text-ink-950">{service.title}</h3>
      <p className="flex-1 text-[0.95rem] leading-relaxed text-ink-600">{service.summary}</p>

      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
        Detayları gör
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
