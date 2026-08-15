"use client";

import { useState } from "react";

import { GalleryCard } from "./GalleryCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { galleryCategories, galleryItems, type GalleryCategory } from "@/lib/gallery";

export function GalleryFilter() {
  const [active, setActive] = useState<GalleryCategory | "tumu">("tumu");

  const visible =
    active === "tumu" ? galleryItems : galleryItems.filter((item) => item.category === active);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="İş kategorileri">
        {galleryCategories.map((category) => {
          const selected = active === category.value;

          return (
            <button
              key={category.value}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(category.value)}
              className={cn(
                "cursor-pointer rounded-full border px-5 py-2.5 text-[0.95rem] font-medium transition-all",
                selected
                  ? "border-ink-950 bg-ink-950 text-white"
                  : "border-ink-200 bg-white text-ink-700 hover:border-ink-400",
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, index) => (
          // key'e kategori eklenince filtre değişiminde kartlar yeniden animasyona girer
          <Reveal key={`${active}-${item.id}`} delay={Math.min(index, 5) * 0.05}>
            <GalleryCard item={item} />
          </Reveal>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-10 text-center text-ink-500">Bu kategoride henüz iş eklenmedi.</p>
      )}
    </>
  );
}
