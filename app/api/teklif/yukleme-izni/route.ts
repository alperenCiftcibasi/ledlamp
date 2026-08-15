import { randomUUID } from "node:crypto";

import { NextResponse } from "next/server";
import { z } from "zod";

import { HIZ_MESAJI, yuklemeHizAsildi, yuklemeIzniKaydet } from "@/lib/hiz-limit";
import { istekIpHash } from "@/lib/istek";
import { ACCEPTED_FILE_TYPES, MAX_FILE_COUNT, MAX_FILE_SIZE } from "@/lib/quote-schema";
import { imzaliYuklemeUrlleri } from "@/lib/supabase/depolama";

/**
 * Teklif eki yükleme izni.
 *
 * Neden var: Vercel'de serverless istek gövdesi sınırı 4,5 MB; formumuz ise
 * 5 × 10 MB'a izin veriyor. Dosyalar sunucudan geçemez. Bunun yerine istemci
 * buradan imzalı bir yükleme adresi alıp byte'ları DOĞRUDAN Supabase
 * Storage'a PUT eder. Vercel'e yalnızca birkaç kilobaytlık JSON uğrar.
 */

export const maxDuration = 15;

const istekSemasi = z.object({
  dosyalar: z
    .array(
      z.object({
        ad: z.string().min(1).max(255),
        boyut: z.number().int().positive().max(MAX_FILE_SIZE, "Dosya boyutu 10 MB'ı aşamaz."),
        tip: z.enum(ACCEPTED_FILE_TYPES as [string, ...string[]], {
          error: "Yalnızca JPG, PNG, WEBP ve PDF dosyaları yüklenebilir.",
        }),
      }),
    )
    .min(1, "Dosya belirtilmedi.")
    .max(MAX_FILE_COUNT, `En fazla ${MAX_FILE_COUNT} dosya yüklenebilir.`),
});

export async function POST(request: Request) {
  let govde: unknown;
  try {
    govde = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "İstek gövdesi okunamadı." }, { status: 400 });
  }

  const cozum = istekSemasi.safeParse(govde);
  if (!cozum.success) {
    const ilkHata =
      cozum.error.issues[0]?.message ?? "Dosya bilgileri eksik veya hatalı.";
    return NextResponse.json({ ok: false, error: ilkHata }, { status: 400 });
  }

  const { dosyalar } = cozum.data;
  const ipHash = istekIpHash(request);

  if (await yuklemeHizAsildi(ipHash, dosyalar.length)) {
    return NextResponse.json({ ok: false, error: HIZ_MESAJI }, { status: 429 });
  }

  const taslakId = randomUUID();

  try {
    const yuklemeler = await imzaliYuklemeUrlleri(taslakId, dosyalar);
    await yuklemeIzniKaydet(ipHash, dosyalar.length);

    return NextResponse.json({ ok: true, taslakId, yuklemeler });
  } catch (hata) {
    console.error("[yukleme-izni] imzalı adres üretilemedi", hata);
    return NextResponse.json(
      { ok: false, error: "Dosya yükleme hazırlanamadı. Lütfen tekrar deneyin." },
      { status: 500 },
    );
  }
}
