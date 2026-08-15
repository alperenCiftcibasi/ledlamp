"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { yoneticiOturumu } from "@/lib/admin-auth";
import { servisIstemcisi } from "@/lib/supabase/servis";
import { authIstemcisi } from "@/lib/supabase/sunucu";
import { teklifDurumlari } from "@/lib/teklif-durum";

/**
 * Admin server action'ları.
 *
 * Server action'lar herkese açık POST uç noktalarıdır: her biri kendi yetki
 * kontrolünü yapmak zorunda. `yoneticiOturumu()` çağrısı ilk satırda olmalı.
 */

/** Giriş. Hata durumunda sorgu parametresiyle giriş sayfasına döner. */
export async function girisYap(formData: FormData) {
  const eposta = String(formData.get("eposta") ?? "").trim();
  const sifre = String(formData.get("sifre") ?? "");

  if (!eposta || !sifre) {
    redirect("/admin/giris?hata=eksik");
  }

  const supabase = await authIstemcisi();
  const { error } = await supabase.auth.signInWithPassword({
    email: eposta,
    password: sifre,
  });

  if (error) {
    // Mesaj bilinçli olarak jenerik: hangi e-postanın kayıtlı olduğunu
    // sızdırmamak için "kullanıcı yok" ile "şifre yanlış" ayrılmıyor.
    console.warn("[admin] giriş başarısız");
    redirect("/admin/giris?hata=kimlik");
  }

  redirect("/admin");
}

const guncellemeSemasi = z.object({
  id: z.uuid(),
  durum: z.enum(teklifDurumlari),
  admin_notu: z.string().max(5000, "Not çok uzun.").nullable(),
});

/** Talebin durumunu ve admin notunu günceller. */
export async function talebiGuncelle(formData: FormData) {
  await yoneticiOturumu();

  const notHam = String(formData.get("admin_notu") ?? "").trim();

  const cozum = guncellemeSemasi.safeParse({
    id: formData.get("id"),
    durum: formData.get("durum"),
    admin_notu: notHam === "" ? null : notHam,
  });

  if (!cozum.success) {
    console.error("[admin] geçersiz güncelleme", cozum.error.flatten());
    redirect("/admin?hata=guncelleme");
  }

  const { id, durum, admin_notu } = cozum.data;

  const { error } = await servisIstemcisi()
    .from("teklif_talepleri")
    .update({ durum, admin_notu })
    .eq("id", id);

  if (error) {
    console.error("[admin] talep güncellenemedi", id, error);
    redirect(`/admin/talep/${id}?hata=1`);
  }

  // NOT: Next 16'da revalidateTag ikinci argüman ister; revalidatePath değişmedi.
  revalidatePath("/admin");
  revalidatePath(`/admin/talep/${id}`);

  redirect(`/admin/talep/${id}?kaydedildi=1`);
}
