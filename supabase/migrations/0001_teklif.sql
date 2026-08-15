-- =====================================================================
-- LedLamp — teklif talepleri şeması (Faz 2)
--
-- Çalıştırma: Supabase Dashboard > SQL Editor > yeni sorgu > yapıştır > Run.
-- Tek seferlik. Hatasız biterse Table Editor'de üç tablo görünmeli:
--   teklif_talepleri, teklif_dosyalari, admin_kullanicilar
-- =====================================================================

create extension if not exists pgcrypto;   -- gen_random_uuid()

-- ---------------------------------------------------------------------
-- Talep durumu.
-- Etiketler bilinçli olarak diakritiksiz (SQL/enum içinde güvenli).
-- Türkçe karşılıkları ve rozet renkleri lib/teklif-durum.ts içinde.
-- ---------------------------------------------------------------------
create type teklif_durumu as enum ('yeni', 'gorusuldu', 'teklif_verildi', 'kapandi');

-- İnsan-okur referans numarası için sayaç.
-- NOT: Sayaç yıl başında sıfırlanmaz; 2027'nin ilk talebi TL-2027-0143
-- gibi görünebilir. Numara benzersiz ve artan olduğu sürece sorun değil.
create sequence teklif_ref_seq start 1;

-- ---------------------------------------------------------------------
-- Ana tablo. Kolonlar lib/quote-schema.ts alanlarıyla birebir eşleşir;
-- check kısıtları oradaki zod sınırlarını yansıtır (savunma derinliği:
-- uygulama katmanı atlansa bile veritabanı bozuk veri kabul etmez).
-- ---------------------------------------------------------------------
create table public.teklif_talepleri (
  id            uuid primary key default gen_random_uuid(),

  ref_kod       text not null unique
                default 'TL-' || to_char(now(), 'YYYY') || '-'
                       || lpad(nextval('teklif_ref_seq')::text, 4, '0'),

  -- --- form alanları (zod adı -> kolon adı) ---
  ad            text        not null check (char_length(ad) between 2 and 120),      -- name
  firma         text            null check (char_length(firma) <= 120),              -- company
  telefon       text        not null check (char_length(telefon) between 10 and 20), -- phone
  eposta        text            null check (char_length(eposta) <= 254),             -- email
  sehir         text            null check (char_length(sehir) <= 80),               -- city
  hizmet        text        not null check (char_length(hizmet) <= 64),              -- service
  olculer       text            null check (char_length(olculer) <= 200),            -- dimensions
  mesaj         text        not null check (char_length(mesaj) between 10 and 2000), -- message
  onay          boolean     not null check (onay is true),                           -- consent
  onay_tarihi   timestamptz not null default now(),

  -- --- iş akışı ---
  durum             teklif_durumu not null default 'yeni',
  admin_notu        text          null check (char_length(admin_notu) <= 5000),
  eposta_gonderildi boolean       not null default false,

  -- --- Storage klasör öneki: talepler/{taslak_id}/... ---
  taslak_id     uuid        not null unique,

  -- --- meta (90 gün sonra otomatik temizlenir, aşağı bakın) ---
  ip_hash       text            null check (char_length(ip_hash) = 64),
  user_agent    text            null check (char_length(user_agent) <= 512),
  referrer      text            null check (char_length(referrer) <= 512),

  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

comment on column public.teklif_talepleri.hizmet is
  'lib/services.ts içindeki slug. Bilinçli olarak FK/CHECK yok: hizmet içeriği
   kod tarafında tutuluyor, yeni hizmet eklemek migration gerektirmemeli.
   Doğrulama zod tarafında (z.enum(serviceSlugs)) yapılıyor.';

comment on column public.teklif_talepleri.ip_hash is
  'sha256(ip + IP_HASH_SALT). Ham IP saklanmıyor (KVKK veri minimizasyonu).
   Yalnızca hız sınırlama için kullanılır, 90 gün sonra NULL yapılır.';

create index teklif_talepleri_durum_idx  on public.teklif_talepleri (durum, created_at desc);
create index teklif_talepleri_tarih_idx  on public.teklif_talepleri (created_at desc);
create index teklif_talepleri_iphash_idx on public.teklif_talepleri (ip_hash, created_at desc);

-- updated_at otomatik güncellensin
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger teklif_talepleri_updated_at
  before update on public.teklif_talepleri
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- Dosya ekleri — AYRI TABLO (JSONB kolon değil).
-- Gerekçe: /admin/dosya/[id] rotası tek dosyayı id ile çekip "bu dosya
-- gerçekten şu talebe mi ait?" kontrolü yapmak zorunda. Tablo bunu indeksli
-- tek satır sorgusuna indiriyor; JSONB'de her seferinde dizi taranırdı.
-- ---------------------------------------------------------------------
create table public.teklif_dosyalari (
  id           uuid primary key default gen_random_uuid(),
  talep_id     uuid   not null references public.teklif_talepleri(id) on delete cascade,
  storage_yolu text   not null unique,
  dosya_adi    text   not null check (char_length(dosya_adi) <= 255),
  boyut        bigint not null check (boyut > 0 and boyut <= 10485760),  -- 10 MB
  mime         text   not null check (char_length(mime) <= 128),
  created_at   timestamptz not null default now()
);

create index teklif_dosyalari_talep_idx on public.teklif_dosyalari (talep_id);

-- ---------------------------------------------------------------------
-- Admin izin listesi.
-- auth.users'a kayıtlı olmak YETMEZ; burada da bir satır olmak gerekir.
-- Kayıt olmayı bir şekilde başaran biri bile bu tabloya giremediği için
-- panelde hiçbir şey göremez.
-- ---------------------------------------------------------------------
create table public.admin_kullanicilar (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  eposta     text not null,
  ad         text,
  created_at timestamptz not null default now()
);

-- =====================================================================
-- ROW LEVEL SECURITY
--
-- Supabase'in anon anahtarı tanım gereği herkese açıktır ve PostgREST
-- ucu (https://<proje>.supabase.co/rest/v1/...) internete bakar.
-- Tek savunma budur.
--
-- RLS AÇIK + SIFIR POLICY => anon ve authenticated rolleri için her şey
-- reddedilir. Bilinçli olarak hiçbir policy yazılmıyor.
-- Tüm sunucu kodumuz service_role kullanıyor; o RLS'i bypass eder.
-- =====================================================================
alter table public.teklif_talepleri   enable row level security;
alter table public.teklif_dosyalari   enable row level security;
alter table public.admin_kullanicilar enable row level security;

-- Kemer + askı: rol izinlerini de geri alıyoruz.
revoke all on public.teklif_talepleri   from anon, authenticated;
revoke all on public.teklif_dosyalari   from anon, authenticated;
revoke all on public.admin_kullanicilar from anon, authenticated;
revoke all on sequence public.teklif_ref_seq from anon, authenticated;

-- =====================================================================
-- Hız sınırlama yardımcısı.
-- Serverless'ta bellek içi sayaç tutulamaz (her istek ayrı bir çalıştırma),
-- bu yüzden sayım veritabanında yapılıyor — tek indeksli sorgu.
-- =====================================================================
create or replace function public.teklif_hiz_kontrol(p_ip_hash text)
returns table (son_saat int, son_gun int)
language sql
security definer
set search_path = public
as $$
  select
    count(*) filter (where created_at > now() - interval '1 hour')::int,
    count(*) filter (where created_at > now() - interval '1 day')::int
  from public.teklif_talepleri
  where ip_hash = p_ip_hash;
$$;

revoke all on function public.teklif_hiz_kontrol(text) from anon, authenticated;

-- ---------------------------------------------------------------------
-- Yükleme izni sayacı.
--
-- teklif_hiz_kontrol yalnızca GÖNDERİLMİŞ talepleri sayar; oysa imzalı
-- yükleme adresi talep henüz oluşmadan verilir. Bu tablo olmadan hiç talep
-- göndermeyen biri sınırsız yükleme adresi alıp depoyu doldurabilirdi.
-- ---------------------------------------------------------------------
create table public.teklif_yukleme_izinleri (
  id           bigserial primary key,
  ip_hash      text not null check (char_length(ip_hash) = 64),
  dosya_sayisi int  not null check (dosya_sayisi between 1 and 5),
  created_at   timestamptz not null default now()
);

create index teklif_yukleme_izinleri_idx
  on public.teklif_yukleme_izinleri (ip_hash, created_at desc);

alter table public.teklif_yukleme_izinleri enable row level security;
revoke all on public.teklif_yukleme_izinleri from anon, authenticated;
revoke all on sequence public.teklif_yukleme_izinleri_id_seq from anon, authenticated;

-- Son bir saatte verilen izin ve dosya sayısı.
create or replace function public.teklif_yukleme_hiz_kontrol(p_ip_hash text)
returns table (izin_sayisi int, dosya_sayisi int)
language sql
security definer
set search_path = public
as $$
  select
    count(*)::int,
    coalesce(sum(dosya_sayisi), 0)::int
  from public.teklif_yukleme_izinleri
  where ip_hash = p_ip_hash
    and created_at > now() - interval '1 hour';
$$;

revoke all on function public.teklif_yukleme_hiz_kontrol(text) from anon, authenticated;

-- =====================================================================
-- KVKK: 90 günden eski kayıtlarda teşhis meta verisini temizle.
-- Supabase Dashboard > Integrations > Cron ile günlük çalıştırın:
--   select public.teklif_meta_temizle();
-- =====================================================================
create or replace function public.teklif_meta_temizle() returns void
language sql
security definer
set search_path = public
as $$
  update public.teklif_talepleri
     set ip_hash = null, user_agent = null, referrer = null
   where created_at < now() - interval '90 days'
     and (ip_hash is not null or user_agent is not null or referrer is not null);

  -- Yükleme izin kayıtları yalnızca 1 saatlik pencere için gerekli;
  -- 7 günden eskisi tutulmaz (tablo şişmesin).
  delete from public.teklif_yukleme_izinleri
   where created_at < now() - interval '7 days';
$$;

revoke all on function public.teklif_meta_temizle() from anon, authenticated;
