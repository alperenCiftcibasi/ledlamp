"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, Loader2, Paperclip, Send, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { categoryLabels, servicesByCategory } from "@/lib/services";
import {
  ACCEPTED_FILE_TYPES,
  MAX_FILE_COUNT,
  quoteSchema,
  validateFile,
  type QuoteInput,
} from "@/lib/quote-schema";

type Status = "idle" | "yukleniyor" | "sending" | "sent" | "error";

/**
 * Sunucudan gelen alan hatalarının hangi input'lara yazılabileceği.
 * Sunucu `taslakId`/`dosyalar` için de hata dönebilir; bunların karşılığında
 * form alanı yok, o yüzden yalnızca gerçek alanlar setError'a geçirilir.
 */
const FORM_ALANLARI = new Set<string>([
  "name",
  "company",
  "phone",
  "email",
  "city",
  "service",
  "dimensions",
  "message",
  "consent",
]);

/** Sunucudan dönen hata gövdesi (bkz. app/api/teklif/route.ts). */
type HataYaniti = {
  error?: string;
  issues?: { fieldErrors?: Record<string, string[] | undefined> };
};

/**
 * Formun ön dolacak alanları.
 *
 * Fiyat hesaplayıcıdan gelen ziyaretçide hizmet, ölçü ve proje açıklaması
 * hazır gelir (bkz. lib/fiyat.ts → teklifOnDoldur).
 */
export type QuoteFormBaslangic = Partial<
  Pick<QuoteInput, "service" | "dimensions" | "message">
>;

export function QuoteForm({ baslangic }: { baslangic?: QuoteFormBaslangic }) {
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  /** Sunucunun döndüğü gerçek hata metni — jenerik banner yerine bu gösterilir. */
  const [serverError, setServerError] = useState<string | null>(null);
  /** Başarılı gönderimde dönen talep numarası (TL-2026-0042). */
  const [refKod, setRefKod] = useState<string | null>(null);

  // Bal küpü: botlar gizli alanı doldurur, insanlar göremez.
  const honeypot = useRef<HTMLInputElement>(null);
  // Formun ne kadar sürede doldurulduğu — 3 sn'nin altı bot sayılır.
  // useRef(Date.now()) DEĞİL: Date.now() render sırasında çağrılan saf olmayan
  // bir fonksiyon, React Compiler bunu hata sayıyor. Tembel state başlatıcısı
  // yalnızca ilk render'da bir kez çalışır.
  const [acilisZamani, setAcilisZamani] = useState(() => Date.now());

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    // /teklif-al artık her istekte sunucuda render edildiği için baslangic
    // ilk render'da hazır; useEffect/reset ile sonradan doldurmaya gerek yok.
    defaultValues: { ...baslangic, service: baslangic?.service ?? "", consent: false },
  });

  function addFiles(incoming: FileList | null) {
    if (!incoming) return;
    setFileError(null);

    const accepted: File[] = [];
    for (const file of Array.from(incoming)) {
      const error = validateFile(file);
      if (error) {
        setFileError(error);
        continue;
      }
      accepted.push(file);
    }

    setFiles((current) => {
      const next = [...current, ...accepted];
      if (next.length > MAX_FILE_COUNT) {
        setFileError(`En fazla ${MAX_FILE_COUNT} dosya yükleyebilirsiniz.`);
        return next.slice(0, MAX_FILE_COUNT);
      }
      return next;
    });
  }

  async function onSubmit(values: QuoteInput) {
    setServerError(null);

    let taslakId: string | undefined;
    let dosyalar: { yol: string; ad: string; boyut: number; tip: string }[] = [];

    // --- 1. Dosyalar doğrudan Supabase Storage'a -----------------------
    // Byte'lar sunucudan geçmez: Vercel'in 4,5 MB istek gövdesi sınırı
    // formun izin verdiği 5 × 10 MB'ı kaldıramaz.
    if (files.length > 0) {
      setStatus("yukleniyor");

      try {
        const izinYaniti = await fetch("/api/teklif/yukleme-izni", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            dosyalar: files.map((file) => ({
              ad: file.name,
              boyut: file.size,
              tip: file.type,
            })),
          }),
        });

        const izin = await izinYaniti.json().catch(() => null);

        if (!izinYaniti.ok || !izin?.ok) {
          setServerError(izin?.error ?? "Dosyalar yüklenemedi. Lütfen tekrar deneyin.");
          setStatus("error");
          return;
        }

        await Promise.all(
          files.map(async (file, index) => {
            const hedef = izin.yuklemeler[index];
            const yanit = await fetch(hedef.signedUrl, {
              method: "PUT",
              headers: { "content-type": file.type },
              body: file,
            });
            if (!yanit.ok) throw new Error(`${file.name} yüklenemedi`);
          }),
        );

        taslakId = izin.taslakId as string;
        dosyalar = files.map((file, index) => ({
          yol: izin.yuklemeler[index].yol as string,
          ad: file.name,
          boyut: file.size,
          tip: file.type,
        }));
      } catch {
        setServerError("Dosyalar yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.");
        setStatus("error");
        return;
      }
    }

    // --- 2. Form alanları + yükleme referansları -----------------------
    setStatus("sending");

    try {
      const response = await fetch("/api/teklif", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...values,
          // Bot tuzakları
          website: honeypot.current?.value ?? "",
          gecenSureMs: Date.now() - acilisZamani,
          ...(taslakId ? { taslakId } : {}),
          dosyalar,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | (HataYaniti & { ok?: boolean; ref?: string })
        | null;

      if (!response.ok) {
        // Alan bazlı hatalar doğrudan ilgili input'un altına düşsün.
        for (const [alan, mesajlar] of Object.entries(data?.issues?.fieldErrors ?? {})) {
          const mesaj = mesajlar?.[0];
          if (mesaj && FORM_ALANLARI.has(alan)) {
            setError(alan as keyof QuoteInput, { message: mesaj });
          }
        }

        setServerError(data?.error ?? "Talebiniz gönderilemedi. Lütfen tekrar deneyin.");
        setStatus("error");
        return;
      }

      setRefKod(data?.ref && data.ref !== "-" ? data.ref : null);
      setStatus("sent");
      reset();
      setFiles([]);
    } catch {
      setServerError("Sunucuya ulaşılamadı. Bağlantınızı kontrol edip tekrar deneyin.");
      setStatus("error");
    }
  }

  /** Onay ekranından forma dönerken sayaçları da sıfırla. */
  function yeniTalep() {
    setRefKod(null);
    setServerError(null);
    setAcilisZamani(Date.now());
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-ink-200 bg-white p-8 text-center sm:p-12">
        <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-spectrum-green/10">
          <CircleCheck className="size-7 text-spectrum-green" aria-hidden="true" />
        </span>
        <h2 className="mb-3 font-display text-2xl font-semibold text-ink-950">
          Talebiniz bize ulaştı
        </h2>
        <p className="mx-auto mb-6 max-w-md leading-relaxed text-ink-600">
          En geç bir iş günü içinde dönüş yapacağız. Acil bir işse WhatsApp&apos;tan yazarak süreci
          hızlandırabilirsiniz.
        </p>
        {refKod && (
          <p className="mx-auto mb-6 max-w-md text-sm text-ink-600">
            Talep numaranız:{" "}
            <strong className="font-semibold text-ink-900">{refKod}</strong>
            <br />
            <span className="text-ink-500">Bizi ararken bu numarayı belirtirseniz işimiz kolaylaşır.</span>
          </p>
        )}
        <Button variant="outline" onClick={yeniTalep}>
          Yeni talep oluştur
        </Button>
      </div>
    );
  }

  return (
    <form
      // handleSubmit(onSubmit) bilinçli olarak burada, olay anında kuruluyor.
      // Render sırasında kurulsaydı React Compiler, onSubmit'in içindeki ref
      // okumalarını render'da sanıp hata verirdi.
      onSubmit={(olay) => handleSubmit(onSubmit)(olay)}
      noValidate
      className="rounded-2xl border border-ink-200 bg-white p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Ad Soyad" required error={errors.name?.message}>
          <input
            type="text"
            autoComplete="name"
            placeholder="Adınız ve soyadınız"
            className={inputClass(!!errors.name)}
            {...register("name")}
          />
        </Field>

        <Field label="Firma" error={errors.company?.message}>
          <input
            type="text"
            autoComplete="organization"
            placeholder="Firma adı (varsa)"
            className={inputClass(!!errors.company)}
            {...register("company")}
          />
        </Field>

        <Field label="Telefon" required error={errors.phone?.message}>
          <input
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="05XX XXX XX XX"
            className={inputClass(!!errors.phone)}
            {...register("phone")}
          />
        </Field>

        <Field label="E-posta" error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            placeholder="ornek@firma.com"
            className={inputClass(!!errors.email)}
            {...register("email")}
          />
        </Field>

        <Field label="Hizmet" required error={errors.service?.message}>
          {/*
            defaultValue ayrıca veriliyor: react-hook-form değerleri ref
            üzerinden hidrasyondan SONRA yazıyor, bu yüzden sunucu HTML'i boş
            kalırdı. Hesaplayıcıdan gelen ziyaretçi formu bir an boş görmesin.
          */}
          <select
            defaultValue={baslangic?.service ?? ""}
            className={inputClass(!!errors.service)}
            {...register("service")}
          >
            <option value="">Hizmet seçin</option>
            {(["urun", "uretim"] as const).map((category) => (
              <optgroup key={category} label={categoryLabels[category].title}>
                {servicesByCategory(category).map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </Field>

        <Field label="Şehir / İlçe" error={errors.city?.message}>
          <input
            type="text"
            autoComplete="address-level2"
            placeholder="Örn. İstanbul / Kadıköy"
            className={inputClass(!!errors.city)}
            {...register("city")}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field
            label="Yaklaşık ölçü"
            hint="Cephe genişliği veya harf yüksekliği — bilmiyorsanız boş bırakın."
            error={errors.dimensions?.message}
          >
            <input
              type="text"
              placeholder="Örn. 4 m cephe, 40 cm harf yüksekliği"
              defaultValue={baslangic?.dimensions ?? ""}
              className={inputClass(!!errors.dimensions)}
              {...register("dimensions")}
            />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field label="Projeniz" required error={errors.message?.message}>
            <textarea
              rows={5}
              placeholder="Yazı/logo içeriği, malzeme tercihiniz, ışıklı olup olmayacağı ve varsa teslim tarihi beklentinizi yazabilirsiniz."
              defaultValue={baslangic?.message ?? ""}
              className={cn(inputClass(!!errors.message), "resize-y")}
              {...register("message")}
            />
          </Field>
        </div>

        {/* Dosya ekleme */}
        <div className="sm:col-span-2">
          <p className="mb-1.5 text-sm font-medium text-ink-800">
            Cephe fotoğrafı, logo veya kroki
          </p>
          <label
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink-200 px-6 py-8 text-center transition-colors hover:border-brand-500 hover:bg-brand-50/40",
              fileError && "border-spectrum-red/60",
            )}
          >
            <Paperclip className="size-5 text-ink-400" aria-hidden="true" />
            <span className="text-sm font-medium text-ink-700">
              Dosya seçin veya buraya sürükleyin
            </span>
            <span className="text-xs text-ink-500">
              JPG, PNG, WEBP veya PDF · en fazla {MAX_FILE_COUNT} dosya · dosya başına 10 MB
            </span>
            <input
              type="file"
              multiple
              accept={ACCEPTED_FILE_TYPES.join(",")}
              className="sr-only"
              onChange={(event) => {
                addFiles(event.target.files);
                event.target.value = "";
              }}
            />
          </label>

          {fileError && (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-spectrum-red">
              <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
              {fileError}
            </p>
          )}

          {files.length > 0 && (
            <ul className="mt-3 space-y-2">
              {files.map((file, index) => (
                <li
                  key={`${file.name}-${index}`}
                  className="flex items-center justify-between gap-3 rounded-lg bg-ink-50 px-3 py-2 text-sm"
                >
                  <span className="truncate text-ink-700">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => setFiles((current) => current.filter((_, i) => i !== index))}
                    className="shrink-0 cursor-pointer rounded-full p-1 text-ink-500 hover:bg-ink-200 hover:text-ink-900"
                    aria-label={`${file.name} dosyasını kaldır`}
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Onay */}
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              className="mt-1 size-4.5 shrink-0 cursor-pointer accent-brand-600"
              {...register("consent")}
            />
            <span className="text-sm leading-relaxed text-ink-600">
              Teklif hazırlanabilmesi için paylaştığım bilgilerin işlenmesini kabul ediyorum.
              Bilgileriniz yalnızca bu talep için kullanılır, üçüncü kişilerle paylaşılmaz.
            </span>
          </label>
          {errors.consent && (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-spectrum-red">
              <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
              {errors.consent.message}
            </p>
          )}
        </div>
      </div>

      {/*
        Bal küpü: ekran dışında, klavye ve ekran okuyucudan gizli. İnsan
        kullanıcı asla dolduramaz; dolu geldiyse istek sessizce yok sayılır.
      */}
      <input
        ref={honeypot}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-0 opacity-0"
      />

      {status === "error" && (
        <p
          role="alert"
          className="mt-6 flex items-start gap-2 rounded-xl bg-spectrum-red/10 px-4 py-3 text-sm text-ink-800"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-spectrum-red" aria-hidden="true" />
          {serverError ??
            "Talebiniz gönderilemedi. Lütfen tekrar deneyin veya doğrudan telefonla ulaşın."}
        </p>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={status === "sending" || status === "yukleniyor"}
        >
          {status === "yukleniyor" ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              Dosyalar yükleniyor
            </>
          ) : status === "sending" ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              Gönderiliyor
            </>
          ) : (
            <>
              <Send className="size-4.5" aria-hidden="true" />
              Teklif talebini gönder
            </>
          )}
        </Button>
        <p className="text-sm text-ink-500">Genellikle aynı gün içinde dönüş yapıyoruz.</p>
      </div>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-white px-4 py-3 text-ink-900 transition-colors placeholder:text-ink-400",
    "focus:border-brand-600 focus:outline-none",
    hasError ? "border-spectrum-red" : "border-ink-200 hover:border-ink-300",
  );
}

function Field({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {/* label alanı sarmalar: htmlFor/id eşlemesi olmadan da erişilebilir bağ kurulur */}
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink-800">
          {label}
          {required && (
            <span className="text-spectrum-red" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </span>
        {children}
      </label>
      {hint && !error && <p className="mt-1.5 text-xs text-ink-500">{hint}</p>}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-spectrum-red">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
