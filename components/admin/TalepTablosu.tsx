import Link from "next/link";
import { Paperclip } from "lucide-react";

import { kisaTarih } from "@/lib/bicim";
import { getService } from "@/lib/services";
import type { TeklifDurumu } from "@/lib/supabase/tipler";
import { DurumRozeti } from "./DurumRozeti";

export interface TabloSatiri {
  id: string;
  ref_kod: string;
  ad: string;
  firma: string | null;
  telefon: string;
  hizmet: string;
  durum: TeklifDurumu;
  created_at: string;
  dosyaSayisi: number;
}

export function TalepTablosu({ satirlar }: { satirlar: TabloSatiri[] }) {
  if (satirlar.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ink-300 bg-white p-12 text-center">
        <p className="text-ink-600">Bu filtreye uyan talep yok.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-ink-200 bg-white">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-ink-200 text-left text-xs tracking-wide text-ink-500 uppercase">
            <th className="px-4 py-3 font-medium">Talep no</th>
            <th className="px-4 py-3 font-medium">Tarih</th>
            <th className="px-4 py-3 font-medium">Müşteri</th>
            <th className="px-4 py-3 font-medium">Telefon</th>
            <th className="px-4 py-3 font-medium">Hizmet</th>
            <th className="px-4 py-3 font-medium">Durum</th>
          </tr>
        </thead>
        <tbody>
          {satirlar.map((satir) => (
            <tr
              key={satir.id}
              className="border-b border-ink-100 transition-colors last:border-0 hover:bg-ink-50"
            >
              <td className="px-4 py-3 whitespace-nowrap">
                <Link
                  href={`/admin/talep/${satir.id}`}
                  className="font-medium text-brand-700 hover:underline"
                >
                  {satir.ref_kod}
                </Link>
                {satir.dosyaSayisi > 0 && (
                  <span
                    className="ml-2 inline-flex items-center gap-0.5 text-xs text-ink-500"
                    title={`${satir.dosyaSayisi} ek`}
                  >
                    <Paperclip className="size-3" aria-hidden="true" />
                    {satir.dosyaSayisi}
                  </span>
                )}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-ink-600">
                {kisaTarih(satir.created_at)}
              </td>
              <td className="px-4 py-3">
                <span className="text-ink-900">{satir.ad}</span>
                {satir.firma && (
                  <span className="block text-xs text-ink-500">{satir.firma}</span>
                )}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <a href={`tel:${satir.telefon}`} className="text-ink-700 hover:text-brand-700">
                  {satir.telefon}
                </a>
              </td>
              <td className="px-4 py-3 text-ink-700">
                {getService(satir.hizmet)?.title ?? satir.hizmet}
              </td>
              <td className="px-4 py-3">
                <DurumRozeti durum={satir.durum} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
