"use client";

import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";

import { SignMockup } from "@/components/SignMockup";
import { ButtonLink } from "@/components/ui/Button";
import { OptionGroup, type Secenek } from "@/components/ui/OptionGroup";
import { accentStyles } from "@/lib/accent";
import { cn } from "@/lib/cn";
import {
  EN_AZ_ADET,
  EN_COK_ADET,
  EN_COK_KARAKTER,
  ORNEK_METIN,
  RENKLER,
  YUKSEKLIKLER,
  aralikBicimle,
  aydinlatmaEtiketi,
  hesaplaFiyatAraligi,
  malzemeEtiketi,
  montajEtiketi,
  okumaMesafesi,
  onizlemeStili,
  renkEtiketi,
  teklifBaglantisi,
  type Aydinlatma,
  type Malzeme,
  type MontajTuru,
  type Yukseklik,
} from "@/lib/fiyat";
import { FIYAT_YAYINDA } from "@/lib/fiyat-katsayilari";
import type { Accent } from "@/lib/services";

/**
 * "Tasarla & Fiyat Al" konfigüratörü.
 *
 * Adımsız tek form: fiyat her değişiklikte anında güncellenir. Sihirbaz
 * kurgusu ana sayfa ortasında kaydırmayla kavga eder ve asıl ödülü (rakamı)
 * son adıma saklar.
 *
 * NOT: `reactCompiler` açık — `useMemo`/`useCallback` YAZMAYIN. Türetilmiş
 * değerler doğrudan render gövdesinde hesaplanır (bkz. GalleryFilter deseni).
 */

const malzemeSecenekleri: Secenek<Malzeme>[] = [
  { deger: "pleksi", etiket: malzemeEtiketi.pleksi },
  { deger: "aluminyum", etiket: malzemeEtiketi.aluminyum },
  { deger: "paslanmaz", etiket: malzemeEtiketi.paslanmaz },
];

const aydinlatmaSecenekleri: Secenek<Aydinlatma>[] = [
  { deger: "isiksiz", etiket: "Işıksız" },
  { deger: "onden", etiket: "Önden" },
  { deger: "halo", etiket: "Halo" },
];

const montajSecenekleri: Secenek<MontajTuru>[] = [
  { deger: "zemin", etiket: montajEtiketi.zemin, aciklama: "vitrin, giriş katı" },
  { deger: "yuksek", etiket: montajEtiketi.yuksek, aciklama: "üst kat, platform gerekir" },
];

const yukseklikSecenekleri: Secenek<`${Yukseklik}`>[] = YUKSEKLIKLER.map((y) => ({
  deger: `${y}` as `${Yukseklik}`,
  etiket: `${y} cm`,
}));

/** Serbest yazılan adet girdisini geçerli aralığa çeker. */
function adediKenetle(girdi: string): number {
  return Math.min(
    EN_COK_ADET,
    Math.max(EN_AZ_ADET, Number.parseInt(girdi, 10) || EN_AZ_ADET),
  );
}

/** Renk kutucukları. Tailwind sınıfları statik olmak zorunda (bkz. lib/accent.ts). */
const renkler: { deger: Accent; etiket: string }[] = RENKLER.map((deger) => ({
  deger,
  etiket: renkEtiketi[deger],
}));

export function PriceCalculatorForm() {
  const [metin, setMetin] = useState(ORNEK_METIN);
  const [malzeme, setMalzeme] = useState<Malzeme>("pleksi");
  const [yukseklik, setYukseklik] = useState<Yukseklik>(40);
  const [aydinlatma, setAydinlatma] = useState<Aydinlatma>("onden");
  const [renk, setRenk] = useState<Accent>("blue");
  const [montaj, setMontaj] = useState<MontajTuru>("zemin");
  // Yazarken alan geçici olarak boş kalabilsin diye metin olarak tutuluyor.
  const [adetGirdi, setAdetGirdi] = useState("1");

  // --- türetilmiş değerler (memoization yok, React Compiler hallediyor) ---
  const adet = adediKenetle(adetGirdi);
  const durum = { metin, malzeme, yukseklik, aydinlatma, montaj, adet, renk };
  const aralik = hesaplaFiyatAraligi(durum);
  const onizlemeMetni = metin.trim().slice(0, EN_COK_KARAKTER) || ORNEK_METIN;
  const stil = onizlemeStili(malzeme, aydinlatma);

  function adetDegistir(fark: number) {
    // Fonksiyonel güncelleyici şart: `adet` render kapanışından gelir ve aynı
    // tick içinde art arda iki tıklama olursa ikisi de aynı bayat değeri
    // okuyup bir artışı yutar.
    setAdetGirdi((onceki) =>
      String(
        Math.min(EN_COK_ADET, Math.max(EN_AZ_ADET, adediKenetle(onceki) + fark)),
      ),
    );
  }

  // --- fiyat paneli ---------------------------------------------------
  const fiyatPaneli = (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      {!aralik ? (
        <p className="text-[0.95rem] text-ink-300">
          Fiyat için tabela metnini yazın.
        </p>
      ) : !FIYAT_YAYINDA ? (
        <>
          <p className="text-lg font-semibold text-white">Fiyat aralığı çok yakında</p>
          <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-400">
            Fiyatlandırma tablomuzu güncelliyoruz. Aşağıdaki butondan bu
            yapılandırmayla teklif isterseniz aynı gün içinde net aralığı
            iletiyoruz.
          </p>
        </>
      ) : (
        <>
          <p className="text-xs tracking-[0.14em] text-ink-400 uppercase">Tahmini aralık</p>
          <p
            className="mt-1 font-display text-3xl font-semibold text-white"
            aria-live="polite"
            aria-atomic="true"
          >
            {aralikBicimle(aralik)}
          </p>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-400">
            {aralik.karakterSayisi} karakter · yaklaşık{" "}
            {aralik.genislikM.toFixed(2).replace(".", ",")} m genişlik · {adet} takım.
            Kesin fiyat ücretsiz keşiften sonra netleşir.
          </p>
        </>
      )}
    </div>
  );

  // Metin boşsa aktarılacak bir yapılandırma yok; forma boş gidilsin.
  const cta = (
    <ButtonLink
      href={aralik ? teklifBaglantisi(durum) : "/teklif-al"}
      variant="primary"
      size="lg"
      className="w-full"
    >
      Bu yapılandırmayla teklif iste
      <ArrowRight className="size-4.5" aria-hidden="true" />
    </ButtonLink>
  );

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-12">
      {/* Önizleme + fiyat — mobilde en üstte, masaüstünde sağda ve yapışkan */}
      <div className="order-1 flex flex-col gap-4 lg:order-2 lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
        <div>
          <SignMockup
            text={onizlemeMetni}
            accent={renk}
            style={stil}
            className="rounded-2xl border border-white/10"
          />
          <p className="mt-2 text-xs leading-relaxed text-ink-400">
            Temsilî görsel; üretim görseli keşif sonrasında hazırlanır. Yazı tipi
            ve logo çizimi marka kılavuzunuzdaki fontla yapılır.
          </p>
        </div>

        {fiyatPaneli}

        {/* Masaüstünde CTA panelin içinde; mobilde kontrollerden sonra gelir */}
        <div className="hidden lg:block">{cta}</div>
      </div>

      {/* Kontroller */}
      <div className="order-2 flex flex-col gap-7 lg:order-1 lg:col-span-7">
        {/* 01 — metin */}
        <div>
          <label htmlFor="tabela-metni" className="mb-3 flex items-baseline gap-2.5">
            <span className="font-mono text-xs tracking-[0.14em] text-brand-300">01</span>
            <span className="text-[0.95rem] font-medium text-white">Tabela metni</span>
          </label>
          <input
            id="tabela-metni"
            type="text"
            value={metin}
            onChange={(olay) => setMetin(olay.target.value)}
            maxLength={EN_COK_KARAKTER}
            autoComplete="off"
            placeholder={ORNEK_METIN}
            aria-describedby="tabela-metni-ipucu"
            className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white transition-colors placeholder:text-ink-500 hover:border-white/25 focus:border-brand-400 focus:outline-none"
          />
          <p id="tabela-metni-ipucu" className="mt-2 text-xs text-ink-400">
            En fazla {EN_COK_KARAKTER} karakter. Boşluklar harf sayısına katılmaz.
          </p>
        </div>

        <OptionGroup
          ad="malzeme"
          sira="02"
          baslik="Malzeme"
          secenekler={malzemeSecenekleri}
          deger={malzeme}
          onChange={setMalzeme}
        />

        <OptionGroup
          ad="yukseklik"
          sira="03"
          baslik="Harf yüksekliği"
          secenekler={yukseklikSecenekleri}
          deger={`${yukseklik}` as `${Yukseklik}`}
          onChange={(yeni) => setYukseklik(Number(yeni) as Yukseklik)}
          ipucu={`${yukseklik} cm harf yaklaşık ${okumaMesafesi(yukseklik)} m mesafeden okunur.`}
        />

        <OptionGroup
          ad="aydinlatma"
          sira="04"
          baslik="Aydınlatma"
          secenekler={aydinlatmaSecenekleri}
          deger={aydinlatma}
          onChange={setAydinlatma}
          ipucu={aydinlatmaEtiketi[aydinlatma]}
        />

        {/* 05 — renk */}
        <fieldset>
          <legend className="mb-3 flex items-baseline gap-2.5">
            <span className="font-mono text-xs tracking-[0.14em] text-brand-300">05</span>
            <span className="text-[0.95rem] font-medium text-white">Renk</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {renkler.map((secenek) => (
              <div key={secenek.deger} className="relative">
                <input
                  type="radio"
                  id={`renk-${secenek.deger}`}
                  name="renk"
                  value={secenek.deger}
                  checked={renk === secenek.deger}
                  onChange={() => setRenk(secenek.deger)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={`renk-${secenek.deger}`}
                  title={secenek.etiket}
                  className={cn(
                    "flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-transparent transition-colors",
                    "hover:border-white/30",
                    "peer-checked:border-white",
                    "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-300",
                  )}
                >
                  {/* Sınıf adı statik haritadan geliyor — string birleştirme YASAK */}
                  <span className={cn("size-7 rounded-full", accentStyles[secenek.deger].dot)} />
                  <span className="sr-only">{secenek.etiket}</span>
                </label>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-400">
            Renk seçimi fiyatı etkilemiyor — üretimde RAL/Pantone kodunuzla
            çalışıyoruz.
          </p>
        </fieldset>

        <OptionGroup
          ad="montaj"
          sira="06"
          baslik="Montaj"
          secenekler={montajSecenekleri}
          deger={montaj}
          onChange={setMontaj}
          sutun={2}
        />

        {/* 07 — adet */}
        <div>
          <label htmlFor="adet" className="mb-3 flex items-baseline gap-2.5">
            <span className="font-mono text-xs tracking-[0.14em] text-brand-300">07</span>
            <span className="text-[0.95rem] font-medium text-white">Adet</span>
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => adetDegistir(-1)}
              disabled={adet <= EN_AZ_ADET}
              aria-label="Adedi azalt"
              className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-white/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <input
              id="adet"
              type="number"
              inputMode="numeric"
              min={EN_AZ_ADET}
              max={EN_COK_ADET}
              value={adetGirdi}
              onChange={(olay) => setAdetGirdi(olay.target.value)}
              // Kenetleme blur'da: yazarken alan geçici boş kalabilsin
              onBlur={() => setAdetGirdi(String(adet))}
              className="h-11 w-20 rounded-xl border border-white/10 bg-white/5 text-center text-white transition-colors hover:border-white/25 focus:border-brand-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => adetDegistir(1)}
              disabled={adet >= EN_COK_ADET}
              aria-label="Adedi artır"
              className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-white/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
            <span className="ml-1 text-xs text-ink-400">
              Birden fazla takımda kalıp ve kurulum maliyeti paylaşılır.
            </span>
          </div>
        </div>
      </div>

      {/* Mobil CTA — kontrollerden sonra */}
      <div className="order-3 lg:hidden">{cta}</div>
    </div>
  );
}
