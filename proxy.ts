import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { sunucuEnv } from "@/lib/env";

/**
 * !! Next 16: bu dosyanın adı `middleware.ts` DEĞİL `proxy.ts`, dışa aktarılan
 * fonksiyon da `middleware` değil `proxy` olmalı. Eski isim deprecated ve
 * sessizce hiç çalışmaz. Runtime her zaman Node.js; `export const runtime`
 * yazmak hata fırlatır.
 *
 * Görevi iki şeyle sınırlı:
 *   1. Supabase oturum çerezini tazelemek (getUser çağrısı yenilemeyi tetikler)
 *   2. Oturumsuz ziyaretçiyi giriş sayfasına yollamak
 *
 * Bu bir GÜVENLİK SINIRI DEĞİLDİR — yalnızca iyimser bir kontrol. Gerçek
 * yetkilendirme her admin sayfası/action'ı içinde `yoneticiOturumu()` ile
 * yapılır (bkz. lib/admin-auth.ts).
 *
 * matcher bilinçli olarak dar: geniş bırakılırsa her statik sayfa isteği
 * buradan geçer, gecikme ve maliyet artar.
 */

export const config = {
  matcher: ["/admin/:path*"],
};

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const env = sunucuEnv();

  const supabase = createServerClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(yazilacaklar, basliklar) {
        for (const { name, value } of yazilacaklar) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of yazilacaklar) {
          response.cookies.set(name, value, options);
        }
        // Oturum çerezi yazan yanıtlar CDN'de önbelleklenmemeli.
        for (const [anahtar, deger] of Object.entries(basliklar ?? {})) {
          response.headers.set(anahtar, deger);
        }
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const girisSayfasi = request.nextUrl.pathname.startsWith("/admin/giris");

  // Oturumu olmayan → girişe.
  //
  // Oturumu OLAN kullanıcıyı giriş sayfasından uzaklaştırMIYORUZ: auth.users'da
  // olup admin_kullanicilar'da olmayan biri yoneticiOturumu() tarafından
  // /admin/giris?hata=yetkisiz'e yollanır; buradan da /admin'e geri
  // yollasaydık sonsuz döngü oluşurdu. Yönlendirmeyi giriş sayfası kendisi
  // yapıyor (yalnızca gerçekten yetkili kullanıcı için).
  if (!user && !girisSayfasi) {
    const hedef = request.nextUrl.clone();
    hedef.pathname = "/admin/giris";
    hedef.search = "";
    return NextResponse.redirect(hedef);
  }

  return response;
}
