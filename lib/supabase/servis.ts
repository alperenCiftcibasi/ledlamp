import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { sunucuEnv } from "../env";

/**
 * service_role anahtarıyla oluşturulmuş Supabase istemcisi.
 *
 * !! DİKKAT !!
 * Bu anahtar Row Level Security'yi TAMAMEN bypass eder. Tek bir yanlış
 * import tüm müşteri veritabanını halka açar. Bu dosya `server-only` ile
 * işaretli; istemci bileşeninden import edilirse derleme kırılır.
 *
 * Yalnızca route handler'lar, server action'lar ve server component'ler
 * içinden kullanın.
 */

let onbellek: SupabaseClient | null = null;

export function servisIstemcisi(): SupabaseClient {
  if (onbellek) return onbellek;

  const env = sunucuEnv();

  onbellek = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      // Sunucuda oturum yok: çerez/localStorage'a yazmasın, token yenilemesin.
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  return onbellek;
}
