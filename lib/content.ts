/**
 * Ana sayfa ve kurumsal sayfalardaki sabit metinler.
 * Hizmete özel içerikler services.ts, iletişim bilgileri site.config.ts içinde.
 */

/** Neden LedLamp — değer önerileri. */
export const valueProps = [
  {
    icon: "factory",
    title: "Kendi atölyemizde üretim",
    body: "Kesim, büküm, kaynak, boya ve montaj tek çatı altında yapılır. Aracı olmadığı için hem fiyat hem teslim süresi doğrudan bizim kontrolümüzde.",
  },
  {
    icon: "ruler",
    title: "Ölçü ve keşif bizden",
    body: "Cepheyi yerinde ölçer, montaj yüzeyini ve elektrik altyapısını kontrol ederiz. Ölçü hatasından kaynaklanan sürpriz maliyet çıkmaz.",
  },
  {
    icon: "shield",
    title: "2 yıl garanti",
    body: "LED modül, güç kaynağı ve montaj işçiliği garanti kapsamında. Garanti sonrasında da yedek parça ve servis desteği veriyoruz.",
  },
  {
    icon: "truck",
    title: "Türkiye geneli montaj",
    body: "İstanbul ve çevre illerde kendi ekibimizle, diğer illerde anlaşmalı montaj ekipleriyle kurulum yapıyoruz.",
  },
  {
    icon: "zap",
    title: "Markalı elektrik ekipmanı",
    body: "LED ve güç kaynaklarında bilinen markaları kullanıyoruz; yıllar sonra bile yedek parça bulunabiliyor.",
  },
  {
    icon: "clock",
    title: "Net teslim tarihi",
    body: "Onaylı görselden sonra teslim tarihini yazılı veririz. Üretim aşamalarını fotoğrafla paylaşır, süreci takip edebilmenizi sağlarız.",
  },
] as const;

/** Nasıl çalışır — 4 adımlı süreç. */
export const processSteps = [
  {
    step: "01",
    title: "Ölçü ve keşif",
    body: "Cephenizi yerinde ölçer, montaj yüzeyini, elektrik altyapısını ve izleme mesafesini değerlendiririz. Uzak illerde ölçüyü sizin göndereceğiniz fotoğraf ve ölçülerle alırız.",
  },
  {
    step: "02",
    title: "Tasarım ve teklif",
    body: "Cephe fotoğrafınız üzerine ölçekli montaj görseli hazırlarız. Malzeme, aydınlatma ve montaj detayları netleştikten sonra kalem kalem fiyat çıkarırız.",
  },
  {
    step: "03",
    title: "Üretim",
    body: "Onaydan sonra kesim, birleştirme, boya ve elektrik montajı atölyemizde yapılır. Sevkiyat öncesi tabela en az 24 saat kesintisiz yakma testinden geçer.",
  },
  {
    step: "04",
    title: "Montaj ve teslim",
    body: "Ekibimiz cephede hizalama, sabitleme ve elektrik bağlantısını tamamlar. Sistem birlikte kontrol edilir, garanti belgesi teslim edilir.",
  },
] as const;

/** Makine parkuru — teknik kapasite. */
export const machinePark = [
  {
    name: "CNC Router",
    detail: "2100 × 3100 mm tabla",
    body: "Pleksi, kompozit, MDF, ahşap ve alüminyumda kesim, gravür ve V kanal.",
    service: "cnc-kesim",
  },
  {
    name: "Fiber Lazer",
    detail: "20 mm'ye kadar metal",
    body: "Paslanmaz, alüminyum, DKP ve galvaniz sacda çapaksız kesim.",
    service: "fiber-lazer-kesim",
  },
  {
    name: "CO₂ Lazer",
    detail: "25 mm'ye kadar pleksi",
    body: "Akrilikte cila gerektirmeyen parlak kenar ve yüzey gravürü.",
    service: "pleksi-lazer-kesim",
  },
  {
    name: "Vakum Pres",
    detail: "100 mm çekme derinliği",
    body: "Kabartmalı pano ve 3D tabela yüzeyleri için termoform üretim.",
    service: "vakum-pleksi",
  },
  {
    name: "Lazer Kaynak",
    detail: "0,5 – 4 mm",
    body: "Paslanmaz ve alüminyumda deformasyonsuz, izi görünmeyen dikiş.",
    service: "lazer-kaynak",
  },
  {
    name: "Boya Hattı",
    detail: "Tüm RAL renkleri",
    body: "Elektrostatik toz boya; mat, parlak ve dokulu yüzey seçenekleri.",
    service: "aluminyum-kutu-harf",
  },
] as const;

/** Ana sayfa SSS — hizmete özel sorular services.ts içindeki faq alanında. */
export const generalFaq = [
  {
    question: "Tabela fiyatı neye göre belirleniyor?",
    answer:
      "Fiyatı belirleyen dört ana kalem var: malzeme (pleksi, alüminyum, paslanmaz), harf yüksekliği ve toplam metraj, aydınlatma kurgusu (ışıksız, önden, halo) ve montaj koşulları. Cephe fotoğrafınızı ve yaklaşık ölçünüzü gönderdiğinizde aynı gün içinde fiyat aralığı, ölçü sonrası ise kesin teklif veriyoruz.",
  },
  {
    question: "Teslim süresi ne kadar?",
    answer:
      "Onaylı görselden sonra pleksi kutu harf 5–8, alüminyum ve paslanmaz harf 6–10 iş günü sürüyor. Vakum pleksi işlerinde kalıp üretimi nedeniyle süre 7–12 iş gününe çıkıyor. Acil işlerde öncelikli üretim seçeneğimiz var.",
  },
  {
    question: "Tabela için belediye izni gerekiyor mu?",
    answer:
      "Evet, cepheye monte edilen tabelalar için ilgili belediyeden izin alınması gerekir. Başvuru için gereken ölçekli görsel ve teknik çizimleri hazırlayıp size veriyoruz; talep ederseniz başvuru sürecinde de yönlendirme yapıyoruz.",
  },
  {
    question: "Sadece üretim yaptırıp montajı kendim yapabilir miyim?",
    answer:
      "Yapabilirsiniz. Bu durumda tabelayı montaj şablonu, bağlantı elemanları ve elektrik bağlantı şemasıyla birlikte, taşımaya uygun şekilde paketleyip gönderiyoruz.",
  },
  {
    question: "Reklam ajansları ve imalatçılarla fason çalışıyor musunuz?",
    answer:
      "Düzenli olarak çalışıyoruz. CNC kesim, fiber lazer kesim, pleksi lazer kesim, vakum pleksi ve lazer kaynak hizmetlerimizi fason olarak veriyor, tekrar eden işler için dosya arşivi tutuyoruz. Süreklilik arz eden çalışmalarda toptan fiyat uyguluyoruz.",
  },
  {
    question: "Mevcut tabelamın bakımını veya onarımını yapıyor musunuz?",
    answer:
      "Yapıyoruz. Yanmayan LED modüllerin değişimi, güç kaynağı yenileme, kablolama onarımı ve yüzey temizliği yaygın taleplerimiz arasında. Çoğu durumda gövdeyi değiştirmeden yalnızca aydınlatma sistemini yenilemek yeterli oluyor.",
  },
  {
    question: "Ödeme nasıl yapılıyor?",
    answer:
      "Standart uygulamamız sipariş onayında peşinat, teslimde bakiye şeklinde. Kurumsal müşterilerimizle vadeli çalışıyor, kredi kartına taksit seçeneği sunuyoruz.",
  },
  {
    question: "Türkiye'nin her yerine hizmet veriyor musunuz?",
    answer:
      "Üretimi İstanbul'daki atölyemizde yapıyoruz. İstanbul, Kocaeli, Tekirdağ ve Bursa'da montajı kendi ekibimiz gerçekleştiriyor; diğer illerde ya anlaşmalı montaj ekipleriyle çalışıyor ya da ürünü montaj şablonuyla birlikte gönderiyoruz.",
  },
] as const;

/** Hakkımızda sayfası — kilometre taşları. Gerçek tarihlerle güncellenecek. */
export const milestones = [
  {
    year: "2010",
    title: "Küçük bir atölyede başlangıç",
    body: "Pleksi kesim ve tabela montajıyla İstanbul'da faaliyete başladık.",
  },
  {
    year: "2014",
    title: "CNC ve CO₂ lazer yatırımı",
    body: "Kesim işlerini dışarıdan almayı bırakıp üretimi tamamen içeri aldık.",
  },
  {
    year: "2018",
    title: "Metal üretim hattı",
    body: "Fiber lazer ve büküm hattıyla paslanmaz ve alüminyum harf üretimine geçtik.",
  },
  {
    year: "2021",
    title: "Lazer kaynak ve vakum pres",
    body: "Görünen yüzeyde iz bırakmayan kaynak ve kabartmalı pano üretimi eklendi.",
  },
  {
    year: "Bugün",
    title: "Tek çatı altında tam üretim",
    body: "Tasarımdan montaja kadar tüm süreci kendi ekibimizle yürütüyoruz.",
  },
] as const;
