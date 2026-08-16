"use client";

import { cn } from "@/lib/cn";

/**
 * Tek seçimli seçenek grubu.
 *
 * Native `<input type="radio">` + `<label>` kullanır: ok tuşuyla gezinme,
 * grup semantiği ve form davranışı tarayıcıdan bedava gelir — tek satır
 * klavye kodu yazmıyoruz. Radio görsel olarak `sr-only`, stil `peer-checked:`
 * ile label üzerinde.
 *
 * `GalleryFilter`'daki `role="tablist"` deseni bilinçli olarak
 * kopyalanmıyor: o bir filtre için doğru, form seçimi için semantik yanlış.
 */

export interface Secenek<T extends string> {
  deger: T;
  etiket: string;
  /** Etiketin altında görünen kısa açıklama. */
  aciklama?: string;
}

export function OptionGroup<T extends string>({
  ad,
  sira,
  baslik,
  ipucu,
  secenekler,
  deger,
  onChange,
  sutun = 3,
}: {
  /** Radio grubunun `name` özniteliği — sayfada benzersiz olmalı. */
  ad: string;
  /** "01" gibi sıra numarası. */
  sira: string;
  baslik: string;
  ipucu?: string;
  secenekler: readonly Secenek<T>[];
  deger: T;
  onChange: (yeni: T) => void;
  sutun?: 2 | 3;
}) {
  return (
    <fieldset>
      <legend className="mb-3 flex items-baseline gap-2.5">
        <span className="font-mono text-xs tracking-[0.14em] text-brand-300">{sira}</span>
        <span className="text-[0.95rem] font-medium text-white">{baslik}</span>
      </legend>

      <div className={cn("grid gap-2", sutun === 2 ? "grid-cols-2" : "grid-cols-3")}>
        {secenekler.map((secenek) => (
          <div key={secenek.deger} className="relative">
            <input
              type="radio"
              id={`${ad}-${secenek.deger}`}
              name={ad}
              value={secenek.deger}
              checked={deger === secenek.deger}
              onChange={() => onChange(secenek.deger)}
              className="peer sr-only"
            />
            <label
              htmlFor={`${ad}-${secenek.deger}`}
              className={cn(
                "flex h-11 cursor-pointer items-center justify-center rounded-xl border px-2 text-center",
                "border-white/10 bg-white/5 text-[0.9rem] text-ink-300 transition-colors",
                "hover:border-white/25 hover:text-white",
                "peer-checked:border-brand-400 peer-checked:bg-brand-500/20 peer-checked:font-medium peer-checked:text-white",
                // Radio gizli olduğu için odak halkasını label taşır
                "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-300",
                secenek.aciklama && "h-auto flex-col gap-0.5 py-2.5",
              )}
            >
              {secenek.etiket}
              {secenek.aciklama && (
                <span className="text-xs text-ink-400 peer-checked:text-ink-300">
                  {secenek.aciklama}
                </span>
              )}
            </label>
          </div>
        ))}
      </div>

      {ipucu && <p className="mt-2 text-xs leading-relaxed text-ink-400">{ipucu}</p>}
    </fieldset>
  );
}
