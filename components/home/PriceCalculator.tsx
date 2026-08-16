import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { malzemeHizmeti } from "@/lib/fiyat";
import { getService } from "@/lib/services";
import { PriceCalculatorForm } from "./PriceCalculatorForm";

/**
 * Malzeme → hizmet slug eşlemesinin hâlâ geçerli olduğunu doğrular.
 *
 * lib/services.ts'te bir slug yeniden adlandırılırsa teklif formundaki hizmet
 * seçimi SESSİZCE boş kalırdı (zod enum'u tanımayan değeri eler). Kontrol
 * burada, sunucu bileşeninde: `getService` 1048 satırlık services modülünü
 * çekiyor ve bunun istemci paketine girmesini istemiyoruz.
 */
if (process.env.NODE_ENV !== "production") {
  for (const [malzeme, slug] of Object.entries(malzemeHizmeti)) {
    if (!getService(slug)) {
      console.error(
        `[fiyat-hesaplayici] "${malzeme}" için tanımlı hizmet slug'ı bulunamadı: "${slug}". ` +
          `lib/fiyat.ts içindeki malzemeHizmeti eşlemesi lib/services.ts ile uyumsuz.`,
      );
    }
  }
}

/**
 * "Tasarla & Fiyat Al" bölümü — sunucu kabuğu.
 *
 * Konvansiyon: sunucu bölümü başlığı ve sarmalayıcıyı verir, etkileşimli
 * kısım ayrı bir client yaprakta durur (bkz. app/galeri + GalleryFilter).
 *
 * Koyu ton işlevsel bir gereklilik: SignMockup'ın önden ışık ve halo
 * kurguları koyu bir cephe üzerine çiziliyor, beyaz zeminde önizleme
 * boşlukta asılı kalırdı.
 *
 * `Reveal` yalnızca bölümün tamamını sarar — tek tek kontrollere sarılsaydı
 * her tuş vuruşunda animasyon yeniden tetiklenip titrerdi.
 */
export function PriceCalculator() {
  return (
    <Section tone="dark" id="fiyat-hesaplama">
      <SectionHeading
        tone="dark"
        eyebrow="Tasarla & Fiyat Al"
        title="Tabelanızı kurgulayın, fiyatı anında görün"
        description="Kutu harf fiyatını belirleyen dört şey var: malzeme, harf yüksekliği ve toplam metraj, aydınlatma kurgusu ve montaj koşulları. Seçimlerinizi yapın, tabelanızın nasıl duracağını görün."
      />

      <Reveal>
        <PriceCalculatorForm />
      </Reveal>

      {/*
        Hemen ardından gelen Hero da koyu (ikisi de bg-ink-950). Ayırıcı
        olmadan tek bir uzun blok gibi kaynıyorlardı; LED spektrumu şeridi
        hem sınırı belli ediyor hem marka diline uyuyor.
      */}
      <span
        className="spectrum-bar absolute inset-x-0 bottom-0 block h-0.5"
        aria-hidden="true"
      />
    </Section>
  );
}
