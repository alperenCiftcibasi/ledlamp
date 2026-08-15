import Link from "next/link";

import { TalepTablosu, type TabloSatiri } from "@/components/admin/TalepTablosu";
import { yoneticiOturumu } from "@/lib/admin-auth";
import { cn } from "@/lib/cn";
import { servisIstemcisi } from "@/lib/supabase/servis";
import type { TeklifTalebi } from "@/lib/supabase/tipler";
import { durumEtiketi, gecerliDurum, teklifDurumlari } from "@/lib/teklif-durum";

export const dynamic = "force-dynamic";

const SAYFA_BOYUTU = 25;

/** PostgREST `or()` filtresi virgül ve parantezle ayrıştırılır — temizliyoruz. */
function aramaTemizle(ham: string): string {
  return ham.replace(/[,()%\\*]/g, " ").trim().slice(0, 80);
}

export default async function AdminAnaSayfa({
  searchParams,
}: {
  // Next 16: searchParams bir Promise.
  searchParams: Promise<{ durum?: string; q?: string; sayfa?: string }>;
}) {
  await yoneticiOturumu();

  const { durum, q, sayfa } = await searchParams;
  const db = servisIstemcisi();

  const aktifDurum = gecerliDurum(durum) ? durum : null;
  const arama = aramaTemizle(q ?? "");
  const sayfaNo = Math.max(1, Number.parseInt(sayfa ?? "1", 10) || 1);
  const baslangic = (sayfaNo - 1) * SAYFA_BOYUTU;

  let sorgu = db
    .from("teklif_talepleri")
    .select("*, teklif_dosyalari(id)", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(baslangic, baslangic + SAYFA_BOYUTU - 1);

  if (aktifDurum) sorgu = sorgu.eq("durum", aktifDurum);
  if (arama) {
    sorgu = sorgu.or(
      `ad.ilike.%${arama}%,firma.ilike.%${arama}%,telefon.ilike.%${arama}%,ref_kod.ilike.%${arama}%`,
    );
  }

  // Durum sayaçları — üstteki filtre sekmelerinde gösteriliyor.
  const [{ data, error, count }, ...sayimlar] = await Promise.all([
    sorgu,
    ...teklifDurumlari.map((d) =>
      db
        .from("teklif_talepleri")
        .select("id", { count: "exact", head: true })
        .eq("durum", d),
    ),
  ]);

  if (error) {
    console.error("[admin] talepler okunamadı", error);
    return (
      <div className="rounded-2xl border border-ink-200 bg-white p-8">
        <h1 className="mb-2 font-display text-xl font-semibold text-ink-950">
          Talepler yüklenemedi
        </h1>
        <p className="text-ink-600">
          Veritabanına ulaşılamadı. Ortam değişkenlerini ve Supabase bağlantısını kontrol edin.
        </p>
      </div>
    );
  }

  const satirlar: TabloSatiri[] = (
    (data ?? []) as (TeklifTalebi & { teklif_dosyalari: { id: string }[] })[]
  ).map((satir) => ({
    id: satir.id,
    ref_kod: satir.ref_kod,
    ad: satir.ad,
    firma: satir.firma,
    telefon: satir.telefon,
    hizmet: satir.hizmet,
    durum: satir.durum,
    created_at: satir.created_at,
    dosyaSayisi: satir.teklif_dosyalari?.length ?? 0,
  }));

  const toplam = count ?? 0;
  const sonSayfa = Math.max(1, Math.ceil(toplam / SAYFA_BOYUTU));

  function baglanti(yeni: Record<string, string | number | undefined>) {
    const p = new URLSearchParams();
    const birlesik = { durum: aktifDurum ?? undefined, q: arama || undefined, ...yeni };
    for (const [anahtar, deger] of Object.entries(birlesik)) {
      if (deger !== undefined && deger !== "") p.set(anahtar, String(deger));
    }
    const qs = p.toString();
    return qs ? `/admin?${qs}` : "/admin";
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold text-ink-950">Teklif talepleri</h1>
        <p className="text-sm text-ink-600">{toplam} kayıt</p>
      </div>

      {/* Durum filtresi */}
      <div className="mb-4 flex flex-wrap gap-2">
        <Link
          href={baglanti({ durum: undefined, sayfa: undefined })}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
            !aktifDurum
              ? "border-brand-600 bg-brand-600 text-white"
              : "border-ink-200 bg-white text-ink-700 hover:border-ink-300",
          )}
        >
          Tümü
        </Link>
        {teklifDurumlari.map((d, i) => (
          <Link
            key={d}
            href={baglanti({ durum: d, sayfa: undefined })}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
              aktifDurum === d
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-ink-200 bg-white text-ink-700 hover:border-ink-300",
            )}
          >
            {durumEtiketi[d]}
            <span className={cn("ml-1.5", aktifDurum === d ? "text-white/70" : "text-ink-400")}>
              {sayimlar[i]?.count ?? 0}
            </span>
          </Link>
        ))}
      </div>

      {/* Arama */}
      <form method="get" action="/admin" className="mb-6 flex gap-2">
        {aktifDurum && <input type="hidden" name="durum" value={aktifDurum} />}
        <input
          type="search"
          name="q"
          defaultValue={arama}
          placeholder="Ad, firma, telefon veya talep no"
          className="w-full max-w-xs rounded-full border border-ink-200 bg-white px-4 py-2 text-sm text-ink-900 transition-colors hover:border-ink-300 focus:border-brand-600 focus:outline-none"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-full border border-ink-200 bg-white px-4 py-2 text-sm text-ink-700 transition-colors hover:border-ink-300"
        >
          Ara
        </button>
        {arama && (
          <Link
            href={baglanti({ q: undefined, sayfa: undefined })}
            className="self-center text-sm text-ink-500 hover:text-brand-700"
          >
            Temizle
          </Link>
        )}
      </form>

      <TalepTablosu satirlar={satirlar} />

      {sonSayfa > 1 && (
        <div className="mt-6 flex items-center justify-between text-sm">
          {sayfaNo > 1 ? (
            <Link
              href={baglanti({ sayfa: sayfaNo - 1 })}
              className="rounded-full border border-ink-200 bg-white px-4 py-2 text-ink-700 hover:border-ink-300"
            >
              ← Önceki
            </Link>
          ) : (
            <span />
          )}
          <span className="text-ink-500">
            Sayfa {sayfaNo} / {sonSayfa}
          </span>
          {sayfaNo < sonSayfa ? (
            <Link
              href={baglanti({ sayfa: sayfaNo + 1 })}
              className="rounded-full border border-ink-200 bg-white px-4 py-2 text-ink-700 hover:border-ink-300"
            >
              Sonraki →
            </Link>
          ) : (
            <span />
          )}
        </div>
      )}
    </>
  );
}
