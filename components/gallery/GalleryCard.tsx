import Link from "next/link";
import { MapPin } from "lucide-react";

import { SignMockup } from "@/components/SignMockup";
import type { GalleryItem } from "@/lib/gallery";

/**
 * Referans işi kartı.
 * Gerçek fotoğraf gelene kadar görsel alan <SignMockup /> ile doldurulur;
 * item.image dolduğunda burada <Image /> ile değiştirilecek.
 */
export function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-ink-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-950/8">
      <Link href={`/hizmetler/${item.service}`} className="block">
        <div className="overflow-hidden">
          <SignMockup
            text={item.title}
            accent={item.accent}
            style={item.style}
            className="transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-5">
          <div className="mb-2 flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-ink-950">{item.title}</h3>
            <span className="shrink-0 rounded-full bg-ink-100 px-2.5 py-1 text-xs font-medium text-ink-600">
              {item.sector}
            </span>
          </div>

          <p className="mb-3 flex items-center gap-1.5 text-sm text-ink-500">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            {item.city}
          </p>

          <ul className="flex flex-wrap gap-1.5">
            {item.materials.map((material) => (
              <li
                key={material}
                className="rounded-full border border-ink-200 px-2.5 py-1 text-xs text-ink-600"
              >
                {material}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  );
}
