/** Yönetim panelinde kullanılan biçimlendirme yardımcıları. */

const tarihBicimleyici = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const kisaTarihBicimleyici = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function tarihBicimle(isoTarih: string): string {
  return tarihBicimleyici.format(new Date(isoTarih));
}

export function kisaTarih(isoTarih: string): string {
  return kisaTarihBicimleyici.format(new Date(isoTarih));
}

export function boyutBicimle(bayt: number): string {
  if (bayt < 1024) return `${bayt} B`;
  if (bayt < 1024 * 1024) return `${(bayt / 1024).toFixed(0)} KB`;
  return `${(bayt / 1024 / 1024).toFixed(1)} MB`;
}
