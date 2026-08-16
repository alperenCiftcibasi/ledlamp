import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SignMockup } from "@/components/SignMockup";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { Container } from "@/components/ui/Container";
import { harfCesitleri } from "@/lib/harf-cesitleri";

/**
 * "Kutu Harf Çeşitleri" şeridi.
 *
 * Koyu başlık bandı + yatay kaydırılan kart sırası. Her kartta aynı harfin
 * iki hali, ortadaki tutamakla karşılaştırılıyor (bkz. CompareSlider).
 *
 * Kartlar `Section` sarmalayıcısını kullanmıyor: şerit kenardan kenara
 * kayabilmeli, `Container`'ın yatay dolgusu kaydırmayı kesiyor.
 */
export function LetterTypes() {
  return (
    <section id="kutu-harf-cesitleri" className="bg-white">
      {/* Koyu başlık bandı */}
      <div className="bg-ink-900 py-4">
        <Container>
          <h2 className="text-center font-display text-lg font-semibold tracking-[0.08em] text-white uppercase">
            Kutu Harf Çeşitleri
          </h2>
        </Container>
      </div>

      <div className="py-8 sm:py-10">
        {/*
          Kaydırılabilir sıra. `snap-x` ile kartlar hizaya oturuyor, ilk ve son
          kartın kenara yapışmaması için sanal dolgu elemanları var.
        */}
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
          <div className="w-1 shrink-0 sm:w-3" aria-hidden="true" />

          {harfCesitleri.map((cesit) => (
            <article
              key={cesit.slug}
              className="w-64 shrink-0 snap-start overflow-hidden rounded-2xl border border-ink-200 bg-white sm:w-72"
            >
              <CompareSlider
                erisilebilirAd={`${cesit.baslik}: ${cesit.sol.etiket} ve ${cesit.sag.etiket} karşılaştırması`}
                solEtiket={cesit.sol.etiket}
                sagEtiket={cesit.sag.etiket}
                sol={
                  <SignMockup
                    text={cesit.harf}
                    accent={cesit.accent}
                    style={cesit.sol.stil}
                    className="size-full"
                  />
                }
                sag={
                  <SignMockup
                    text={cesit.harf}
                    accent={cesit.accent}
                    style={cesit.sag.stil}
                    className="size-full"
                  />
                }
              />

              <div className="p-4 text-center">
                {/*
                  Kartın tamamı bilinçli olarak link DEĞİL: görselin üzerini
                  kaplayan bir link katmanı kaydırıcının sürüklenmesini
                  engellerdi. Yalnızca başlık tıklanabilir.
                */}
                <h3 className="font-display font-semibold text-ink-950">
                  <Link
                    href={`/hizmetler/${cesit.slug}`}
                    className="transition-colors hover:text-brand-700"
                  >
                    {cesit.baslik}
                  </Link>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-600">
                  {cesit.altBaslik}
                </p>
              </div>
            </article>
          ))}

          <div className="w-1 shrink-0 sm:w-3" aria-hidden="true" />
        </div>

        <Container className="mt-4">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-ink-500">
            <span>Görselleri sürükleyerek karşılaştırın.</span>
            <Link
              href="/hizmetler"
              className="inline-flex items-center gap-1 font-medium text-brand-700 hover:underline"
            >
              Tüm hizmetler
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </p>
        </Container>
      </div>
    </section>
  );
}
