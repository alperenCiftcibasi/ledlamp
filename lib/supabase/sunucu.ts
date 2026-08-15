import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import { sunucuEnv } from "../env";

/**
 * Admin oturumu için anon anahtarlı Supabase istemcisi.
 *
 * Oturum çerezleri Next'in çerez deposu üzerinden okunur/yazılır. Tarayıcıya
 * hiçbir Supabase kodu veya anahtarı gitmez — giriş tamamen sunucuda olur.
 *
 * NOT: Next 16'da `cookies()` asenkron; senkron erişim kaldırıldı.
 */
export async function authIstemcisi() {
  const cerezler = await cookies();
  const env = sunucuEnv();

  return createServerClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cerezler.getAll();
      },
      setAll(yazilacaklar) {
        try {
          for (const { name, value, options } of yazilacaklar) {
            cerezler.set(name, value, options);
          }
        } catch {
          // Server Component'ten çağrıldığında çerez yazılamaz (Next kısıtı).
          // Token yenilemesini proxy.ts zaten yapıyor, bu yüzden yutulabilir.
        }
      },
    },
  });
}
