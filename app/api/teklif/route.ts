import { randomUUID } from "node:crypto";

import { NextResponse, after } from "next/server";

import { bildirimGonder } from "@/lib/eposta";
import { HIZ_MESAJI, teklifHizAsildi } from "@/lib/hiz-limit";
import { istekIpHash, referrer, userAgent } from "@/lib/istek";
import { quotePayloadSchema } from "@/lib/quote-schema";
import { klasordekiDosyalar, taslakKlasoru } from "@/lib/supabase/depolama";
import { servisIstemcisi } from "@/lib/supabase/servis";
import type { TeklifDosyasi, TeklifTalebi } from "@/lib/supabase/tipler";

/**
 * Teklif formu uç noktası.
 *
 * Gövde JSON'dur, multipart değil: dosya byte'ları tarayıcıdan doğrudan
 * Supabase Storage'a gider (bkz. /api/teklif/yukleme-izni), buraya yalnızca
 * form alanları ve yükleme referansları ulaşır.
 *
 * Yanıtlar:
 *   200 { ok: true, ref }
 *   400 { ok: false, error, issues? }
 *   429 { ok: false, error }
 *   500 { ok: false, error }
 */

export const maxDuration = 20;

/** Formun insan tarafından doldurulması için beklenen en kısa süre. */
const EN_KISA_DOLDURMA_MS = 3000;

export async function POST(request: Request) {
  let govde: unknown;
  try {
    govde = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "İstek gövdesi okunamadı." }, { status: 400 });
  }

  const ham = (govde ?? {}) as Record<string, unknown>;

  // --- 1. Bal küpü ---------------------------------------------------
  // Gizli `website` alanı yalnızca botlar tarafından doldurulur; form 3
  // saniyeden kısa sürede gönderildiyse de insan değildir.
  // Bota başarı görüntüsü veriyoruz: hata dönersek stratejisini değiştirir.
  const balKupu = typeof ham.website === "string" && ham.website.trim() !== "";
  const cokHizli =
    typeof ham.gecenSureMs === "number" && ham.gecenSureMs < EN_KISA_DOLDURMA_MS;

  if (balKupu || cokHizli) {
    console.warn("[teklif] bot şüphesi, kayıt atlandı", { balKupu, cokHizli });
    return NextResponse.json({ ok: true, ref: "-" });
  }

  // --- 2. Doğrulama --------------------------------------------------
  const cozum = quotePayloadSchema.safeParse(ham);
  if (!cozum.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Gönderilen bilgiler eksik veya hatalı.",
        issues: cozum.error.flatten(),
      },
      { status: 400 },
    );
  }

  const veri = cozum.data;
  const ipHash = istekIpHash(request);

  // --- 3. Hız sınırı -------------------------------------------------
  if (await teklifHizAsildi(ipHash)) {
    return NextResponse.json({ ok: false, error: HIZ_MESAJI }, { status: 429 });
  }

  // --- 4. Dosya beyanını doğrula -------------------------------------
  if (veri.dosyalar.length > 0 && !veri.taslakId) {
    return NextResponse.json(
      { ok: false, error: "Dosya bilgileri eksik. Lütfen tekrar deneyin." },
      { status: 400 },
    );
  }

  // Dosya yoksa klasör kimliğini sunucu üretir (tarayıcıya güvenmeye gerek yok).
  const taslakId = veri.taslakId ?? randomUUID();

  // Yollar bu talebin klasörünün dışına çıkamaz.
  const klasor = `${taslakKlasoru(taslakId)}/`;
  if (veri.dosyalar.some((dosya) => !dosya.yol.startsWith(klasor))) {
    return NextResponse.json(
      { ok: false, error: "Dosya bilgileri bu talebe ait değil." },
      { status: 400 },
    );
  }

  // Beyan uydurulabilir; Storage'da gerçekten duruyor mu diye bakıyoruz.
  if (veri.dosyalar.length > 0) {
    try {
      const mevcutlar = await klasordekiDosyalar(taslakId);
      const mevcutAdlar = new Set(mevcutlar.map((d) => d.ad));
      const eksik = veri.dosyalar.filter(
        (dosya) => !mevcutAdlar.has(dosya.yol.slice(klasor.length)),
      );

      if (eksik.length > 0) {
        return NextResponse.json(
          { ok: false, error: "Dosyalar yüklenememiş görünüyor. Lütfen tekrar deneyin." },
          { status: 400 },
        );
      }
    } catch (hata) {
      console.error("[teklif] dosya doğrulaması yapılamadı", hata);
      return NextResponse.json(
        { ok: false, error: "Dosyalar doğrulanamadı. Lütfen tekrar deneyin." },
        { status: 500 },
      );
    }
  }

  // --- 5. Talebi kaydet ----------------------------------------------
  const db = servisIstemcisi();

  const { data: talep, error: talepHatasi } = await db
    .from("teklif_talepleri")
    .insert({
      ad: veri.name,
      firma: veri.company || null,
      telefon: veri.phone,
      eposta: veri.email || null,
      sehir: veri.city || null,
      hizmet: veri.service,
      olculer: veri.dimensions || null,
      mesaj: veri.message,
      onay: veri.consent,
      taslak_id: taslakId,
      ip_hash: ipHash,
      user_agent: userAgent(request),
      referrer: referrer(request),
    })
    .select()
    .single<TeklifTalebi>();

  if (talepHatasi || !talep) {
    console.error("[teklif] kayıt başarısız", talepHatasi);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Talebiniz kaydedilemedi. Lütfen telefonla ulaşın; sorunu hemen inceliyoruz.",
      },
      { status: 500 },
    );
  }

  // --- 6. Dosya kayıtları --------------------------------------------
  // Burada hata olsa bile 500 DÖNMÜYORUZ: talep zaten kaydedildi, müşteriyi
  // tekrar göndermeye zorlamak mükerrer kayıt üretir. Ekler admin panelinde
  // eksik görünür, log'dan tespit edilir.
  let dosyaKayitlari: TeklifDosyasi[] = [];

  if (veri.dosyalar.length > 0) {
    const { data, error } = await db
      .from("teklif_dosyalari")
      .insert(
        veri.dosyalar.map((dosya) => ({
          talep_id: talep.id,
          storage_yolu: dosya.yol,
          dosya_adi: dosya.ad,
          boyut: dosya.boyut,
          mime: dosya.tip,
        })),
      )
      .select();

    if (error) {
      console.error("[teklif] dosya kayıtları yazılamadı", talep.ref_kod, error);
    } else {
      dosyaKayitlari = (data ?? []) as TeklifDosyasi[];
    }
  }

  // --- 7. Bildirim ---------------------------------------------------
  // after(): yanıt gönderildikten sonra çalışır, müşteriyi bekletmez.
  after(async () => {
    const gonderildi = await bildirimGonder(talep, dosyaKayitlari);

    if (gonderildi) {
      const { error } = await db
        .from("teklif_talepleri")
        .update({ eposta_gonderildi: true })
        .eq("id", talep.id);

      if (error) {
        console.error("[teklif] eposta_gonderildi işaretlenemedi", talep.ref_kod, error);
      }
    }
  });

  return NextResponse.json({ ok: true, ref: talep.ref_kod });
}
