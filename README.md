# LedLamp — Kurumsal Web Sitesi

LED tabanlı reklam tabelaları ve türevlerini üreten **LedLamp** için kurumsal web sitesi.
Next.js 16 (App Router) + TypeScript + Tailwind CSS v4.

## Çalıştırma

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # üretim derlemesi (10 hizmet sayfası statik üretilir)
npm start          # derlenmiş sürümü çalıştırır
npx tsc --noEmit   # tip kontrolü
npx eslint .       # lint
```

## Yapı

```
app/
  page.tsx                  Ana sayfa (9 bölüm)
  hizmetler/[slug]/         10 hizmet sayfası — tek şablon, SSG
  galeri/ hakkimizda/ nasil-calisir/ iletisim/ teklif-al/
  api/teklif/route.ts       Teklif formu uç noktası (FAZ 1: stub)
  sitemap.ts robots.ts opengraph-image.tsx not-found.tsx
components/
  layout/                   Header (mega menü + mobil drawer), Footer, sabit iletişim
  home/                     Ana sayfa bölümleri
  gallery/                  Referans iş kartı ve filtre
  ui/                       Container, Section, Button, Accordion, Breadcrumb, PageHero…
  SignMockup.tsx            Temsili tabela görseli (fotoğraf yerine)
  QuoteForm.tsx             Teklif formu (react-hook-form + zod)
lib/
  services.ts               10 hizmetin TEK KAYNAĞI — içerik, SEO, teknik tablo, SSS
  site.config.ts            İletişim, adres, sosyal medya, çalışma saatleri  ← PLACEHOLDER
  content.ts gallery.ts nav.ts jsonld.ts accent.ts quote-schema.ts cn.ts
scripts/export-logo.py      Kaynak PDF → SVG/PNG logo varlıkları
```

## Marka sistemi

Renkler ve logo, kaynak PDF'ten (`lop lamp logo1.pdf`) doğrudan çıkarıldı. Logo tamamen
vektör olduğu için SVG'ye kayıpsız çevrildi.

| Token | Hex | Kullanım |
|---|---|---|
| `brand-600` | `#1973B8` | Primary — CTA, linkler |
| `ink-700` | `#4D4D4F` | Gövde metni (logo wordmark grisi) |
| `ink-950` | `#231F20` | Koyu bölüm zeminleri |
| `spectrum-*` | 6 renk | LED ışın aksanları (dekoratif) |

Logo varlıklarını yeniden üretmek için:

```bash
python scripts/export-logo.py "C:/Users/csp/Downloads/lop lamp logo1.pdf"
```

Çıktılar: `public/logo/ledlamp-logo.svg` (açık zemin), `ledlamp-logo-white.svg` (koyu zemin),
`ledlamp-mark.svg` + `app/icon.png`, `app/apple-icon.png`.

## Değiştirilmesi gereken placeholder'lar

1. **`lib/site.config.ts`** — telefon, WhatsApp, e-posta, adres, sosyal medya, çalışma saatleri,
   `url` (kanonik alan adı) ve `stats` rakamları. Header, footer, iletişim sayfası, JSON-LD ve
   teklif formu bu tek dosyadan beslenir.
2. **`lib/gallery.ts`** — referans işler şu an temsili. Gerçek fotoğraflar geldiğinde her kayda
   `image` alanı eklenip `components/gallery/GalleryCard.tsx` içindeki `<SignMockup />`
   `<Image />` ile değiştirilir.
3. **`lib/content.ts`** — `milestones` içindeki yıllar temsilidir.
4. **`components/home/Sectors.tsx`** — gerçek müşteri logoları paylaşıldığında sektör şeridi
   logo şeridine dönüştürülebilir.
5. **`lib/fiyat-katsayilari.ts`** — fiyat hesaplayıcının bütün katsayıları **temsilî değerler**.
   `FIYAT_YAYINDA = false` olduğu sürece hesaplayıcı rakam göstermez, "fiyat aralığı çok yakında"
   yazar. Gerçek maliyetler girilip dosyadaki örnek hesap doğrulandıktan sonra bayrak `true`
   yapılmalı. Fiyata dair başka hiçbir dosyada rakam yoktur.

## Faz 2 (tamamlandı)

- **Teklif formunun gerçek gönderimi** — Supabase'e kayıt, imzalı URL ile doğrudan Storage'a
  dosya yükleme, Resend ile bildirim e-postası, bal küpü + zaman kapısı + IP hash hız sınırlama.
  Şema: `supabase/migrations/0001_teklif.sql`
- **Admin paneli** — `/admin` altında talep listesi, detay, durum/not güncelleme, ek indirme.
  Yetkilendirme `lib/admin-auth.ts` (her sayfa/action/route kendi kontrolünü yapar), oturum
  tazeleme `proxy.ts`
- **"Tasarla & Fiyat Al" konfigüratörü** — ana sayfada canlı önizleme + fiyat aralığı,
  yapılandırmayı teklif formuna aktaran devir. Katsayılar hâlâ temsilî (yukarıdaki 5. madde)

## Faz 3 (yapılmadı)

- KVKK aydınlatma metni (formda onay kutusu var, veri sorumlusu/saklama/haklar bilgisi yok)
- Galeri fotoğraflarının gerçek görsellerle değiştirilmesi ve DB'ye taşınması
- Yetim dosya temizliği (form gönderilmeden yüklenen ekler depoda kalıyor)
- Blog

## Notlar

- Proje artık kendi git reposu. Öncesinde ev dizinindeki (`C:\Users\csp`) repoyu miras alıyordu;
  `next.config.ts` içindeki `turbopack.root` bu yüzden proje dizinine sabitli — kaldırılırsa
  Turbopack yanlış kökü seçebilir.
- `AGENTS.md` içindeki blok `next dev` tarafından otomatik yazılır, elle düzenlenmemeli.
