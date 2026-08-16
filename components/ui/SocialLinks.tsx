"use client";

import { useRef, useState } from "react";

import { socialIcons } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/**
 * Sosyal medya butonları.
 *
 * Hesaplar henüz açılmadığı için bunlar link DEĞİL, buton: tıklanınca
 * "Çok Yakında!" mesajı gösteriyorlar. Boş bir profile yönlendirmek ya da
 * `href="#"` bırakmak kullanıcıyı yanıltırdı.
 *
 * Hesaplar hazır olunca `lib/site.config.ts`'teki `social` adresleri doldurulup
 * bu bileşen tekrar `<a>` etiketlerine çevrilecek.
 */

const etiketler: Record<keyof typeof socialIcons, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  youtube: "YouTube",
};

const MESAJ_SURESI_MS = 2500;

export function SocialLinks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [acilanHesap, setAcilanHesap] = useState<string | null>(null);
  const zamanlayici = useRef<ReturnType<typeof setTimeout> | null>(null);

  function gosterMesaj(hesap: string) {
    if (zamanlayici.current) clearTimeout(zamanlayici.current);
    setAcilanHesap(hesap);
    zamanlayici.current = setTimeout(() => setAcilanHesap(null), MESAJ_SURESI_MS);
  }

  const koyu = tone === "dark";

  return (
    <div>
      <div className="flex gap-2">
        {(Object.keys(socialIcons) as (keyof typeof socialIcons)[]).map((anahtar) => {
          const Icon = socialIcons[anahtar];

          return (
            <button
              key={anahtar}
              type="button"
              onClick={() => gosterMesaj(etiketler[anahtar])}
              aria-label={`${etiketler[anahtar]} — çok yakında`}
              className={cn(
                "flex cursor-pointer items-center justify-center rounded-full border transition-colors",
                koyu
                  ? "size-10 border-white/10 text-ink-300 hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                  : "size-11 border-ink-200 text-ink-700 hover:border-brand-600 hover:bg-brand-600 hover:text-white",
              )}
            >
              <Icon className={koyu ? "size-4.5" : "size-5"} />
            </button>
          );
        })}
      </div>

      {/* Mesaj alanı her zaman DOM'da: açılıp kapanırken yerleşim zıplamasın */}
      <p
        aria-live="polite"
        className={cn(
          "mt-2.5 text-sm transition-opacity duration-200",
          acilanHesap ? "opacity-100" : "opacity-0",
          koyu ? "text-brand-300" : "text-brand-700",
        )}
      >
        {acilanHesap ? `${acilanHesap} hesabımız çok yakında!` : " "}
      </p>
    </div>
  );
}
