import { z } from "zod";

import { services } from "./services";

const serviceSlugs = services.map((service) => service.slug);

/** Yüklenebilecek dosyalar — cephe fotoğrafı, logo ve ölçü krokisi. */
export const ACCEPTED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "application/pdf",
];
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
export const MAX_FILE_COUNT = 5;

/**
 * Teklif formu doğrulama şeması.
 * Hem istemcide (react-hook-form) hem sunucuda (/api/teklif) kullanılır.
 */
export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Adınızı ve soyadınızı yazın."),
  company: z.string().trim().max(120, "Firma adı çok uzun.").optional().or(z.literal("")),
  phone: z
    .string()
    .trim()
    .min(10, "Telefon numaranızı yazın.")
    // 0 ile başlayan, +90'lı veya boşluklu/parantezli yazımların tamamını kabul eder
    .regex(/^[+\d][\d\s()\-./]{9,19}$/, "Geçerli bir telefon numarası girin."),
  email: z
    .string()
    .trim()
    .email("Geçerli bir e-posta adresi girin.")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  service: z.enum(serviceSlugs as [string, ...string[]], {
    error: "Hangi hizmetle ilgilendiğinizi seçin.",
  }),
  dimensions: z.string().trim().max(200).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Projenizi birkaç cümleyle anlatın (en az 10 karakter).")
    .max(2000, "Mesaj çok uzun."),
  // literal(true) yerine boolean + refine: form varsayılanı false olabilsin diye
  consent: z.boolean().refine((value) => value === true, {
    error: "Devam etmek için kişisel verilerin işlenmesini onaylamanız gerekiyor.",
  }),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

/**
 * Yüklenmiş tek bir dosyanın istemci beyanı.
 *
 * Byte'lar tarayıcıdan doğrudan Supabase Storage'a gider; sunucuya yalnızca
 * bu meta veri ulaşır. Beyan uydurulabileceği için /api/teklif ayrıca
 * Storage'ı listeleyip gerçekten var olduğunu doğrular.
 */
export const dosyaMetaSemasi = z.object({
  yol: z.string().min(1).max(300),
  ad: z.string().min(1).max(255),
  boyut: z.number().int().positive().max(MAX_FILE_SIZE, "Dosya boyutu 10 MB'ı aşamaz."),
  tip: z.enum(ACCEPTED_FILE_TYPES as [string, ...string[]], {
    error: "Desteklenmeyen dosya türü.",
  }),
});

export type DosyaMeta = z.infer<typeof dosyaMetaSemasi>;

/**
 * /api/teklif'in JSON gövdesi: form alanları + yükleme referansları.
 *
 * !! Bu dosya QuoteForm.tsx üzerinden İSTEMCİ PAKETİNE giriyor !!
 * Buraya `server-only`, `@supabase/*` veya `node:*` import'u eklemeyin —
 * derleme anında kırılır.
 */
export const quotePayloadSchema = quoteSchema.extend({
  // Yalnızca dosya yüklenmişse gelir; /api/teklif/yukleme-izni üretir.
  // Eksikse sunucu kendi üretir — tarayıcının UUID üretmesine gerek yok.
  taslakId: z.uuid("Geçersiz talep kimliği.").optional(),
  dosyalar: z
    .array(dosyaMetaSemasi)
    .max(MAX_FILE_COUNT, `En fazla ${MAX_FILE_COUNT} dosya yüklenebilir.`)
    .default([]),
});

export type QuotePayload = z.infer<typeof quotePayloadSchema>;

/** Tek bir dosyayı doğrular; sorun varsa Türkçe hata mesajı döner. */
export function validateFile(file: File): string | null {
  if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
    return `${file.name}: yalnızca JPG, PNG, WEBP ve PDF dosyaları yüklenebilir.`;
  }
  if (file.size > MAX_FILE_SIZE) {
    return `${file.name}: dosya boyutu 10 MB'ı aşamaz.`;
  }
  return null;
}
