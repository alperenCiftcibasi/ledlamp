import "server-only";

import { sunucuEnv } from "./env";
import { getService } from "./services";
import { site } from "./site.config";
import type { TeklifDosyasi, TeklifTalebi } from "./supabase/tipler";

/**
 * Resend üzerinden bildirim e-postası.
 *
 * `resend` paketi bilinçli olarak kurulmadı: API tek bir POST isteği, bunun
 * için bağımlılık eklemenin karşılığı yok.
 */

const RESEND_UC = "https://api.resend.com/emails";

/** HTML enjeksiyonunu engeller — mesaj alanı serbest kullanıcı girdisidir. */
function kacir(deger: string | null | undefined): string {
  if (!deger) return "";
  return deger
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function satir(baslik: string, deger: string | null | undefined): string {
  if (!deger) return "";
  return `
    <tr>
      <td style="padding:6px 12px 6px 0;color:#74747a;font-size:14px;white-space:nowrap;vertical-align:top">${kacir(baslik)}</td>
      <td style="padding:6px 0;color:#2c2c2e;font-size:14px">${kacir(deger)}</td>
    </tr>`;
}

function govde(talep: TeklifTalebi, dosyalar: TeklifDosyasi[]): string {
  const hizmetAdi = getService(talep.hizmet)?.title ?? talep.hizmet;

  const dosyaListesi =
    dosyalar.length > 0
      ? `<p style="margin:20px 0 6px;color:#74747a;font-size:14px">Ekler (${dosyalar.length})</p>
         <ul style="margin:0;padding-left:18px;color:#2c2c2e;font-size:14px">
           ${dosyalar
             .map(
               (d) =>
                 `<li>${kacir(d.dosya_adi)} <span style="color:#929296">(${(d.boyut / 1024 / 1024).toFixed(1)} MB)</span></li>`,
             )
             .join("")}
         </ul>
         <p style="margin:6px 0 0;color:#929296;font-size:13px">
           Dosyaları indirmek için yönetim panelindeki talebi açın.
         </p>`
      : "";

  return `
  <div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px">
    <p style="margin:0 0 4px;color:#1973b8;font-size:13px;letter-spacing:.08em;text-transform:uppercase">
      ${kacir(site.name)} — yeni teklif talebi
    </p>
    <h1 style="margin:0 0 2px;color:#231f20;font-size:22px">${kacir(talep.ad)}</h1>
    <p style="margin:0 0 20px;color:#74747a;font-size:14px">
      Talep no: <strong style="color:#2c2c2e">${kacir(talep.ref_kod)}</strong>
    </p>

    <table style="border-collapse:collapse;width:100%">
      ${satir("Telefon", talep.telefon)}
      ${satir("E-posta", talep.eposta)}
      ${satir("Firma", talep.firma)}
      ${satir("Şehir", talep.sehir)}
      ${satir("Hizmet", hizmetAdi)}
      ${satir("Ölçü", talep.olculer)}
    </table>

    <p style="margin:20px 0 6px;color:#74747a;font-size:14px">Proje açıklaması</p>
    <div style="white-space:pre-wrap;background:#f7f7f8;border-left:3px solid #1973b8;padding:12px 14px;color:#2c2c2e;font-size:14px;border-radius:0 6px 6px 0">${kacir(talep.mesaj)}</div>

    ${dosyaListesi}

    <p style="margin:24px 0 0;color:#929296;font-size:12px;border-top:1px solid #ededee;padding-top:12px">
      Bu bildirim ${kacir(site.name)} web sitesindeki teklif formundan otomatik gönderildi.
    </p>
  </div>`;
}

/** Düz metin alternatifi — spam filtreleri ve metin okuyucular için. */
function duzMetin(talep: TeklifTalebi, dosyalar: TeklifDosyasi[]): string {
  const hizmetAdi = getService(talep.hizmet)?.title ?? talep.hizmet;

  return [
    `Yeni teklif talebi — ${talep.ref_kod}`,
    "",
    `Ad Soyad : ${talep.ad}`,
    `Telefon  : ${talep.telefon}`,
    talep.eposta ? `E-posta  : ${talep.eposta}` : null,
    talep.firma ? `Firma    : ${talep.firma}` : null,
    talep.sehir ? `Şehir    : ${talep.sehir}` : null,
    `Hizmet   : ${hizmetAdi}`,
    talep.olculer ? `Ölçü     : ${talep.olculer}` : null,
    "",
    "Proje açıklaması:",
    talep.mesaj,
    dosyalar.length > 0 ? `\nEkler (${dosyalar.length}): ${dosyalar.map((d) => d.dosya_adi).join(", ")}` : null,
  ]
    .filter((s) => s !== null)
    .join("\n");
}

/**
 * Yeni talep bildirimini gönderir.
 * Hata fırlatmaz — bildirim gidemese bile talep zaten kaydedilmiş durumda,
 * isteği başarısız saymanın anlamı yok. Sonucu boolean olarak döner.
 */
export async function bildirimGonder(
  talep: TeklifTalebi,
  dosyalar: TeklifDosyasi[] = [],
): Promise<boolean> {
  try {
    const env = sunucuEnv();

    const yanit = await fetch(RESEND_UC, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.RESEND_FROM,
        to: [env.TEKLIF_BILDIRIM_ALICI],
        subject: `Yeni teklif talebi — ${talep.ref_kod} · ${talep.ad}`,
        html: govde(talep, dosyalar),
        text: duzMetin(talep, dosyalar),
        // Müşteri e-posta bıraktıysa doğrudan "yanıtla" ile dönülebilsin.
        ...(talep.eposta ? { reply_to: talep.eposta } : {}),
      }),
    });

    if (!yanit.ok) {
      console.error("[eposta] Resend hatası", yanit.status, await yanit.text().catch(() => ""));
      return false;
    }

    return true;
  } catch (hata) {
    console.error("[eposta] gönderilemedi", hata);
    return false;
  }
}
