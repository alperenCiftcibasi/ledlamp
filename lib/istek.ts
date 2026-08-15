import "server-only";

import { createHash } from "node:crypto";

import { sunucuEnv } from "./env";

/**
 * Gelen istekle ilgili sunucu tarafı yardımcıları.
 *
 * NOT: Next 16'da `NextRequest.ip` ve `.geo` kaldırıldı — IP artık yalnızca
 * proxy header'larından okunabiliyor.
 */

/**
 * İstemcinin IP adresi.
 *
 * Vercel `x-forwarded-for` başlığını "istemci, proxy1, proxy2" biçiminde
 * gönderir; en soldaki değer gerçek istemcidir. Bu başlık istemci tarafından
 * uydurulabilir — yalnızca hız sınırlama gibi "en iyi çaba" işler için
 * kullanın, güvenlik kararı vermeyin.
 */
export function ipAdresi(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const ilk = xff.split(",")[0]?.trim();
    if (ilk) return ilk;
  }
  return request.headers.get("x-real-ip")?.trim() || "0.0.0.0";
}

/**
 * IP'yi geri döndürülemez biçimde damgalar.
 *
 * KVKK veri minimizasyonu: ham IP kişisel veridir ve saklanmaz. Aynı IP her
 * zaman aynı hash'i ürettiği için hız sınırlama çalışır, ama kayıttan IP'ye
 * dönülemez. Tuzun gizli kalması şart — sızarsa 4 milyar IPv4 adresi
 * denenerek hash çözülebilir ve koruma anlamını yitirir.
 */
export function ipHash(ip: string): string {
  return createHash("sha256")
    .update(`${ip}${sunucuEnv().IP_HASH_SALT}`)
    .digest("hex");
}

/** İstekten IP hash'ini tek adımda üretir. */
export function istekIpHash(request: Request): string {
  return ipHash(ipAdresi(request));
}

/** Tarayıcı kimliği — teşhis için, 512 karakterle sınırlı (DB kısıtı). */
export function userAgent(request: Request): string | null {
  return request.headers.get("user-agent")?.slice(0, 512) || null;
}

/** Talebin geldiği sayfa — hangi sayfanın dönüştürdüğünü görmek için. */
export function referrer(request: Request): string | null {
  return request.headers.get("referer")?.slice(0, 512) || null;
}
