/**
 * Hizmetlerin tek kaynağı.
 *
 * Ana sayfa kartları, mega menü, hizmet listesi, /hizmetler/[slug] sayfaları,
 * sitemap, JSON-LD ve teklif formundaki hizmet seçimi hep buradan beslenir.
 * Yeni hizmet eklemek için tek yapılması gereken bu diziye kayıt eklemek.
 */

import type { MockupStyle } from "./accent";

/** Ürün = müşteriye teslim edilen tabela; üretim = fason imalat/işleme hizmeti. */
export type ServiceCategory = "urun" | "uretim";

/** Logodaki LED ışınlarından gelen aksan renkleri. */
export type Accent = "red" | "orange" | "yellow" | "lime" | "green" | "teal" | "blue";

/** components/ui/Icon.tsx içindeki eşleme ile aynı olmalı. */
export type IconName =
  | "shapes"
  | "type"
  | "gem"
  | "box"
  | "lightbulb"
  | "cpu"
  | "zap"
  | "scissors"
  | "layers"
  | "flame";

export interface Service {
  slug: string;
  title: string;
  /** Menüde ve kartlarda kullanılan kısa ad. */
  navTitle: string;
  category: ServiceCategory;
  accent: Accent;
  icon: IconName;
  /** Hizmeti en iyi anlatan temsili tabela görseli (bkz. SignMockup). */
  mockupStyle: MockupStyle;
  /** Kartlarda görünen tek cümlelik özet. */
  summary: string;
  /** Sayfa hero'sunda görünen giriş paragrafı. */
  intro: string;
  /** Sayfa gövdesindeki açıklama paragrafları. */
  body: string[];
  /** Teknik özellik tablosu. */
  specs: { label: string; value: string }[];
  /** Öne çıkan avantajlar. */
  highlights: { title: string; body: string }[];
  /** Üretim akışı adımları. */
  process: { title: string; body: string }[];
  /** Tipik kullanım alanları. */
  applications: string[];
  faq: { question: string; answer: string }[];
  /** İlgili hizmet slug'ları. */
  related: string[];
  seo: { title: string; description: string };
}

export const services: Service[] = [
  {
    slug: "pleksi-logo",
    title: "Pleksi Logo",
    navTitle: "Pleksi Logo",
    category: "urun",
    accent: "red",
    icon: "shapes",
    mockupStyle: "flat",
    summary:
      "Kurumsal logonuzu dökme pleksiden hassas kesimle üretiyor, distanslı montajla derinlik kazandırıyoruz.",
    intro:
      "Pleksi logo; markanızın vektörel çizimini akrilik levhadan birebir çıkararak resepsiyon duvarından mağaza vitrinine kadar her yüzeyde kurumsal bir imza bırakır. Distanslı montaj sayesinde logo duvardan ayrılır, arkasında oluşan gölge ile hacim kazanır.",
    body: [
      "Üretime her zaman logonuzun vektörel dosyasıyla başlarız. Elinizde yalnızca baskı görseli varsa çizimi biz yeniden vektörleştirir, kesim öncesi ölçekli baskı provası ile yerinde kontrol ederiz. Bu adım, ince detayların ve küçük puntolu sloganların kesimde kaybolmasını önler.",
      "Malzeme olarak dökme (cast) pleksi tercih ediyoruz: ekstrüzyon levhaya göre lazerde daha parlak bir kenar verir, zamanla sararmaya ve mikro çatlağa karşı belirgin şekilde dayanıklıdır. Renk seçiminde kurumsal kimliğinizdeki Pantone/RAL karşılığını ya doğrudan renkli levhadan ya da şeffaf pleksi üzerine folyo kaplama ile yakalarız.",
      "Işıklı çözüm istendiğinde logonun arkasına LED modül yerleştirip duvara vuran halo etkisi oluştururuz; ön yüzden aydınlatma gerektiğinde opal pleksi ile ışığı homojen dağıtırız. Işıksız uygulamalarda ise yüzeye gelen ortam ışığı, cilalı kenarlardan geçerek logoyu doğal biçimde belirginleştirir.",
    ],
    specs: [
      { label: "Malzeme", value: "Dökme (cast) pleksi — şeffaf, renkli, opal, ayna" },
      { label: "Kalınlık", value: "3 – 25 mm" },
      { label: "Kesim yöntemi", value: "CO₂ lazer kesim ve CNC frezeleme" },
      { label: "Yüzey", value: "Parlak lazer kenar, mat kumlama, folyo veya boya kaplama" },
      { label: "Aydınlatma", value: "Işıksız · arkadan (halo) · önden (opal difüzör)" },
      { label: "Montaj", value: "Distans dübel, gizli çelik pim veya çift taraflı bant" },
      { label: "Kullanım yeri", value: "İç mekân · korumalı dış mekân" },
      { label: "Üretim süresi", value: "Onaylı çizim sonrası 3 – 5 iş günü" },
    ],
    highlights: [
      {
        title: "Kesim öncesi ölçekli prova",
        body: "Logonun 1:1 baskısını duvara yapıştırarak ölçüyü ve konumu üretimden önce yerinde görürsünüz.",
      },
      {
        title: "Cilalı kenar kalitesi",
        body: "Lazer kesim sonrası kenarlar elde parlatılır; kesim izi ve mat leke bırakmadan cam gibi bir yüzey elde edilir.",
      },
      {
        title: "Kurumsal renk uyumu",
        body: "Pantone/RAL karşılığı levha stoktan seçilir, eşleşme yoksa şeffaf pleksi üzerine kaliteli folyo kaplanır.",
      },
      {
        title: "Görünmeyen montaj",
        body: "Distans pimler arkadan bağlanır; ön yüzde vida başı veya yapıştırıcı izi görünmez.",
      },
    ],
    process: [
      {
        title: "Çizim ve vektörleştirme",
        body: "Logo dosyanız kesime uygun hale getirilir; ince detaylar ve minimum kesim payı kontrol edilir.",
      },
      {
        title: "Malzeme ve renk seçimi",
        body: "Kalınlık, renk ve yüzey (parlak/mat/aynalı) belirlenir, gerekiyorsa numune gönderilir.",
      },
      {
        title: "Lazer kesim ve cila",
        body: "Parçalar tek seferde kesilir, kenarlar parlatılır, çok katmanlı logolarda katmanlar birleştirilir.",
      },
      {
        title: "Montaj",
        body: "Şablon yardımıyla delik yerleri işaretlenir, distanslarla duvara sabitlenir ve terazisi kontrol edilir.",
      },
    ],
    applications: [
      "Resepsiyon ve karşılama duvarı",
      "Ofis ve toplantı odası kimlikleri",
      "Mağaza içi marka duvarı",
      "Fuar standı ve sunum panosu",
      "Klinik, otel ve showroom girişleri",
    ],
    faq: [
      {
        question: "Pleksi logo dış mekânda kullanılabilir mi?",
        answer:
          "Korumalı dış mekânlarda (saçak altı, giriş kanopisi) sorunsuz kullanılır. Doğrudan güneş ve yağmura açık cephelerde paslanmaz krom ya da alüminyum harf daha uzun ömürlüdür; UV dayanımı yüksek dökme pleksi ile birlikte uygun montaj detayı öneririz.",
      },
      {
        question: "Logomun vektörel dosyası yok, yine de üretebilir misiniz?",
        answer:
          "Evet. Elinizdeki en yüksek çözünürlüklü görseli gönderin, tasarım ekibimiz logoyu yeniden çizip onayınıza sunar. Bu çizim ayrıca sonraki tüm tabela işlerinizde kullanılabilir.",
      },
      {
        question: "Kaç mm kalınlık seçmeliyim?",
        answer:
          "İç mekân duvar logolarında 8–10 mm belirgin bir derinlik verir. 3–5 mm kapı ve yönlendirme uygulamaları için, 15–25 mm ise büyük ölçekli resepsiyon logoları için tercih edilir.",
      },
    ],
    related: ["pleksi-kutu-harf", "pleksi-lazer-kesim", "vakum-pleksi"],
    seo: {
      title: "Pleksi Logo İmalatı | Resepsiyon ve Duvar Logosu",
      description:
        "Dökme pleksiden hassas lazer kesim ile kurumsal logo üretimi. Distanslı montaj, cilalı kenar, ışıklı ve ışıksız seçenekler. Ölçüden montaja LedLamp.",
    },
  },

  {
    slug: "pleksi-kutu-harf",
    title: "Pleksi Kutu Harf",
    navTitle: "Pleksi Kutu Harf",
    category: "urun",
    accent: "orange",
    icon: "type",
    mockupStyle: "glow",
    summary:
      "Opal pleksi ön yüz ve LED aydınlatma ile gece gündüz aynı netlikte okunan klasik ışıklı kutu harf.",
    intro:
      "Pleksi kutu harf, ön yüzü ışık geçiren opal akrilikten üretilen ve içine yerleştirilen LED modüllerle harfin tamamını eşit parlaklıkta aydınlatan en yaygın ışıklı tabela türüdür. Cephede maksimum okunurluk isteyen mağaza ve şubeler için ilk tercih olmasının nedeni budur.",
    body: [
      "Harfin ön yüzü 3–5 mm opal pleksiden, yan yüzeyleri (yanak) ise renkli pleksi ya da elektrostatik boyalı alüminyum banttan oluşur. Yanak rengi kurumsal renginizle eşleştirilir, böylece gündüz ışık kapalıyken de harf kimliğinizi taşır. Arka kapak, montaj yüzeyine göre alüminyum veya kompozit levhadan hazırlanır.",
      "Işık homojenliği bu üründe kaliteyi belirleyen esas ölçüttür. LED modülleri harf genişliğine ve derinliğine göre yerleştirir, dar bölgelerde daha sık aralık kullanırız; gerektiğinde iç yüzeye beyaz difüzör uygularız. Doğru kurgulanmayan bir harfte modüllerin tek tek nokta olarak göründüğü 'benekli' görüntü oluşur, biz bunu tasarım aşamasında hesaplarız.",
      "Standart derinlik 8–12 cm arasındadır; daha sığ gövdelerde ışığın yayılabilmesi için modül seçimi ve lens açısı değişir. Tüm harflerde IP65 sınıfı modüller ve markalı güç kaynağı kullanır, kabloları harf içinde gizleyerek tek noktadan cepheye çıkarırız.",
    ],
    specs: [
      { label: "Ön yüz", value: "3 – 5 mm opal veya renkli pleksi" },
      { label: "Yanak", value: "Renkli pleksi ya da boyalı alüminyum bant" },
      { label: "Harf yüksekliği", value: "15 – 150 cm (talebe göre daha büyük)" },
      { label: "Derinlik", value: "6 – 15 cm (standart 10 cm)" },
      { label: "Aydınlatma", value: "12/24 V SMD LED modül, IP65" },
      { label: "Işık rengi", value: "Beyaz (3000K – 6500K), RGB veya kurumsal renk" },
      { label: "Montaj", value: "Cepheye doğrudan, distanslı veya taşıyıcı profil üzerine" },
      { label: "Üretim süresi", value: "Onaylı görsel sonrası 5 – 8 iş günü" },
    ],
    highlights: [
      {
        title: "Benek yapmayan homojen ışık",
        body: "Modül aralığı harfin genişliğine göre hesaplanır; ön yüzde tek tek LED noktaları görünmez.",
      },
      {
        title: "Gündüz de okunur kimlik",
        body: "Yanak ve ön yüz renkleri kurumsal paletinize göre seçildiği için ışık kapalıyken de marka algısı korunur.",
      },
      {
        title: "Markalı elektrik ekipmanı",
        body: "Güç kaynağı ve LED modüllerde bilinen markalar kullanılır; yedek parça yıllar sonra da temin edilebilir.",
      },
      {
        title: "Servis kolaylığı",
        body: "Arka kapak sökülebilir tasarlanır, olası bir modül değişimi harfi cepheden indirmeden yapılabilir.",
      },
    ],
    process: [
      {
        title: "Cephe ölçüsü ve görsel çalışma",
        body: "Cephe fotoğrafı üzerine ölçekli montaj görseli hazırlanır; harf yüksekliği okunma mesafesine göre belirlenir.",
      },
      {
        title: "Gövde imalatı",
        body: "Ön yüz ve yanaklar kesilir, gövde birleştirilir, montaj ve kablo çıkış noktaları açılır.",
      },
      {
        title: "Elektrik montajı",
        body: "LED modüller yerleştirilir, güç kaynağına bağlanır ve atölyede en az 24 saat yakma testi yapılır.",
      },
      {
        title: "Cephe montajı",
        body: "Şablonla hizalama yapılır, harfler sabitlenir, besleme hattı çekilir ve teslimde birlikte kontrol edilir.",
      },
    ],
    applications: [
      "Mağaza ve zincir şube cepheleri",
      "AVM içi dükkân alınlıkları",
      "Restoran, kafe ve otel girişleri",
      "Ofis binası ve plaza tabelaları",
      "Market ve eczane cepheleri",
    ],
    faq: [
      {
        question: "Pleksi kutu harf ile LED kutu harf arasındaki fark nedir?",
        answer:
          "İkisi de LED ile aydınlatılır; fark ön yüz malzemesindedir. Pleksi kutu harfte ışık opal pleksi ön yüzden geçerek harfin tamamını aydınlatır. LED kutu harf başlığı altında ise aydınlatma kurgusunu (ön, arka, çift yönlü) ve elektrik seçimlerini ayrıntılı anlatıyoruz.",
      },
      {
        question: "Harf yüksekliğini nasıl seçmeliyim?",
        answer:
          "Pratik kural: her 1 cm harf yüksekliği yaklaşık 3 m okuma mesafesi verir. 30 m öteden okunması gereken bir cephede 10 cm'lik harf yetersiz kalır, en az 25–30 cm önerilir. Cephe ölçünüzü paylaşın, birlikte hesaplayalım.",
      },
      {
        question: "Elektrik tüketimi ne kadar olur?",
        answer:
          "Ortalama bir mağaza tabelasında (yaklaşık 5 m genişlik, 40 cm harf) toplam tüketim 100–200 W bandındadır; günde 10 saat çalışan bir tabela için bu, klasik floresan aydınlatmalı tabelanın yaklaşık üçte biridir.",
      },
      {
        question: "Tabelanın garantisi var mı?",
        answer:
          "LED modül, güç kaynağı ve montaj işçiliği 2 yıl garanti kapsamındadır. Garanti dışı arızalarda da yedek parça ve servis desteği veriyoruz.",
      },
    ],
    related: ["led-kutu-harf", "pleksi-logo", "aluminyum-kutu-harf"],
    seo: {
      title: "Pleksi Kutu Harf İmalatı | Işıklı Tabela",
      description:
        "Opal pleksi ön yüz, IP65 LED modül ve markalı güç kaynağıyla ışıklı pleksi kutu harf üretimi. 15–150 cm harf yüksekliği, kendi atölyemizde imalat ve montaj.",
    },
  },

  {
    slug: "paslanmaz-krom-harf",
    title: "Paslanmaz Krom Harf",
    navTitle: "Paslanmaz Krom Harf",
    category: "urun",
    accent: "yellow",
    icon: "gem",
    mockupStyle: "metal",
    summary:
      "304 kalite paslanmaz sactan fiber lazer kesim ve lazer kaynakla üretilen, dış mekâna dayanıklı prestij harfleri.",
    intro:
      "Paslanmaz krom harf, kurumsal bir cephede en üst segment algıyı veren üründür. Fiber lazerle kesilen sac gövde, lazer kaynakla birleştirilir; ayna, satine ya da altın yüzey seçenekleriyle yıllarca bozulmadan kalan bir cephe kimliği oluşturur.",
    body: [
      "Malzeme seçimi ürünün ömrünü doğrudan belirler. İç mekân ve normal dış koşullar için 304 kalite paslanmaz yeterlidir; deniz kenarı, kimyasal tesis çevresi ve yoğun tuz temasının olduğu konumlarda ise korozyona daha dirençli 316 kalite öneriyoruz. Sac kalınlığı harf ölçüsüne göre 0,8–2 mm arasında seçilir.",
      "Yüzey seçenekleri arasında ayna (mirror) parlaklık, satine/mat fırçalanmış doku ve titanyum kaplama ile elde edilen altın, rose, siyah renkler bulunur. Titanyum kaplama boya değildir; vakum ortamında yüzeye işlenen bir kaplama olduğu için solmaz ve çizilmeye karşı boyalı yüzeylerden belirgin şekilde dayanıklıdır.",
      "Aydınlatma tarafında en çok tercih edilen kurgu, harfin arkasına yerleştirilen LED ile duvara vuran ters ışık (halo) etkisidir; gövde gündüz metalik dururken gece cepheden ayrılıp havada duruyormuş izlenimi verir. Ön yüzden ışık istendiğinde harfin yüzeyi pleksi ile kombinlenir, ışıksız uygulamalarda ise yalnızca metal gövde monte edilir.",
    ],
    specs: [
      { label: "Malzeme", value: "304 paslanmaz (standart) · 316 paslanmaz (deniz/kimyasal ortam)" },
      { label: "Sac kalınlığı", value: "0,8 – 2 mm" },
      { label: "Yüzey", value: "Ayna, satine (fırçalanmış), kumlama, titanyum altın/rose/siyah" },
      { label: "Kesim", value: "Fiber lazer — çapaksız, dar kesim aralığı" },
      { label: "Birleştirme", value: "Lazer kaynak — deformasyonsuz, iz bırakmayan dikiş" },
      { label: "Aydınlatma", value: "Ters ışık (halo) · önden ışık · ışıksız" },
      { label: "Harf yüksekliği", value: "10 – 200 cm" },
      { label: "Üretim süresi", value: "Onaylı görsel sonrası 6 – 10 iş günü" },
    ],
    highlights: [
      {
        title: "Kaynak izi görünmeyen gövde",
        body: "Lazer kaynak ısıyı çok dar bir bölgeye verdiği için sacda renk atması ve çukurlaşma oluşmaz; dikiş taşlandığında iz kalmaz.",
      },
      {
        title: "Dış mekânda uzun ömür",
        body: "Paslanmaz gövde boyalı sacın aksine kabarma ve pas akıntısı yapmaz; yağmur ve güneşe açık cephelerde yıllarca ilk günkü görünümünü korur.",
      },
      {
        title: "Halo etkisiyle prestijli görünüm",
        body: "Arka aydınlatmada duvar yüzeyine göre ışık şiddeti ayarlanır; koyu cephelerde daha yüksek, açık cephelerde daha yumuşak ayar yapılır.",
      },
      {
        title: "Solmayan titanyum renkler",
        body: "Altın ve rose tonlar boyayla değil vakum kaplamayla elde edilir; güneşte sararma ve renk kaybı yaşanmaz.",
      },
    ],
    process: [
      {
        title: "Malzeme ve yüzey kararı",
        body: "Konumun iklim koşulu ve cephe rengi değerlendirilerek kalite, kalınlık ve yüzey dokusu belirlenir.",
      },
      {
        title: "Fiber lazer kesim",
        body: "Harf ön yüzü ve yan bantları koruyucu film üzerinden kesilir, böylece işlem boyunca yüzey çizilmez.",
      },
      {
        title: "Bükme ve lazer kaynak",
        body: "Yan bantlar harf konturuna göre bükülür, ön yüze lazerle kaynatılır ve dikişler zımparalanıp cilalanır.",
      },
      {
        title: "Aydınlatma ve montaj",
        body: "Gerekiyorsa LED yerleştirilir, yakma testi yapılır; cephede distans pimlerle terazisinde sabitlenir.",
      },
    ],
    applications: [
      "Plaza, banka ve kurumsal bina cepheleri",
      "Otel ve rezidans girişleri",
      "Kuyumcu, mücevher ve butik mağazalar",
      "Showroom ve galeri cepheleri",
      "Resepsiyon ve lobi duvarları",
    ],
    faq: [
      {
        question: "Paslanmaz harf zamanla paslanır mı?",
        answer:
          "Doğru kalite seçildiğinde hayır. Yaygın sorun, kesim veya montaj sırasında yüzeye bulaşan karbon çeliği partikülleridir; bunlar ilerleyen aylarda nokta pas gibi görünür. Biz paslanmazı ayrı tezgâhta işler ve montajda paslanmaz bağlantı elemanı kullanırız.",
      },
      {
        question: "Ayna mı satine mi seçmeliyim?",
        answer:
          "Ayna yüzey daha gösterişlidir ancak parmak izi ve çevre yansımalarını belli eder; göz hizasındaki uygulamalarda satine daha temiz durur. Yüksekteki cephe tabelalarında ayna yüzey ışıkla birlikte çok etkilidir.",
      },
      {
        question: "Halo (ters ışık) etkisi için duvarın rengi önemli mi?",
        answer:
          "Evet. Işık duvardan yansıyarak görünür olduğu için açık renkli ve mat yüzeyler en iyi sonucu verir. Koyu veya çok pürüzlü cephelerde harfin duvardan uzaklığını artırır, gerekirse daha yüksek ışık gücü seçeriz.",
      },
    ],
    related: ["fiber-lazer-kesim", "lazer-kaynak", "aluminyum-kutu-harf"],
    seo: {
      title: "Paslanmaz Krom Harf | 304 Kalite Işıklı Tabela",
      description:
        "Fiber lazer kesim ve lazer kaynakla 304/316 paslanmaz krom harf imalatı. Ayna, satine ve titanyum altın yüzey; halo ters ışık seçeneği ile dış mekâna dayanıklı tabela.",
    },
  },

  {
    slug: "aluminyum-kutu-harf",
    title: "Alüminyum Kutu Harf",
    navTitle: "Alüminyum Kutu Harf",
    category: "urun",
    accent: "lime",
    icon: "box",
    mockupStyle: "glow",
    summary:
      "Elektrostatik toz boyalı alüminyum gövde: hafif, paslanmaz ve istediğiniz RAL renginde dış mekân tabelası.",
    intro:
      "Alüminyum kutu harf, hafifliği ve korozyona dayanımıyla yüksek cephelerde ve geniş metrajlı tabelalarda en dengeli çözümdür. Elektrostatik toz boya sayesinde herhangi bir RAL renginde, mat veya parlak yüzeyle üretilebilir.",
    body: [
      "Gövde 1–2 mm alüminyum sacdan üretilir. Alüminyumun paslanmaza göre en büyük avantajı ağırlıktır: aynı ölçüdeki bir harf yaklaşık üçte bir ağırlığındadır, bu da yüksek katlardaki montajı ve taşıyıcı sistemi belirgin şekilde kolaylaştırır. Giydirme cephe ve kompozit kaplı yüzeylerde bu fark doğrudan montaj maliyetine yansır.",
      "Renk elektrostatik toz boya ile verilir. Boya fırında kürlenerek yüzeye kimyasal olarak bağlandığı için klasik sprey boyaya kıyasla çok daha yüksek darbe ve UV dayanımı sağlar. RAL kartelasındaki tüm renkler, ayrıca mat, yarı mat, parlak ve dokulu yüzey seçenekleri uygulanabilir.",
      "Aydınlatma kurgusu ihtiyaca göre değişir: ön yüzü opal pleksi ile kapatıp önden ışık verebilir, gövdeyi kapalı bırakıp arkadan halo etkisi oluşturabilir ya da her ikisini birden kullanan çift yönlü bir çözüm üretebiliriz. Işıksız uygulamalarda gövde tamamen kapalı imal edilir ve içine su almayacak şekilde tahliye detayı bırakılır.",
    ],
    specs: [
      { label: "Malzeme", value: "1 – 2 mm alüminyum sac" },
      { label: "Yüzey", value: "Elektrostatik toz boya — tüm RAL renkleri, mat/parlak/dokulu" },
      { label: "Harf yüksekliği", value: "15 – 250 cm" },
      { label: "Derinlik", value: "6 – 20 cm" },
      { label: "Aydınlatma", value: "Önden · arkadan (halo) · çift yönlü · ışıksız" },
      { label: "Ağırlık", value: "Eşdeğer paslanmaz harfin yaklaşık ⅓'ü" },
      { label: "Montaj", value: "Taşıyıcı profil, distans pim veya doğrudan cephe bağlantısı" },
      { label: "Üretim süresi", value: "Onaylı görsel sonrası 6 – 10 iş günü" },
    ],
    highlights: [
      {
        title: "Yüksek cephelerde avantaj",
        body: "Düşük ağırlık, taşıyıcı konstrüksiyonu hafifletir ve vinç/platform ihtiyacını azaltarak montaj maliyetini düşürür.",
      },
      {
        title: "Sınırsız renk",
        body: "Kurumsal renginizin RAL karşılığı doğrudan boyanır; farklı partilerde bile renk tutarlılığı korunur.",
      },
      {
        title: "Korozyona dayanım",
        body: "Alüminyum pas yapmaz; boya katmanı çizilse dahi yüzeyde pas akıntısı oluşmaz.",
      },
      {
        title: "Su tahliyeli gövde",
        body: "Dış mekân harflerinde alt bölgeye tahliye delikleri açılır, yoğuşma suyu içeride birikmez.",
      },
    ],
    process: [
      {
        title: "Konstrüksiyon planı",
        body: "Cephe tipi ve harf ölçüsüne göre taşıyıcı sistem ve bağlantı noktaları belirlenir.",
      },
      {
        title: "Kesim ve bükme",
        body: "Gövde parçaları CNC/lazer ile kesilir, yanaklar harf konturuna göre bükülür ve birleştirilir.",
      },
      {
        title: "Toz boya",
        body: "Gövde yıkanıp astarlanır, seçilen RAL renkte boyanır ve fırında kürlenir.",
      },
      {
        title: "Aydınlatma ve montaj",
        body: "LED ve güç kaynağı monte edilir, yakma testinin ardından cephede hizalanarak sabitlenir.",
      },
    ],
    applications: [
      "Yüksek bina ve plaza cepheleri",
      "Fabrika, depo ve lojistik tesisleri",
      "Zincir mağaza cephe standardizasyonu",
      "Akaryakıt istasyonları",
      "Site ve rezidans giriş tabelaları",
    ],
    faq: [
      {
        question: "Alüminyum mu paslanmaz mı seçmeliyim?",
        answer:
          "Renkli bir kurumsal kimliğiniz varsa ve harfler büyük/yüksekteyse alüminyum daha doğru: hem istediğiniz RAL renge boyanır hem hafiftir. Metalik parlak bir görünüm ve üst segment algı istiyorsanız paslanmaz krom harf öne çıkar.",
      },
      {
        question: "Toz boya güneşte solar mı?",
        answer:
          "Dış mekân için üretilen poliester bazlı toz boyalar UV dayanımlıdır; yıllar içinde çok sınırlı bir mat'laşma olabilir, klasik boyalardaki gibi belirgin renk kaybı yaşanmaz. Yoğun güneş alan cephelerde dış mekân sınıfı boya kullanırız.",
      },
      {
        question: "Mevcut tabelamın yerine üretim yapabilir misiniz?",
        answer:
          "Evet. Mevcut tabelanın sökümü, cephe onarımı ve yeni harflerin montajı tek ekiple yapılır; eski bağlantı noktaları mümkün olduğunca değerlendirilerek cephede ek delik açılmaz.",
      },
    ],
    related: ["led-kutu-harf", "paslanmaz-krom-harf", "cnc-kesim"],
    seo: {
      title: "Alüminyum Kutu Harf | RAL Renkli Dış Mekân Tabela",
      description:
        "Elektrostatik toz boyalı alüminyum kutu harf imalatı. Hafif gövde, tüm RAL renkleri, önden ve halo aydınlatma seçenekleri ile yüksek cepheler için ideal tabela.",
    },
  },

  {
    slug: "led-kutu-harf",
    title: "LED Kutu Harf",
    navTitle: "LED Kutu Harf",
    category: "urun",
    accent: "green",
    icon: "lightbulb",
    mockupStyle: "glow",
    summary:
      "Aydınlatma kurgusu projeye göre hesaplanan, IP65 modül ve markalı güç kaynağıyla kurulan ışıklı harf sistemleri.",
    intro:
      "LED kutu harf, gövde malzemesinden bağımsız olarak aydınlatmanın kendisini konu alan hizmetimizdir. Modül seçimi, ışık dağılımı, güç hesabı ve sürücü kurgusu doğru yapıldığında tabela hem daha iyi görünür hem çok daha az arıza verir.",
    body: [
      "Işık yönü tasarımın ilk kararıdır. Önden aydınlatma en yüksek okunurluğu verir ve cadde üzerindeki perakende için standarttır. Ters ışık (halo) daha sakin, prestijli bir etki oluşturur. Çift yönlü kurguda hem ön yüz aydınlanır hem duvara halo düşer; bu çözüm özellikle geniş kaldırımlı, yaya trafiği yüksek konumlarda etkilidir.",
      "Modül seçiminde SMD 2835 ve 5050 çipli, 12 V veya 24 V modüller kullanırız. Uzun harf dizilerinde 24 V sistem, hat boyunca oluşan gerilim düşümünü azalttığı için harfler arasında parlaklık farkını önler. Tüm dış mekân modülleri IP65 ve üzeri korumaya sahiptir; lens açısı harfin derinliğine göre seçilir, sığ gövdelerde geniş açılı modüller tercih edilir.",
      "Sistemin ömrünü belirleyen asıl bileşen güç kaynağıdır. Meanwell benzeri markalı sürücüleri, etiket gücünün en fazla %80'ini kullanacak şekilde boyutlandırırız; sürekli tam yükte çalışan bir güç kaynağı ısınarak birkaç yıl içinde arızalanır. Sürücüler cephede servis edilebilir, havalandırılan bir kutuya yerleştirilir ve hat başına sigorta konur.",
    ],
    specs: [
      { label: "Modül", value: "SMD 2835 / 5050, 12 V veya 24 V" },
      { label: "Koruma sınıfı", value: "IP65 – IP67 (dış mekân)" },
      { label: "Işık rengi", value: "3000K – 6500K beyaz, tek renk veya RGB" },
      { label: "Güç kaynağı", value: "Markalı sürücü, %80 yük payı ile boyutlandırılır" },
      { label: "Aydınlatma yönü", value: "Önden · arkadan (halo) · çift yönlü" },
      { label: "Kontrol", value: "Fotosel, zaman saati veya RGB kontrol ünitesi (opsiyonel)" },
      { label: "Test", value: "Sevkiyat öncesi en az 24 saat kesintisiz yakma testi" },
      { label: "Garanti", value: "LED ve güç kaynağı 2 yıl" },
    ],
    highlights: [
      {
        title: "Projeye özel ışık hesabı",
        body: "Harf derinliği, genişliği ve ön yüz malzemesine göre modül aralığı hesaplanır; standart bir şablon uygulanmaz.",
      },
      {
        title: "Uzun dizilerde eşit parlaklık",
        body: "24 V sistem ve doğru besleme noktalarıyla, hattın sonundaki harf ilk harfle aynı parlaklıkta kalır.",
      },
      {
        title: "Servis edilebilir elektrik",
        body: "Güç kaynakları erişilebilir kutuda toplanır, her hat ayrı sigortalanır; arıza tüm tabelayı söndürmez.",
      },
      {
        title: "Enerji tasarrufu",
        body: "Floresanlı eski tabelalara göre tüketim yaklaşık üçte birine iner, fotoselle çalışma saatleri de sınırlanabilir.",
      },
    ],
    process: [
      {
        title: "İhtiyaç analizi",
        body: "Konum, izleme mesafesi, cephe rengi ve çalışma saatleri değerlendirilerek ışık yönü ve şiddeti belirlenir.",
      },
      {
        title: "Elektrik projesi",
        body: "Toplam güç, hat sayısı, kablo kesiti ve sürücü konumları planlanır; kablo güzergâhı cepheye göre çıkarılır.",
      },
      {
        title: "Montaj ve yakma testi",
        body: "Modüller yerleştirilir, harfler atölyede 24 saat kesintisiz yakılarak ısınma ve parlaklık kontrolü yapılır.",
      },
      {
        title: "Devreye alma",
        body: "Cephede besleme bağlanır, fotosel/zaman saati ayarlanır ve sistem birlikte teslim edilir.",
      },
    ],
    applications: [
      "Cadde üzeri perakende cepheleri",
      "Zincir marka şube standardı",
      "AVM ve iş merkezi tabelaları",
      "Otel ve restoran cepheleri",
      "Kurumsal bina çatı ve alın tabelaları",
    ],
    faq: [
      {
        question: "LED tabelanın ömrü ne kadar?",
        answer:
          "Kaliteli modüllerde LED'in kendisi 50.000 saat üzeri ömre sahiptir; günde 10 saat çalışan bir tabelada bu 13 yılı aşar. Pratikte ilk arıza genellikle güç kaynağından gelir, bu yüzden sürücü seçimine ve yük payına özellikle dikkat ederiz.",
      },
      {
        question: "Mevcut tabelamın LED'leri yanmıyor, sadece onarım yapıyor musunuz?",
        answer:
          "Evet. Modül, güç kaynağı ve kablolama yenileme işleri yapıyoruz. Çoğu durumda gövdeyi değiştirmeden yalnızca aydınlatma sistemini yenilemek yeterli oluyor ve bu, yeni tabelaya göre belirgin şekilde ekonomik.",
      },
      {
        question: "RGB renk değiştiren tabela yapılabilir mi?",
        answer:
          "Yapılabilir. RGB modül ve kontrol ünitesiyle sabit renk, yumuşak geçiş veya senaryolu çalışma kurgulanır. Marka kimliğinin net okunması gereken cephelerde genellikle sabit beyaz ışığı, RGB'yi ise vurgu bölgelerinde öneriyoruz.",
      },
      {
        question: "Tabela için elektrik altyapısı gerekiyor mu?",
        answer:
          "Cepheye ulaşan sigortalı bir besleme hattı yeterlidir. Hat yoksa çekimini biz yapabiliriz; toplam gücü önceden bildirdiğimiz için sigorta ve kesit seçimi buna göre planlanır.",
      },
    ],
    related: ["pleksi-kutu-harf", "aluminyum-kutu-harf", "paslanmaz-krom-harf"],
    seo: {
      title: "LED Kutu Harf | Işıklı Tabela Aydınlatma Sistemleri",
      description:
        "IP65 LED modül, markalı güç kaynağı ve projeye özel ışık hesabıyla LED kutu harf uygulamaları. Önden, halo ve çift yönlü aydınlatma; 2 yıl garanti.",
    },
  },

  {
    slug: "cnc-kesim",
    title: "CNC Kesim",
    navTitle: "CNC Kesim",
    category: "uretim",
    accent: "teal",
    icon: "cpu",
    mockupStyle: "flat",
    summary:
      "Pleksi, kompozit, MDF, ahşap ve PVC levhalarda ±0,1 mm hassasiyetle kesim, gravür ve kanal açma.",
    intro:
      "CNC router hizmetimiz, levha malzemelerin bilgisayar kontrollü frezeyle işlenmesini kapsar. Tabela üretiminin yanı sıra mimari, mobilya ve dekorasyon işleri için fason kesim de yapıyoruz.",
    body: [
      "CNC freze, lazerin kesemediği veya kestiğinde kenarında yanma izi bıraktığı malzemelerde devreye girer: kompozit panel, MDF, masif ahşap, PVC/forex, alüminyum ve kalın pleksi bunların başında gelir. Kesimin yanı sıra kanal açma (V-cut), cep boşaltma, delik delme ve yüzey gravürü aynı kurulumda yapılabilir.",
      "Doğru sonucu belirleyen şey uç ve devir seçimidir. Her malzeme için farklı uç geometrisi, devir ve ilerleme hızı kullanırız; yanlış kombinasyon pleksi kenarında erime, MDF'te kıymık, kompozitte ise çapak bırakır. Kompozit panelde tabela sektöründe sık kullanılan V kanal açma işlemini, panelin temiz katlanabilmesi için hassas derinlik ayarıyla yaparız.",
      "Fason çalışmalarda dosyanızı DXF, DWG, AI veya PDF olarak gönderebilirsiniz. Dosyayı kesime hazırlar, levha üzerine yerleşim (nesting) planı çıkarır ve fire oranını en aza indiririz. Seri işlerde tek levhadan çıkan adet sayısını önden bildirir, buna göre fiyatlandırma yaparız.",
    ],
    specs: [
      { label: "İşlenen malzemeler", value: "Pleksi, kompozit, MDF, ahşap, PVC/forex, alüminyum" },
      { label: "Tabla ölçüsü", value: "2100 × 3100 mm" },
      { label: "Hassasiyet", value: "± 0,1 mm" },
      { label: "Maksimum kalınlık", value: "Malzemeye göre 30 mm'ye kadar" },
      { label: "İşlemler", value: "Kesim, gravür, V kanal, cep boşaltma, delik delme" },
      { label: "Kabul edilen dosyalar", value: "DXF, DWG, AI, EPS, PDF (vektörel)" },
      { label: "Hizmet tipi", value: "Fason ve toptan kesim" },
      { label: "Teslim", value: "Ölçüye göre 1 – 4 iş günü" },
    ],
    highlights: [
      {
        title: "Fire azaltan yerleşim",
        body: "Parçalar levha üzerine bilgisayarda yerleştirilir; seri işlerde malzeme kullanımı gözle görülür şekilde düşer.",
      },
      {
        title: "Malzemeye özel uç ve devir",
        body: "Her malzeme için ayrı kesim parametresi kullanılır; erime, kıymık ve çapak oluşmaz.",
      },
      {
        title: "Kompozitte hassas V kanal",
        body: "Katlama kanalları doğru derinlikte açılır, panel keskin ve düzgün bir köşeyle katlanır.",
      },
      {
        title: "Fason üretime uygun",
        body: "Reklam ajansları, mimarlar ve mobilyacılar için düzenli fason kesim yapıyor, tekrar eden işlerde dosya arşivi tutuyoruz.",
      },
    ],
    process: [
      {
        title: "Dosya kontrolü",
        body: "Vektörel dosya kesime hazırlanır; açık konturlar, çakışan çizgiler ve çok küçük detaylar temizlenir.",
      },
      {
        title: "Yerleşim planı",
        body: "Parçalar levhaya yerleştirilir, fire ve levha adedi hesaplanarak teklif netleşir.",
      },
      {
        title: "Kesim",
        body: "Malzemeye uygun uç ve devirle işlenir; kalın parçalarda birden fazla paso uygulanır.",
      },
      {
        title: "Temizlik ve teslim",
        body: "Kenar çapakları alınır, parçalar sayılıp paketlenir ve kargoya verilir ya da elden teslim edilir.",
      },
    ],
    applications: [
      "Tabela ve kutu harf gövde parçaları",
      "Kompozit cephe paneli kesimi",
      "Mağaza içi teşhir ve raf elemanları",
      "Mimari maket ve dekoratif panel",
      "Mobilya parçası fason kesimi",
    ],
    faq: [
      {
        question: "Tek parça kesim yaptırabilir miyim?",
        answer:
          "Evet, adet sınırımız yok. Tek parça işlerde kurulum süresi fiyata yansıdığı için birim maliyet daha yüksek olur; benzer işleri biriktirip tek seferde göndermek belirgin avantaj sağlar.",
      },
      {
        question: "Malzemeyi ben getirebilir miyim?",
        answer:
          "Getirebilirsiniz. Bu durumda yalnızca işçilik ücretlendirilir. Levhanın düzgün ve temiz olması gerekir; eğri veya nemli malzemede kesim hassasiyetini garanti edemeyiz.",
      },
      {
        question: "Lazer kesim mi CNC mi daha uygun?",
        answer:
          "Pleksi ve ince akrilikte parlak kenar isteniyorsa lazer, kalın levhalarda ve MDF/kompozit/alüminyum gibi malzemelerde CNC daha doğru sonuç verir. Dosyanızı gönderin, hangisinin uygun olduğunu birlikte belirleyelim.",
      },
    ],
    related: ["pleksi-lazer-kesim", "fiber-lazer-kesim", "vakum-pleksi"],
    seo: {
      title: "CNC Kesim Hizmeti | Pleksi, Kompozit ve Ahşap İşleme",
      description:
        "2100×3100 mm tablada ±0,1 mm hassasiyetle CNC router kesim, gravür ve V kanal açma. Pleksi, kompozit, MDF, ahşap ve alüminyumda fason üretim.",
    },
  },

  {
    slug: "fiber-lazer-kesim",
    title: "Fiber Lazer Kesim",
    navTitle: "Fiber Lazer Kesim",
    category: "uretim",
    accent: "blue",
    icon: "zap",
    mockupStyle: "metal",
    summary:
      "Paslanmaz, alüminyum, DKP ve galvaniz sacda çapaksız, dar kesim aralıklı metal kesim hizmeti.",
    intro:
      "Fiber lazer, metal levhaları temas etmeden ve çok dar bir ısı bölgesiyle kestiği için tabela sektöründe krom harf ve metal panel üretiminin temelini oluşturur. Kesilen kenar çapaksızdır, çoğu işte ek tesviye gerekmez.",
    body: [
      "Paslanmaz, alüminyum, DKP (siyah sac), galvaniz ve pirinç malzemeleri kesiyoruz. Kesim aralığının çok dar olması, iç içe geçen ince detayların ve küçük puntolu yazıların bozulmadan çıkmasını sağlar; bu da özellikle harf üretiminde belirleyicidir. Isı etkisi dar bir bölgeyle sınırlı kaldığı için sacda çarpılma oluşmaz.",
      "Yüzey kalitesi bizim için kesim kadar önemli. Paslanmaz levhaları koruyucu filmi üzerindeyken keser, işlem sonrası filmi çıkarmadan teslim ederiz; böylece kesim, taşıma ve montaj boyunca yüzey çizilmez. Ayna yüzeyli malzemelerde bu detay, sonradan giderilemeyecek çizikleri baştan önler.",
      "Paslanmazı karbon çeliğinden ayrı tezgâh ve ekipmanla işleriz. Aynı yüzeyde işlenen siyah sacdan sıçrayan partiküller paslanmaza yapışır ve aylar sonra nokta pas olarak ortaya çıkar; bu, sektörde sık karşılaşılan ama üretimde alınacak basit bir önlemle tamamen engellenebilen bir sorundur.",
    ],
    specs: [
      { label: "Kesilen metaller", value: "Paslanmaz, alüminyum, DKP siyah sac, galvaniz, pirinç" },
      { label: "Kalınlık", value: "0,5 – 20 mm (malzemeye göre değişir)" },
      { label: "Kenar kalitesi", value: "Çapaksız, dar kesim aralığı, ek tesviye gerektirmez" },
      { label: "Hassasiyet", value: "± 0,1 mm" },
      { label: "Yüzey koruma", value: "Koruyucu film üzerinden kesim" },
      { label: "Kabul edilen dosyalar", value: "DXF, DWG, AI, PDF (vektörel)" },
      { label: "Hizmet tipi", value: "Fason ve toptan kesim" },
      { label: "Teslim", value: "İş yoğunluğuna göre 1 – 4 iş günü" },
    ],
    highlights: [
      {
        title: "İnce detayda kayıp yok",
        body: "Dar kesim aralığı sayesinde küçük puntolu yazılar ve keskin köşeler çizimdeki gibi çıkar.",
      },
      {
        title: "Çarpılmayan sac",
        body: "Isı girdisi düşük olduğu için ince levhalarda bile dalgalanma ve deformasyon oluşmaz.",
      },
      {
        title: "Paslanmaz için ayrı tezgâh",
        body: "Karbon çeliği bulaşması engellenir; ilerleyen aylarda ortaya çıkan nokta pas sorunu yaşanmaz.",
      },
      {
        title: "Kesimden kaynağa tek çatı",
        body: "Kesilen parçalar aynı atölyede büküm ve lazer kaynak süreçlerine girer; parça nakliyesi ve tolerans farkı ortadan kalkar.",
      },
    ],
    process: [
      {
        title: "Dosya hazırlığı",
        body: "Vektörel çizim kesime uygun hale getirilir; malzeme kalınlığına göre minimum detay ölçüsü kontrol edilir.",
      },
      {
        title: "Levha yerleşimi",
        body: "Parçalar sac üzerine yerleştirilir, kullanılacak levha sayısı ve fire hesaplanır.",
      },
      {
        title: "Kesim",
        body: "Malzeme ve kalınlığa uygun güç, hız ve kesim gazı ile işlenir; koruyucu film korunur.",
      },
      {
        title: "Kontrol ve teslim",
        body: "Ölçüler numuneden doğrulanır, parçalar sayılıp paketlenir ve teslim edilir.",
      },
    ],
    applications: [
      "Paslanmaz ve alüminyum harf gövdeleri",
      "Metal cephe ve dekoratif delikli panel",
      "Makine parçası ve sac konstrüksiyon",
      "Yönlendirme ve kapı isimlikleri",
      "Mobilya ayakları ve metal aksesuar",
    ],
    faq: [
      {
        question: "Hangi kalınlığa kadar kesim yapıyorsunuz?",
        answer:
          "Paslanmaz ve siyah sacda 20 mm'ye kadar, alüminyumda yansıtıcı özelliği nedeniyle daha düşük kalınlıklarda çalışıyoruz. Malzeme ve kalınlığı belirtirseniz kesim yapılabilirliğini hemen teyit ederiz.",
      },
      {
        question: "Kesim sonrası büküm ve kaynak da yapıyor musunuz?",
        answer:
          "Evet. Kesim, büküm ve lazer kaynak aynı atölyede yapılıyor. Parçayı farklı yerlere taşıtmadığınız için hem süre kısalıyor hem de montaj toleransları tek elde kalıyor.",
      },
      {
        question: "Numune parça kesilebilir mi?",
        answer:
          "Seri işe geçmeden önce tek parça numune kesip gönderiyoruz. Ölçü ve kenar kalitesini onayladıktan sonra üretime başlıyoruz.",
      },
    ],
    related: ["lazer-kaynak", "paslanmaz-krom-harf", "cnc-kesim"],
    seo: {
      title: "Fiber Lazer Kesim | Paslanmaz ve Alüminyum Sac Kesimi",
      description:
        "Paslanmaz, alüminyum, DKP ve galvaniz sacda çapaksız fiber lazer kesim. 20 mm'ye kadar kalınlık, ±0,1 mm hassasiyet, koruyucu film üzerinden fason kesim.",
    },
  },

  {
    slug: "pleksi-lazer-kesim",
    title: "Pleksi Lazer Kesim",
    navTitle: "Pleksi Lazer Kesim",
    category: "uretim",
    accent: "red",
    icon: "scissors",
    mockupStyle: "flat",
    summary:
      "CO₂ lazerle akrilikte cam gibi parlak kenar, hassas gravür ve karmaşık detayların temiz kesimi.",
    intro:
      "CO₂ lazer, pleksinin kesim kenarını eriterek kapattığı için ayrı bir cila işlemine gerek kalmadan cam berraklığında bir yüzey bırakır. Bu, akrilik işlerinde lazeri frezeye göre öne çıkaran en belirgin özelliktir.",
    body: [
      "Kesim sırasında oluşan parlak kenar (alev kenarı), şeffaf pleksi uygulamalarında ürünün algılanan kalitesini doğrudan belirler. Frezeyle kesilen kenar mattır ve elle parlatma gerektirir; lazerde bu adım ortadan kalkar. Karmaşık iç detaylar, ince yazılar ve dar boşluklar da lazerle sorunsuz çıkar.",
      "Kesimin yanı sıra gravür yapıyoruz: lazer gücü düşürülerek yüzeyde kontrollü derinlikte mat bir iz bırakılır. Bu yöntemle şeffaf pleksi üzerine yazı, logo, ölçek çizgisi veya desen işlenebilir; arkadan aydınlatıldığında gravürlü bölgeler ışığı yakalayarak belirginleşir.",
      "Pleksi dışında ahşap, MDF, deri, keçe, kauçuk ve kâğıt gibi malzemeleri de kesiyoruz. Kesim öncesi malzemeye göre güç ve hız denemesi yapar, gerektiğinde numune parça üzerinde ayarı doğrularız; bu, özellikle renkli ve dokulu malzemelerde beklenmedik yanma izlerini önler.",
    ],
    specs: [
      { label: "Ana malzeme", value: "Pleksi/akrilik — şeffaf, renkli, opal, aynalı" },
      { label: "Diğer malzemeler", value: "Ahşap, MDF, deri, keçe, kauçuk, kâğıt, karton" },
      { label: "Kalınlık", value: "1 – 25 mm (pleksi)" },
      { label: "Kenar", value: "Parlak alev kenarı — ek cila gerektirmez" },
      { label: "İşlemler", value: "Kesim ve yüzey gravürü" },
      { label: "Hassasiyet", value: "± 0,1 mm" },
      { label: "Kabul edilen dosyalar", value: "AI, EPS, PDF, DXF, SVG (vektörel)" },
      { label: "Teslim", value: "1 – 3 iş günü" },
    ],
    highlights: [
      {
        title: "Cila gerektirmeyen kenar",
        body: "Kesim kenarı parlak çıkar; ek işçilik olmadığı için hem maliyet hem teslim süresi düşer.",
      },
      {
        title: "Karmaşık detayda başarı",
        body: "İnce yazılar, iç içe konturlar ve dar boşluklar bozulmadan kesilir.",
      },
      {
        title: "Gravürle ışık oyunu",
        body: "Şeffaf levhaya işlenen gravür, kenardan aydınlatıldığında parlayarak öne çıkar.",
      },
      {
        title: "Numuneyle doğrulanan ayar",
        body: "Yeni bir malzeme veya renkte önce deneme yapılır; yanma izi ve renk değişimi riski ortadan kalkar.",
      },
    ],
    process: [
      {
        title: "Dosya hazırlığı",
        body: "Çizim vektöre çevrilir, kesim ve gravür katmanları ayrılır, çakışan çizgiler temizlenir.",
      },
      {
        title: "Malzeme ve ayar",
        body: "Levha tipi ve kalınlığına göre güç/hız belirlenir, gerekiyorsa deneme kesimi yapılır.",
      },
      {
        title: "Kesim ve gravür",
        body: "Önce gravür, ardından kesim uygulanır; koruyucu film kenar temizliğine göre seçilerek korunur.",
      },
      {
        title: "Kontrol ve paketleme",
        body: "Kenarlar ve ölçüler kontrol edilir, parçalar çizilmeye karşı ayrılarak paketlenir.",
      },
    ],
    applications: [
      "Pleksi logo ve yönlendirme levhaları",
      "Teşhir standı, kutu ve organizer",
      "Davetiye, hediyelik ve promosyon ürünleri",
      "Menü, fiyat ve masa numarası panoları",
      "Maket ve prototip parçaları",
    ],
    faq: [
      {
        question: "Renkli pleksi kesiminde renk değişimi olur mu?",
        answer:
          "Doğru ayarla olmaz. Fazla güç veya yavaş ilerleme kenarda hafif bir tonlanma yaratabildiği için yeni bir renkte çalışırken önce deneme kesimi yapıyoruz.",
      },
      {
        question: "Gravür ne kadar derin olabilir?",
        answer:
          "Yüzey gravüründe tipik derinlik 0,2–1 mm arasındadır. Daha derin oyma gerektiğinde işi CNC frezeye alırız; lazerde derinlik artırıldığında kenar keskinliği azalır.",
      },
      {
        question: "Kendi malzememi getirsem kesim yapar mısınız?",
        answer:
          "Evet, yalnızca işçilik ücretlendirilir. Levhanın cinsini önceden bildirmeniz önemli: PVC gibi bazı plastikler CO₂ lazerde kesilmez, makineye ve sağlığa zararlı gaz açığa çıkarır.",
      },
    ],
    related: ["pleksi-logo", "cnc-kesim", "vakum-pleksi"],
    seo: {
      title: "Pleksi Lazer Kesim | Akrilik Kesim ve Gravür",
      description:
        "CO₂ lazerle 1–25 mm pleksi kesimi ve gravür. Cila gerektirmeyen parlak kenar, ±0,1 mm hassasiyet, ahşap ve deri dahil fason kesim hizmeti.",
    },
  },

  {
    slug: "vakum-pleksi",
    title: "Vakum Pleksi",
    navTitle: "Vakum Pleksi",
    category: "uretim",
    accent: "orange",
    icon: "layers",
    mockupStyle: "glow",
    summary:
      "Isıtılan pleksinin kalıba vakumla çekilmesiyle üretilen kabartmalı, üç boyutlu tabela ve pano yüzeyleri.",
    intro:
      "Vakum pleksi (termoform), pleksi levhanın yumuşayana kadar ısıtılıp kalıp üzerine vakumla çekilmesiyle üç boyutlu bir yüzey elde etme yöntemidir. Eczane, market ve akaryakıt istasyonu panolarındaki kabartmalı görünüm bu yöntemle üretilir.",
    body: [
      "Kabartma yüzeyin en büyük avantajı görünürlüktür. Düz bir pano yüzeyi ışığı tek düzlemde yansıtırken, vakumla şekillendirilmiş yüzey ışığı farklı açılardan kırar ve tabela caddeden bakıldığında belirgin biçimde öne çıkar. Ayrıca yüzeyin kendisi taşıyıcı görevi gördüğü için geniş panolarda ek konstrüksiyon ihtiyacı azalır.",
      "Süreç kalıpla başlar. Kalıbı CNC frezede MDF veya reçineden çıkarır, yüzeyini pürüzsüz hale getiririz; kalıptaki en küçük bir iz, şekillenen pleksinin üzerinde görünür kalır. Levha ısıtma kabininde homojen şekilde ısıtılır, kalıba indirilir ve vakum uygulanır. Soğuma kontrollü yapılmazsa iç gerilme oluşur ve parça zamanla çatlar.",
      "Ürünler genellikle arkadan LED ile aydınlatılır. Kabartma bölgelerin ışığı eşit dağıtabilmesi için levha kalınlığı ve çekme derinliği birlikte hesaplanır: fazla derin çekilen bölgelerde malzeme incelir ve o alan diğerlerinden daha parlak görünür. Bu dengeyi kalıp tasarımı aşamasında kurarız.",
    ],
    specs: [
      { label: "Malzeme", value: "Vakuma uygun pleksi/akrilik levha — opal, renkli, şeffaf" },
      { label: "Levha kalınlığı", value: "1,5 – 5 mm" },
      { label: "Çekme derinliği", value: "Kalıba göre 100 mm'ye kadar" },
      { label: "Kalıp", value: "CNC ile MDF veya reçineden özel üretim" },
      { label: "Yüzey", value: "Kabartma (3D) — düz, yazılı veya logolu" },
      { label: "Aydınlatma", value: "Arkadan LED ile homojen aydınlatma" },
      { label: "Renklendirme", value: "Renkli levha, folyo kaplama veya arkadan boyama" },
      { label: "Üretim süresi", value: "Kalıp dahil 7 – 12 iş günü" },
    ],
    highlights: [
      {
        title: "Caddeden fark edilen derinlik",
        body: "Kabartma yüzey ışığı farklı açılardan kırar; tabela düz panolara göre çok daha uzaktan seçilir.",
      },
      {
        title: "Pürüzsüz kalıp yüzeyi",
        body: "Kalıp CNC'de çıkarılıp elle zımparalanır; kalıptaki her iz üründe kalıcı olacağı için bu adım titizlikle yapılır.",
      },
      {
        title: "Kontrollü soğutma",
        body: "Parça kalıpta kontrollü soğutulur, iç gerilme bırakılmaz; zamanla çatlama ve şekil kaybı olmaz.",
      },
      {
        title: "Dengeli ışık dağılımı",
        body: "Çekme derinliği ve levha kalınlığı birlikte hesaplanır, kabartma bölgelerde parlaklık farkı oluşmaz.",
      },
    ],
    process: [
      {
        title: "Tasarım ve kalıp planı",
        body: "Kabartma yüksekliği, kenar açıları ve çekme payları belirlenir; kalıp modeli hazırlanır.",
      },
      {
        title: "Kalıp üretimi",
        body: "Kalıp CNC frezede işlenir, yüzeyi zımparalanıp vakum delikleri açılır.",
      },
      {
        title: "Isıtma ve vakumlama",
        body: "Levha homojen ısıtılır, kalıba indirilir ve vakumla şekillendirilir.",
      },
      {
        title: "Kesim ve bitirme",
        body: "Fazla kenarlar kesilir, renklendirme veya folyo uygulanır, gerekiyorsa LED kaset ile birleştirilir.",
      },
    ],
    applications: [
      "Eczane çarpı ve pano yüzeyleri",
      "Market ve zincir mağaza kabartmalı tabelaları",
      "Akaryakıt istasyonu totem ve panoları",
      "Kabartmalı logo ve harf yüzeyleri",
      "Işıklı menü ve teşhir panoları",
    ],
    faq: [
      {
        question: "Kalıp maliyeti her siparişte tekrar eder mi?",
        answer:
          "Hayır. Kalıp bir kez üretilir ve arşivimizde saklanır; aynı tasarımın tekrar siparişlerinde yalnızca üretim maliyeti alınır. Bu nedenle zincir markalarda vakum pleksi adet arttıkça belirgin şekilde ekonomikleşir.",
      },
      {
        question: "Vakum pleksi dış mekânda ne kadar dayanır?",
        answer:
          "UV dayanımlı levha kullanıldığında yıllarca sorunsuz kalır. Kritik nokta soğutmanın kontrollü yapılmasıdır; gerilim bırakılmış bir parça sıcaklık değişimlerinde zamanla çatlar.",
      },
      {
        question: "Küçük adetli özel iş yapıyor musunuz?",
        answer:
          "Yapıyoruz. Tek adetli işlerde kalıp maliyeti toplamın büyük kısmını oluşturduğu için, bu durumlarda alternatif olarak pleksi katman birleştirme veya CNC oyma da öneriyoruz.",
      },
    ],
    related: ["pleksi-lazer-kesim", "cnc-kesim", "pleksi-kutu-harf"],
    seo: {
      title: "Vakum Pleksi | Kabartmalı 3D Tabela Üretimi",
      description:
        "Termoform yöntemiyle vakum pleksi üretimi: özel kalıp, 100 mm'ye kadar çekme derinliği, arkadan LED aydınlatma. Eczane, market ve istasyon panoları.",
    },
  },

  {
    slug: "lazer-kaynak",
    title: "Lazer Kaynak",
    navTitle: "Lazer Kaynak",
    category: "uretim",
    accent: "green",
    icon: "flame",
    mockupStyle: "metal",
    summary:
      "Paslanmaz ve alüminyumda deformasyon bırakmayan, taşlandığında izi kalmayan ince dikişli birleştirme.",
    intro:
      "Lazer kaynak, birleştirme ısısını çok dar bir bölgeye verdiği için klasik TIG kaynağın en büyük iki sorununu ortadan kaldırır: sacın çarpılması ve yüzeyde kalıcı renk atması. Görünen yüzeylerde çalışan tabela imalatı için bu belirleyici bir farktır.",
    body: [
      "Klasik kaynakta ısı geniş bir alana yayılır; ince sacda dalgalanma, paslanmazda ise dikişin çevresinde mavi-sarı renk atması oluşur. Bu izler görünen yüzeyde kabul edilebilir değildir ve giderilmesi için ağır zımpara-polisaj işçiliği gerekir. Lazer kaynakta ısı girdisi düşük olduğu için bu iki sorun baştan ortaya çıkmaz.",
      "Dikiş çok ince ve düzgündür; çoğu uygulamada dolgu teli gerekmez. Hafif bir zımpara ve polisaj sonrası birleşme yeri ayırt edilemez hale gelir. Krom harflerde yan bandın ön yüze birleştiği kritik hat, bu yöntemle tek parça dökülmüş gibi bir görüntü verir.",
      "Paslanmaz, alüminyum, galvaniz ve pirinç malzemelerde 0,5–4 mm kalınlık aralığında çalışıyoruz. Kesim, büküm ve kaynak süreçlerinin aynı atölyede yürümesi, parçaların dışarı taşınmasından kaynaklanan tolerans farklarını ve zaman kaybını ortadan kaldırıyor.",
    ],
    specs: [
      { label: "Malzemeler", value: "Paslanmaz, alüminyum, galvaniz, pirinç" },
      { label: "Kalınlık", value: "0,5 – 4 mm" },
      { label: "Dikiş", value: "İnce ve düzgün; çoğu uygulamada dolgu teli gerekmez" },
      { label: "Isı etkisi", value: "Dar bölgeli — çarpılma ve renk atması oluşmaz" },
      { label: "Bitirme", value: "Zımpara ve polisaj sonrası iz görünmez" },
      { label: "Uygulama", value: "Harf gövdesi, sac konstrüksiyon, kutu ve kasa birleştirme" },
      { label: "Hizmet tipi", value: "Fason kaynak ve komple imalat" },
      { label: "Teslim", value: "İş kapsamına göre 2 – 5 iş günü" },
    ],
    highlights: [
      {
        title: "Görünen yüzeyde iz yok",
        body: "Renk atması ve çukurlaşma olmadığı için ayna yüzeyli paslanmazda bile temiz bir sonuç alınır.",
      },
      {
        title: "İnce sacda çarpılmaz",
        body: "0,8 mm gibi ince levhalarda bile dalgalanma oluşmaz, harf konturu bozulmadan kalır.",
      },
      {
        title: "Daha az bitirme işçiliği",
        body: "Ağır zımpara-polisaj adımı ortadan kalktığı için hem teslim süresi hem maliyet düşer.",
      },
      {
        title: "Kesimle aynı çatı altında",
        body: "Fiber lazer kesim, büküm ve kaynak tek atölyede yapılır; parça taşınmadığı için tolerans korunur.",
      },
    ],
    process: [
      {
        title: "Parça hazırlığı",
        body: "Kesilen parçaların kenarları temizlenir, birleşme yüzeyleri yağdan arındırılır.",
      },
      {
        title: "Puntalama",
        body: "Parçalar aparata alınıp noktasal olarak sabitlenir; ölçü ve gönye kontrol edilir.",
      },
      {
        title: "Kaynak",
        body: "Dikiş lazerle çekilir; malzeme ve kalınlığa göre güç ile ilerleme ayarlanır.",
      },
      {
        title: "Bitirme",
        body: "Dikiş zımparalanır, yüzey dokusuna uygun şekilde polisajlanır veya satine fırçalanır.",
      },
    ],
    applications: [
      "Paslanmaz ve alüminyum harf gövdeleri",
      "Metal kutu, kasa ve pano imalatı",
      "Sac konstrüksiyon ve taşıyıcı çerçeveler",
      "Mutfak ve endüstriyel ekipman parçaları",
      "Dekoratif metal mobilya birleştirme",
    ],
    faq: [
      {
        question: "Lazer kaynak TIG kaynaktan daha mı sağlam?",
        answer:
          "Tabela ve sac imalatındaki kalınlıklarda dayanım açısından ikisi de yeterlidir. Lazerin avantajı dayanımdan çok görünümde ve deformasyonsuzlukta: ince, temiz bir dikiş ve çarpılmayan bir gövde elde edilir.",
      },
      {
        question: "Yalnızca kaynak işi için parça gönderebilir miyim?",
        answer:
          "Gönderebilirsiniz, fason kaynak yapıyoruz. Parçaların birbirine tam oturuyor olması gerekir; aralarında boşluk kalan parçalarda lazer kaynak dolgu yapamaz, bu durumda önce parçaların düzeltilmesi gerekir.",
      },
      {
        question: "Alüminyum kaynatılabiliyor mu?",
        answer:
          "Evet, alüminyumda da çalışıyoruz. Alüminyum ısıyı hızlı ilettiği ve yansıtıcı olduğu için paslanmaza göre farklı parametre gerektirir; ilk seferde numune üzerinde ayar yapıp sonucu birlikte değerlendiriyoruz.",
      },
    ],
    related: ["fiber-lazer-kesim", "paslanmaz-krom-harf", "aluminyum-kutu-harf"],
    seo: {
      title: "Lazer Kaynak | Paslanmaz ve Alüminyum Birleştirme",
      description:
        "Deformasyon ve renk atması bırakmayan lazer kaynak hizmeti. Paslanmaz, alüminyum, galvaniz ve pirinçte 0,5–4 mm; harf gövdesi ve sac konstrüksiyon imalatı.",
    },
  },
];

/** Slug ile hizmet bulur; bulunamazsa undefined döner. */
export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

/** Kategoriye göre filtreler — hizmet listesi sayfası ürün/üretim ayrımı yapar. */
export function servicesByCategory(category: ServiceCategory): Service[] {
  return services.filter((service) => service.category === category);
}

/** İlgili hizmetleri slug listesinden çözer. */
export function relatedServices(service: Service): Service[] {
  return service.related
    .map(getService)
    .filter((related): related is Service => related !== undefined);
}

export const categoryLabels: Record<ServiceCategory, { title: string; description: string }> = {
  urun: {
    title: "Tabela ve Harf Ürünleri",
    description: "Cephenize monte edilmeye hazır, ölçüsü ve aydınlatması projenize göre kurgulanan ürünler.",
  },
  uretim: {
    title: "Üretim ve İşleme Hizmetleri",
    description: "Kendi işiniz için fason kesim, şekillendirme ve birleştirme; ajanslara ve imalatçılara toptan üretim.",
  },
};
