import { ArrowRight } from "lucide-react";

import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { GalleryCard } from "@/components/gallery/GalleryCard";
import { galleryItems } from "@/lib/gallery";

export function WorkShowcase() {
  const featured = galleryItems.slice(0, 6);

  // Gerçek iş fotoğrafları eklenene kadar bölüm gizli: başlığı ve "Tüm işleri
  // gör" butonunu boş bir ızgarayla göstermek siteyi bozuk gösterirdi.
  // lib/gallery.ts'e kayıt eklenince kendiliğinden geri gelir.
  if (featured.length === 0) return null;

  return (
    <Section tone="muted">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="İşlerimiz"
          title="Cephede nasıl duruyor?"
          description="Farklı malzeme ve aydınlatma kurgularıyla tamamladığımız işlerden bir seçki."
          className="mb-0"
        />
        <ButtonLink href="/galeri" variant="outline" className="shrink-0">
          Tüm işleri gör
          <ArrowRight className="size-4" aria-hidden="true" />
        </ButtonLink>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((item, index) => (
          <Reveal key={item.id} delay={Math.min(index, 5) * 0.06}>
            <GalleryCard item={item} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
