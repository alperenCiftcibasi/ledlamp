"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

import { cn } from "@/lib/cn";

/**
 * İki görseli ortadaki tutamakla karşılaştıran kaydırıcı.
 *
 * Mekanizma bilinçli olarak native `<input type="range">` üzerine kurulu:
 * sürükleme, dokunma, ok tuşlarıyla gezinme ve ekran okuyucu desteği
 * tarayıcıdan bedava geliyor. Elle pointer olayı yazsaydık üçünü de kendimiz
 * kurmamız ve mobilde kaydırma çakışmasını çözmemiz gerekirdi.
 *
 * Range görünmez (`opacity-0`); görünen çizgi ve yuvarlak tutamak ayrı
 * çiziliyor ve `deger`'e göre konumlanıyor.
 */
export function CompareSlider({
  sol,
  sag,
  solEtiket,
  sagEtiket,
  erisilebilirAd,
  className,
}: {
  sol: React.ReactNode;
  sag: React.ReactNode;
  solEtiket: string;
  sagEtiket: string;
  /** Ekran okuyucunun duyuracağı ad, ör. "Pleksi Kutu Harf karşılaştırması". */
  erisilebilirAd: string;
  className?: string;
}) {
  const [deger, setDeger] = useState(50);

  return (
    <div
      className={cn(
        "group relative aspect-4/3 w-full overflow-hidden select-none",
        className,
      )}
    >
      {/* Sol taraf — tam görünür, sağdaki üzerine biniyor */}
      <div className="absolute inset-0">{sol}</div>

      {/* Sağ taraf — tutamağın sağında kalan kısım */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${deger}%)` }}
      >
        {sag}
      </div>

      {/* Köşe etiketleri */}
      <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
        {solEtiket}
      </span>
      <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
        {sagEtiket}
      </span>

      {/* Ayırıcı çizgi */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/90"
        style={{ left: `${deger}%`, transform: "translateX(-50%)" }}
        aria-hidden="true"
      />

      {/* Tutamak */}
      <div
        className="pointer-events-none absolute top-1/2 flex size-11 items-center justify-center rounded-full border-2 border-white bg-black/45 text-white shadow-lg backdrop-blur-sm transition-transform group-hover:scale-105"
        style={{ left: `${deger}%`, transform: "translate(-50%, -50%)" }}
        aria-hidden="true"
      >
        <MoveHorizontal className="size-4.5" />
      </div>

      {/* Görünmez ama gerçek kontrol: sürükleme + klavye + ekran okuyucu */}
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={deger}
        onChange={(olay) => setDeger(Number(olay.target.value))}
        aria-label={erisilebilirAd}
        // `deger` = tutamağın soldan uzaklığı = SOLDAKİ görselin görünen payı.
        // clip-path sağdaki görseli `deger`% içeriden başlattığı için sağdaki
        // görselin payı (100 - deger) olur.
        aria-valuetext={`${solEtiket} %${deger}, ${sagEtiket} %${100 - deger}`}
        className="absolute inset-0 size-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />
    </div>
  );
}
