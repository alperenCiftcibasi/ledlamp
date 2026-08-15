import { redirect } from "next/navigation";

import { mevcutAdmin } from "@/lib/admin-auth";
import { girisYap } from "../actions";

export const dynamic = "force-dynamic";

const hataMesajlari: Record<string, string> = {
  kimlik: "E-posta veya şifre hatalı.",
  eksik: "E-posta ve şifre alanlarını doldurun.",
  yetkisiz: "Bu hesabın yönetim paneline erişim yetkisi yok.",
};

export default async function GirisSayfasi({
  searchParams,
}: {
  // Next 16: searchParams bir Promise, senkron erişim kaldırıldı.
  searchParams: Promise<{ hata?: string }>;
}) {
  // Yetkili biri zaten girmişse panele al.
  // Yönlendirme proxy.ts'te DEĞİL burada yapılıyor: orada yapsaydık,
  // yetkisi olmayan ama oturumu olan kullanıcı sonsuz döngüye girerdi.
  if (await mevcutAdmin()) {
    redirect("/admin");
  }

  const { hata } = await searchParams;
  const mesaj = hata ? hataMesajlari[hata] : null;

  return (
    <div className="mx-auto max-w-sm py-12">
      <h1 className="mb-1 font-display text-2xl font-semibold text-ink-950">
        Yönetim girişi
      </h1>
      <p className="mb-6 text-sm text-ink-600">Teklif taleplerini görmek için giriş yapın.</p>

      {mesaj && (
        <p
          role="alert"
          className="mb-5 rounded-xl bg-spectrum-red/10 px-4 py-3 text-sm text-ink-800"
        >
          {mesaj}
        </p>
      )}

      <form action={girisYap} className="rounded-2xl border border-ink-200 bg-white p-6">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-800">E-posta</span>
          <input
            type="email"
            name="eposta"
            required
            autoComplete="username"
            className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 transition-colors hover:border-ink-300 focus:border-brand-600 focus:outline-none"
          />
        </label>

        <label className="mt-4 block">
          <span className="mb-1.5 block text-sm font-medium text-ink-800">Şifre</span>
          <input
            type="password"
            name="sifre"
            required
            autoComplete="current-password"
            className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 transition-colors hover:border-ink-300 focus:border-brand-600 focus:outline-none"
          />
        </label>

        <button
          type="submit"
          className="mt-6 w-full cursor-pointer rounded-full bg-brand-600 px-5 py-3 font-medium text-white transition-colors hover:bg-brand-700"
        >
          Giriş yap
        </button>
      </form>
    </div>
  );
}
