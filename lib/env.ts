import "server-only";

import { z } from "zod";

/**
 * Sunucu ortam değişkenleri.
 *
 * !! TEMBEL (LAZY) DOĞRULAMA — bilinçli bir tasarım kararı !!
 * Şema modül yüklenirken DEĞİL, `sunucuEnv()` ilk kez çağrıldığında çalışır.
 * Modül seviyesinde parse edilseydi, değişkenleri tanımlanmamış bir makinede
 * `next build` kırılırdı (CI, yeni klon, Vercel'de değişken eklemeyi unutmak).
 * Bu haliyle build her zaman geçer, hata ilk istek anında ve anlaşılır çıkar.
 *
 * `server-only` import'u bu dosyanın istemci paketine sızmasını derleme
 * zamanında engeller — SUPABASE_SERVICE_ROLE_KEY burada okunuyor.
 */

const sema = z.object({
  SUPABASE_URL: z.url("SUPABASE_URL geçerli bir URL olmalı."),
  SUPABASE_ANON_KEY: z.string().min(20, "SUPABASE_ANON_KEY eksik."),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20, "SUPABASE_SERVICE_ROLE_KEY eksik."),
  SUPABASE_BUCKET: z.string().min(1).default("teklif-ekleri"),

  RESEND_API_KEY: z.string().min(10, "RESEND_API_KEY eksik."),
  RESEND_FROM: z.string().min(3, "RESEND_FROM eksik."),
  TEKLIF_BILDIRIM_ALICI: z.email("TEKLIF_BILDIRIM_ALICI geçerli bir e-posta olmalı."),

  IP_HASH_SALT: z.string().min(16, "IP_HASH_SALT en az 16 karakter olmalı (openssl rand -hex 32)."),
});

export type SunucuEnv = z.infer<typeof sema>;

let onbellek: SunucuEnv | null = null;

/**
 * Doğrulanmış ortam değişkenlerini döner. İlk çağrıda parse eder, sonra önbellekten.
 * Eksik/hatalı değişken varsa hangilerinin sorunlu olduğunu söyleyen bir hata fırlatır.
 */
export function sunucuEnv(): SunucuEnv {
  if (onbellek) return onbellek;

  // process.env'i topluca vermek yerine alanları tek tek okuyoruz:
  // paketleyicinin değişkenleri statik olarak görebilmesi için daha güvenli.
  const sonuc = sema.safeParse({
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    SUPABASE_BUCKET: process.env.SUPABASE_BUCKET,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    RESEND_FROM: process.env.RESEND_FROM,
    TEKLIF_BILDIRIM_ALICI: process.env.TEKLIF_BILDIRIM_ALICI,
    IP_HASH_SALT: process.env.IP_HASH_SALT,
  });

  if (!sonuc.success) {
    const satirlar = Object.entries(sonuc.error.flatten().fieldErrors)
      .map(([alan, mesajlar]) => `  - ${alan}: ${mesajlar?.[0] ?? "geçersiz"}`)
      .join("\n");

    throw new Error(
      `Ortam değişkenleri eksik veya hatalı:\n${satirlar}\n\n` +
        `.env.example dosyasını .env.local olarak kopyalayıp doldurun ` +
        `(Vercel'de: Project Settings > Environment Variables).`,
    );
  }

  onbellek = sonuc.data;
  return onbellek;
}
