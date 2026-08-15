import { NextResponse } from "next/server";

import { mevcutAdmin } from "@/lib/admin-auth";
import { imzaliIndirmeUrl } from "@/lib/supabase/depolama";
import { servisIstemcisi } from "@/lib/supabase/servis";
import type { TeklifDosyasi } from "@/lib/supabase/tipler";

/**
 * Ek indirme.
 *
 * Bucket private olduğu için dosyaya doğrudan URL ile erişilemez; burada
 * 60 saniyelik imzalı bir adres üretilip oraya yönlendiriliyor. Adres
 * tarayıcı geçmişine veya bir log'a düşse bile kısa sürede geçersizleşir.
 */
export async function GET(
  _request: Request,
  // Next 16: route context params bir Promise.
  context: { params: Promise<{ id: string }> },
) {
  // proxy.ts atlansa bile burada duruyoruz — asıl yetki kontrolü bu.
  const admin = await mevcutAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Yetkisiz." }, { status: 401 });
  }

  const { id } = await context.params;

  const { data: dosya, error } = await servisIstemcisi()
    .from("teklif_dosyalari")
    .select("*")
    .eq("id", id)
    .maybeSingle<TeklifDosyasi>();

  if (error) {
    console.error("[admin] dosya kaydı okunamadı", id, error);
    return NextResponse.json({ error: "Dosya bulunamadı." }, { status: 500 });
  }
  if (!dosya) {
    return NextResponse.json({ error: "Dosya bulunamadı." }, { status: 404 });
  }

  try {
    const url = await imzaliIndirmeUrl(dosya.storage_yolu, 60);
    return NextResponse.redirect(url, 307);
  } catch (hata) {
    console.error("[admin] imzalı indirme adresi üretilemedi", dosya.storage_yolu, hata);
    return NextResponse.json({ error: "İndirme adresi üretilemedi." }, { status: 500 });
  }
}
