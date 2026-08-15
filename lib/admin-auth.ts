import "server-only";

import { redirect } from "next/navigation";
import { cache } from "react";

import { servisIstemcisi } from "./supabase/servis";
import { authIstemcisi } from "./supabase/sunucu";
import type { AdminKullanici } from "./supabase/tipler";

/**
 * Admin yetkilendirme katmanı (DAL).
 *
 * Next dokümanı layout'ta auth kontrolünü açıkça yasaklıyor: layout'lar
 * navigasyonda yeniden render olmaz ve alt segmentlerin çalışmasını
 * engellemez. Bu yüzden kontrol HER admin sayfası, server action ve route
 * handler'ının başında `yoneticiOturumu()` çağrılarak yapılır.
 *
 * `cache()` aynı istek içindeki tekrarlanan çağrıları tek sorguya indirir.
 */

/**
 * Oturum açmış ve yetkili admini döner; yoksa null.
 * Yönlendirme YAPMAZ — giriş sayfası bunu kullanır (döngüye girmemek için).
 */
export const mevcutAdmin = cache(async (): Promise<AdminKullanici | null> => {
  const supabase = await authIstemcisi();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // İkinci kilit: auth.users'a kayıtlı olmak yetmez, izin listesinde de
  // olmak gerekir. Kayıt bir şekilde açılırsa bile panel korunur.
  const { data, error } = await servisIstemcisi()
    .from("admin_kullanicilar")
    .select("user_id, eposta, ad, created_at")
    .eq("user_id", user.id)
    .maybeSingle<AdminKullanici>();

  if (error) {
    console.error("[admin-auth] izin listesi okunamadı", error);
    return null;
  }

  return data ?? null;
});

/**
 * Yetkili admini döner, değilse giriş sayfasına yönlendirir.
 * Her korumalı admin girdi noktasının İLK satırı bu olmalı.
 */
export async function yoneticiOturumu(): Promise<AdminKullanici> {
  const admin = await mevcutAdmin();

  if (!admin) {
    redirect("/admin/giris?hata=yetkisiz");
  }

  return admin;
}
