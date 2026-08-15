import { Container } from "@/components/ui/Container";

/**
 * Hizmet verdiğimiz sektörler şeridi.
 *
 * Not: Gerçek müşteri logoları paylaşıldığında bu şerit logo şeridine
 * dönüştürülebilir. Şimdilik var olmayan müşteri logoları göstermemek için
 * sektör adları kullanılıyor.
 */
const sectors = [
  "Perakende zincirleri",
  "Restoran ve kafeler",
  "Oteller",
  "Kuyumcular",
  "Eczaneler",
  "Klinik ve hastaneler",
  "Akaryakıt istasyonları",
  "Plaza ve iş merkezleri",
  "Fabrika ve lojistik",
  "Reklam ajansları",
];

export function Sectors() {
  return (
    <section className="border-y border-ink-200 bg-white py-10">
      <Container>
        <p className="mb-6 text-center text-sm font-medium tracking-wider text-ink-500 uppercase">
          Hizmet verdiğimiz sektörler
        </p>
      </Container>

      {/* Kenarları yumuşatılmış sonsuz kayan şerit */}
      <div
        className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        aria-hidden="true"
      >
        <div className="flex shrink-0 animate-marquee items-center gap-3 pr-3">
          {[...sectors, ...sectors].map((sector, index) => (
            <span
              key={`${sector}-${index}`}
              className="flex items-center gap-3 rounded-full border border-ink-200 bg-ink-50 px-5 py-2.5 text-[0.95rem] font-medium whitespace-nowrap text-ink-700"
            >
              {sector}
            </span>
          ))}
        </div>
      </div>

      {/* Ekran okuyucular için düz liste */}
      <Container className="sr-only">
        <ul>
          {sectors.map((sector) => (
            <li key={sector}>{sector}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
