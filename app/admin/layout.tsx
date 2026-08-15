import type { Metadata } from "next";
import Link from "next/link";

import { mevcutAdmin } from "@/lib/admin-auth";

export const metadata: Metadata = {
  // Kök layout'ta `template: "%s | LedLamp"` var — firma adını burada
  // tekrarlamıyoruz, yoksa "Yönetim | LedLamp | LedLamp" oluyor.
  title: "Yönetim",
  robots: { index: false, follow: false },
};

/**
 * Admin kabuğu.
 *
 * !! Burada YETKİ KONTROLÜ YOK — bilinçli !!
 * (a) Next dokümanı layout'ları güvenlik sınırı saymıyor: navigasyonda
 *     yeniden render olmazlar ve alt segmentleri durdurmazlar.
 * (b) Bu layout /admin/giris'i de sarıyor; burada yönlendirme yapsaydık
 *     sonsuz döngü oluşurdu.
 * Gerçek kontrol her sayfa/action/route içinde yoneticiOturumu() ile yapılır.
 *
 * Aşağıdaki mevcutAdmin() çağrısı yalnızca başlıkta kimin girdiğini
 * göstermek için; yönlendirme yapmaz ve cache() sayesinde sayfanın kendi
 * kontrolüyle aynı sorguyu paylaşır.
 */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await mevcutAdmin();

  return (
    <div className="min-h-full bg-ink-50">
      {admin && (
        <header className="border-b border-ink-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <Link
              href="/admin"
              className="font-display text-lg font-semibold text-ink-950 transition-colors hover:text-brand-700"
            >
              LedLamp <span className="font-normal text-ink-500">yönetim</span>
            </Link>

            <div className="flex items-center gap-4">
              <span className="hidden text-sm text-ink-600 sm:inline">{admin.eposta}</span>
              <Link
                href="/"
                className="text-sm text-ink-600 transition-colors hover:text-brand-700"
              >
                Siteye dön
              </Link>
              <form action="/admin/cikis" method="post">
                <button
                  type="submit"
                  className="cursor-pointer rounded-full border border-ink-200 px-3.5 py-1.5 text-sm text-ink-700 transition-colors hover:border-ink-300 hover:bg-ink-50"
                >
                  Çıkış
                </button>
              </form>
            </div>
          </div>
        </header>
      )}

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
