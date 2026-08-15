import Link from "next/link";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";

import { DurumRozeti } from "@/components/admin/DurumRozeti";
import { yoneticiOturumu } from "@/lib/admin-auth";
import { boyutBicimle, tarihBicimle } from "@/lib/bicim";
import { getService } from "@/lib/services";
import { whatsappLink } from "@/lib/site.config";
import { servisIstemcisi } from "@/lib/supabase/servis";
import type { TeklifDosyasi, TeklifTalebi } from "@/lib/supabase/tipler";
import { durumEtiketi, teklifDurumlari } from "@/lib/teklif-durum";
import { talebiGuncelle } from "../../actions";

export const dynamic = "force-dynamic";

export default async function TalepDetay({
  params,
  searchParams,
}: {
  // Next 16: params ve searchParams Promise; senkron erişim kaldırıldı.
  params: Promise<{ id: string }>;
  searchParams: Promise<{ kaydedildi?: string; hata?: string }>;
}) {
  await yoneticiOturumu();

  const { id } = await params;
  const { kaydedildi, hata } = await searchParams;

  const db = servisIstemcisi();

  const { data: talep, error } = await db
    .from("teklif_talepleri")
    .select("*")
    .eq("id", id)
    .maybeSingle<TeklifTalebi>();

  if (error) {
    console.error("[admin] talep okunamadı", id, error);
  }
  if (!talep) notFound();

  const { data: dosyalar } = await db
    .from("teklif_dosyalari")
    .select("*")
    .eq("talep_id", talep.id)
    .order("storage_yolu");

  const ekler = (dosyalar ?? []) as TeklifDosyasi[];
  const hizmetAdi = getService(talep.hizmet)?.title ?? talep.hizmet;

  return (
    <>
      <Link href="/admin" className="mb-5 inline-block text-sm text-ink-600 hover:text-brand-700">
        ← Tüm talepler
      </Link>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-2xl font-semibold text-ink-950">{talep.ad}</h1>
        <DurumRozeti durum={talep.durum} />
        <span className="text-sm text-ink-500">{talep.ref_kod}</span>
      </div>

      {kaydedildi && (
        <p className="mb-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Değişiklikler kaydedildi.
        </p>
      )}
      {hata && (
        <p role="alert" className="mb-5 rounded-xl bg-spectrum-red/10 px-4 py-3 text-sm text-ink-800">
          Kaydedilemedi. Lütfen tekrar deneyin.
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Talep bilgileri */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <Bilgi baslik="Telefon">
                <a href={`tel:${talep.telefon}`} className="text-brand-700 hover:underline">
                  {talep.telefon}
                </a>
                <a
                  href={whatsappLink(`Merhaba, ${talep.ref_kod} numaralı teklif talebiniz hakkında arıyorum.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-3 text-sm text-ink-500 hover:text-brand-700"
                >
                  WhatsApp
                </a>
              </Bilgi>

              <Bilgi baslik="E-posta">
                {talep.eposta ? (
                  <a href={`mailto:${talep.eposta}`} className="text-brand-700 hover:underline">
                    {talep.eposta}
                  </a>
                ) : (
                  <span className="text-ink-400">—</span>
                )}
              </Bilgi>

              <Bilgi baslik="Firma">{talep.firma ?? <span className="text-ink-400">—</span>}</Bilgi>
              <Bilgi baslik="Şehir">{talep.sehir ?? <span className="text-ink-400">—</span>}</Bilgi>
              <Bilgi baslik="Hizmet">{hizmetAdi}</Bilgi>
              <Bilgi baslik="Ölçü">{talep.olculer ?? <span className="text-ink-400">—</span>}</Bilgi>
              <Bilgi baslik="Geliş tarihi">{tarihBicimle(talep.created_at)}</Bilgi>
              <Bilgi baslik="Bildirim e-postası">
                {talep.eposta_gonderildi ? "Gönderildi" : "Gönderilemedi"}
              </Bilgi>
            </dl>

            <div className="mt-6">
              <p className="mb-2 text-sm font-medium text-ink-800">Proje açıklaması</p>
              <div className="rounded-xl border-l-3 border-brand-600 bg-ink-50 px-4 py-3 text-ink-800 whitespace-pre-wrap">
                {talep.mesaj}
              </div>
            </div>
          </div>

          {/* Ekler */}
          <div className="mt-6 rounded-2xl border border-ink-200 bg-white p-6">
            <p className="mb-3 text-sm font-medium text-ink-800">Ekler ({ekler.length})</p>
            {ekler.length === 0 ? (
              <p className="text-sm text-ink-500">Bu talebe dosya eklenmemiş.</p>
            ) : (
              <ul className="divide-y divide-ink-100">
                {ekler.map((dosya) => (
                  <li key={dosya.id} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="min-w-0 truncate text-sm text-ink-800">{dosya.dosya_adi}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="text-xs text-ink-500">{boyutBicimle(dosya.boyut)}</span>
                      <a
                        href={`/admin/dosya/${dosya.id}`}
                        className="inline-flex items-center gap-1 text-sm text-brand-700 hover:underline"
                      >
                        <Download className="size-4" aria-hidden="true" />
                        İndir
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Durum + not */}
        <div>
          <form
            action={talebiGuncelle}
            className="rounded-2xl border border-ink-200 bg-white p-6 lg:sticky lg:top-6"
          >
            <input type="hidden" name="id" value={talep.id} />

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink-800">Durum</span>
              <select
                name="durum"
                defaultValue={talep.durum}
                className="w-full cursor-pointer rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 transition-colors hover:border-ink-300 focus:border-brand-600 focus:outline-none"
              >
                {teklifDurumlari.map((d) => (
                  <option key={d} value={d}>
                    {durumEtiketi[d]}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-medium text-ink-800">Not</span>
              <textarea
                name="admin_notu"
                rows={7}
                defaultValue={talep.admin_notu ?? ""}
                placeholder="Görüşme notu, verilen fiyat, sonraki adım…"
                className="w-full resize-y rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 transition-colors hover:border-ink-300 focus:border-brand-600 focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="mt-5 w-full cursor-pointer rounded-full bg-brand-600 px-5 py-3 font-medium text-white transition-colors hover:bg-brand-700"
            >
              Kaydet
            </button>

            <p className="mt-3 text-xs text-ink-500">
              Son güncelleme: {tarihBicimle(talep.updated_at)}
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

function Bilgi({ baslik, children }: { baslik: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="mb-0.5 text-xs tracking-wide text-ink-500 uppercase">{baslik}</dt>
      <dd className="text-ink-900">{children}</dd>
    </div>
  );
}
