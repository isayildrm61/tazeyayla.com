// Taze Yayla - Ürünler, Yorumlar, Tarifler ve SSS Verileri
// Fiyat, gramaj veya ürün güncellemelerini bu dosyadan kolayca yapabilirsiniz.

const FREE_SHIPPING_LIMIT = 1500;
const SHIPPING_FEE = 99;

const IMG = {
  butter: "images/tereyagi.jpg",
  tea: "images/trabzon-cayi.jpg",
  hazelnut: "images/karadeniz-findigi.jpg",
  eggs: "images/koy-yumurtasi.jpg",
  box: "images/kargo-paketi.jpg"
};

const PRODUCTS = [
  {
    id: "yayla-tereyagi-tuzsuz",
    name: "Trabzon Tuzsuz Yayla Tereyağı",
    category: "tereyagi",
    categoryLabel: "Tereyağı",
    badge: "En Çok Satan",
    badgeColor: "bg-forest-700 text-white",
    image: IMG.butter,
    rating: 4.9,
    reviews: 124,
    origin: "Tonya / Maçka Yaylaları",
    storage: "Buzdolabında (+4°C) 3 hafta, derin dondurucuda 6 ay saklanabilir.",
    desc: "Yüksek rakımlı Trabzon yaylalarında otlayan ineklerin taze süt kremasından geleneksel yayık yöntemiyle üretilir. Katkı, boya ve tuz içermez; mis gibi yayla kokusuyla kahvaltı ve hamur işleri için idealdir.",
    variants: [
      { label: "500 gr", price: 340, oldPrice: 390 },
      { label: "1 kg", price: 650, oldPrice: 760 }
    ]
  },
  {
    id: "yayla-tereyagi-tuzlu",
    name: "Tuzlu Kahvaltılık Köy Tereyağı",
    category: "tereyagi",
    categoryLabel: "Tereyağı",
    badge: "Yeni Hasat",
    badgeColor: "bg-butter-500 text-white",
    image: IMG.butter,
    rating: 4.9,
    reviews: 76,
    origin: "Trabzon Yaylaları",
    storage: "Buzdolabında 4 hafta tazeliğini korur.",
    desc: "Kaya tuzuyla hafifçe dengelenmiş, sıcak köy ekmeğinin üzerinde eriyen yoğun aromalı geleneksel Trabzon köy tereyağı.",
    variants: [
      { label: "500 gr", price: 330, oldPrice: 380 },
      { label: "1 kg", price: 630, oldPrice: 740 }
    ]
  },
  {
    id: "sade-yag",
    name: "Geleneksel Yayla Sade Yağı (Ghee)",
    category: "tereyagi",
    categoryLabel: "Tereyağı",
    badge: "Katkısız",
    badgeColor: "bg-stone-800 text-white",
    image: IMG.butter,
    rating: 5.0,
    reviews: 34,
    origin: "Trabzon",
    storage: "Serin ve güneş görmeyen yerde cam kavanozda saklanır.",
    desc: "Yayla tereyağının kısık ateşte yavaşça kaynatılarak suyundan ve süt proteininden arındırılmasıyla elde edilen %99 saf süt yağı.",
    variants: [
      { label: "350 gr", price: 390, oldPrice: 450 },
      { label: "700 gr", price: 740, oldPrice: 860 }
    ]
  },
  {
    id: "ilk-hasat-filiz-cay",
    name: "İlk Hasat Filiz Trabzon Çayı",
    category: "cay",
    categoryLabel: "Trabzon Çayı",
    badge: "En Çok Satan",
    badgeColor: "bg-forest-700 text-white",
    image: IMG.tea,
    rating: 4.9,
    reviews: 98,
    origin: "Of / Sürmene Bahçeleri",
    storage: "Hava almayan kuru kavanozda veya kendi kraft paketinde saklayın.",
    desc: "Mayıs sürgününün en üst 2.5 yaprağından özenle toplanan, tozsuz, tavşan kanı renginde ve yumuşak içimli birinci kalite siyah çay.",
    variants: [
      { label: "500 gr", price: 210, oldPrice: 245 },
      { label: "1 kg", price: 395, oldPrice: 460 }
    ]
  },
  {
    id: "dokme-siyah-cay",
    name: "Karadeniz Dökme Siyah Çay",
    category: "cay",
    categoryLabel: "Trabzon Çayı",
    badge: "Aile Boyu",
    badgeColor: "bg-forest-600 text-white",
    image: IMG.tea,
    rating: 4.8,
    reviews: 52,
    origin: "Trabzon",
    storage: "Serin ve kuru yerde muhafaza edin.",
    desc: "Gün boyu keyifle içilebilen, burukluğu dengeli ve katkısız doğal dökme Karadeniz siyah çayı.",
    variants: [
      { label: "1 kg", price: 320, oldPrice: 370 },
      { label: "2 kg", price: 610, oldPrice: 720 }
    ]
  },
  {
    id: "kavrulmus-findik",
    name: "Çifte Kavrulmuş Trabzon Fındığı",
    category: "findik",
    categoryLabel: "Fındık",
    badge: "Müşteri Favorisi",
    badgeColor: "bg-terracotta text-white",
    image: IMG.hazelnut,
    rating: 4.9,
    reviews: 112,
    origin: "Akçaabat / Yomra Bahçeleri",
    storage: "Vakumlu paket açıldıktan sonra kapalı cam kavanozda saklayın.",
    desc: "Yeni sezon yağlı Karadeniz fındıklarının taze kavrulup vakumlanmasıyla hazırlanan çıtır çıtır, tam aromalı iç fındık.",
    variants: [
      { label: "500 gr", price: 310, oldPrice: 360 },
      { label: "1 kg", price: 590, oldPrice: 690 }
    ]
  },
  {
    id: "cig-findik",
    name: "Doğal Çiğ İç Fındık (Yeni Mahsul)",
    category: "findik",
    categoryLabel: "Fındık",
    badge: "Yeni Hasat",
    badgeColor: "bg-butter-500 text-white",
    image: IMG.hazelnut,
    rating: 4.8,
    reviews: 41,
    origin: "Trabzon",
    storage: "Serin, kuru ve güneş almayan yerde saklayın.",
    desc: "Isıl işlem görmemiş, doğal zarlı ve yüksek besin değerli yeni sezon çiğ Karadeniz iç fındığı.",
    variants: [
      { label: "500 gr", price: 295, oldPrice: 340 },
      { label: "1 kg", price: 560, oldPrice: 650 }
    ]
  },
  {
    id: "koy-yumurtasi",
    name: "Gezen Tavuk Köy Yumurtası",
    category: "yumurta",
    categoryLabel: "Köy Yumurtası",
    badge: "Günlük Toplama",
    badgeColor: "bg-forest-700 text-white",
    image: IMG.eggs,
    rating: 5.0,
    reviews: 89,
    origin: "Maçka Köy Çiftlikleri",
    storage: "Buzdolabında 21 gün tazeliğini korur.",
    desc: "Doğal merada serbest dolaşan tavuklardan günlük toplanan, koyu sarı renkli ve darbe emici özel viyolde gönderilen köy yumurtası.",
    variants: [
      { label: "15'li Viyol", price: 165, oldPrice: 190 },
      { label: "30'lu Viyol", price: 310, oldPrice: 360 }
    ]
  },
  {
    id: "tanisma-paketi",
    name: "Trabzon Kahvaltı Tanışma Paketi",
    category: "paket",
    categoryLabel: "Tanışma Paketleri",
    badge: "Kargo Bedava",
    badgeColor: "bg-terracotta text-white",
    image: IMG.box,
    rating: 5.0,
    reviews: 67,
    origin: "Trabzon Özel Seçki",
    storage: "Buz akülü özel soğuk zincir kolisinde teslim edilir.",
    desc: "Taze Yayla ile ilk kez tanışanlar için 4'lü set: 500 gr Tuzsuz Yayla Tereyağı, 500 gr İlk Hasat Filiz Çay, 500 gr Kavrulmuş Fındık ve 15'li Köy Yumurtası.",
    variants: [
      { label: "Standart 4'lü Set", price: 940, oldPrice: 1125 }
    ],
    freeShipping: true
  },
  {
    id: "buyuk-kiler-paketi",
    name: "Karadeniz 4'lü Büyük Kiler Paketi",
    category: "paket",
    categoryLabel: "Tanışma Paketleri",
    badge: "Kargo Bedava",
    badgeColor: "bg-terracotta text-white",
    image: IMG.box,
    rating: 5.0,
    reviews: 45,
    origin: "Trabzon Özel Seçki",
    storage: "Buz akülü özel soğuk zincir kolisinde teslim edilir.",
    desc: "Kalabalık sofralar için tam boy avantaj paketi: 1 kg Yayla Tereyağı, 1 kg İlk Hasat Filiz Çay, 1 kg Kavrulmuş Fındık ve 30'lu Köy Yumurtası.",
    variants: [
      { label: "Büyük 4'lü Set", price: 1790, oldPrice: 2150 }
    ],
    freeShipping: true
  }
];

const REVIEWS = [
  {
    initials: "E",
    name: "Elif K.",
    city: "İstanbul",
    date: "4 Aralık 2026",
    text: "Tereyağının kokusu çocukluğumdaki yayla tereyağları gibi. Kavanozu açtığınız anda ev mis gibi kokuyor. Buz aküsü hâlâ soğuk şekilde ertesi gün teslim edildi.",
    productId: "yayla-tereyagi-tuzsuz",
    productName: "Trabzon Tuzsuz Yayla Tereyağı · 1 kg"
  },
  {
    initials: "M",
    name: "Murat D.",
    city: "Ankara",
    date: "28 Kasım 2026",
    text: "Köy yumurtası kargoda kırılır mı diye çok tereddüt etmiştim ama çift katmanlı viyol sayesinde tek bir çatlak bile yoktu. İlk hasat çayın demi de şahane.",
    productId: "tanisma-paketi",
    productName: "Trabzon Kahvaltı Tanışma Paketi"
  },
  {
    initials: "S",
    name: "Selin A.",
    city: "İzmir",
    date: "19 Kasım 2026",
    text: "Çifte kavrulmuş fındık o kadar taze ve çıtır geldi ki iki günde bitti. Şimdi büyük kiler paketinden tekrar sipariş verdik, emeğinize sağlık.",
    productId: "kavrulmus-findik",
    productName: "Çifte Kavrulmuş Trabzon Fındığı · 1 kg"
  }
];

const RECIPES = [
  {
    num: "01",
    tag: "Kahvaltı",
    title: "Hakiki Trabzon Kuymağı",
    time: "15 dk",
    servings: "3-4 kişilik",
    level: "Kolay",
    summary: "Bol yayla tereyağının köpürdüğü, uzadıkça uzayan gerçek Karadeniz kahvaltısının yıldızı.",
    productIds: ["yayla-tereyagi-tuzsuz"],
    otherIngredients: [
      "3 yemek kaşığı Trabzon yayla tereyağı",
      "2 yemek kaşığı taş değirmen mısır unu",
      "1,5 su bardağı soğuk su",
      "150 gr kolot veya çeçil peyniri",
      "1 tutam tuz"
    ],
    steps: [
      "Bakır veya kalın tabanlı tavada tereyağını kısık ateşte köpürene kadar eritin.",
      "Mısır ununu ekleyip kokusu çıkana ve rengi hafif dönene kadar 2-3 dakika kavurun.",
      "Soğuk suyu azar azar ekleyip topaklanmaması için hızlıca karıştırın.",
      "Peyniri ilave edip karıştırmadan kısık ateşte yağını üste verene kadar pişirin ve sıcak servis edin."
    ]
  },
  {
    num: "02",
    tag: "Pratik",
    title: "Tereyağlı Köy Yumurtası",
    time: "10 dk",
    servings: "2 kişilik",
    level: "Kolay",
    summary: "Koyu sarı gezen tavuk yumurtası ve cızırdayan tuzlu köy tereyağıyla 10 dakikalık şölen.",
    productIds: ["yayla-tereyagi-tuzlu", "koy-yumurtasi"],
    otherIngredients: [
      "1,5 yemek kaşığı tuzlu köy tereyağı",
      "4 adet günlük köy yumurtası",
      "1 çay kaşığı pul biber ve taze çekilmiş karabiber",
      "Kızarmış ekşi maya ekmek"
    ],
    steps: [
      "Tereyağını orta ateşte yakmadan köpürene kadar eritin.",
      "Yumurtaları sarıları dağılmadan tavaya kırın ve kısık ateşte beyazları pişene kadar bekletin.",
      "Üzerine tavadaki sıcak tereyağından kaşıkla gezdirip pul biber serpin ve hemen servis edin."
    ]
  },
  {
    num: "03",
    tag: "İçecek",
    title: "Tavşan Kanı Trabzon Çayı Demleme",
    time: "15 dk",
    servings: "6-8 bardak",
    level: "Kolay",
    summary: "İlk hasat filiz çayın aromasını yakmadan, berrak ve yumuşak içimli demlemenin sırrı.",
    productIds: ["ilk-hasat-filiz-cay"],
    otherIngredients: [
      "4 yemek kaşığı İlk Hasat Filiz Trabzon Çayı",
      "1 litre klorsuz içme suyu",
      "Porselen veya cam demlik"
    ],
    steps: [
      "Alt çaydanlıkta suyu kaynatın, porselen demliği sıcak suyla çalkalayıp ısıtın.",
      "Kaynamış suyu 1 dakika dinlendirdikten sonra demliğe alın, çayı suyun üzerine ekleyin (önce su, sonra çay yaprakların haşlanmasını önler).",
      "Kısık ateşte 12-15 dakika yapraklar dibe çökene kadar demleyin ve keyifle için."
    ]
  },
  {
    num: "04",
    tag: "Atıştırmalık",
    title: "Ballı ve Kavrulmuş Fındıklı Kahvaltı Kasesi",
    time: "5 dk",
    servings: "2 kişilik",
    level: "Kolay",
    summary: "Güne yüksek enerjiyle başlamak için çıtır Trabzon fındığı ve süzme yoğurt uyumu.",
    productIds: ["kavrulmus-findik"],
    otherIngredients: [
      "1 su bardağı çifte kavrulmuş Trabzon fındığı (iri kırılmış)",
      "6 yemek kaşığı süzme yoğurt",
      "2 yemek kaşığı doğal bal",
      "Mevsim meyveleri ve bir tutam tarçın"
    ],
    steps: [
      "Süzme yoğurdu kaselere paylaştırıp üzerine dilimlenmiş meyveleri yerleştirin.",
      "İri kırılmış taze kavrulmuş Trabzon fındıklarını bolca serpin.",
      "Üzerine bal gezdirip çıtırlığını kaybetmeden hemen tüketin."
    ]
  }
];

const FAQS = [
  {
    q: "Tereyağı kargoda erir mi? Soğuk paketleme nasıl yapılıyor?",
    a: "Hayır. Tereyağlarımız önce gıdaya uygun vakumlu ambalaja alınır, ardından ısı yalıtımlı strafor kutu içerisine buz aküleriyle yerleştirilerek gönderilir. 48 saate kadar serinliğini korur."
  },
  {
    q: "Köy yumurtaları kargoda kırılmadan geliyor mu?",
    a: "Her bir yumurta darbe emici çift katmanlı özel viyollerde sabitlenir ve koli boşlukları koruyucu dolguyla desteklenir. Yine de kargo kaynaklı bir hasar olursa fotoğrafını iletmeniz yeterli; anında telafi ediyoruz."
  },
  {
    q: "Siparişim ne zaman kargoya verilir?",
    a: "Taze gıda ürünlerinin hafta sonu kargo şubesinde beklememesi için gönderimlerimizi Pazartesi, Salı, Çarşamba ve Perşembe günleri yapıyoruz. Saat 14:00'e kadar verilen siparişler aynı gün çıkar."
  },
  {
    q: "Kargo ücreti ne kadar?",
    a: "1.500 TL ve üzeri tüm siparişlerde (ve Tanışma Paketlerinde) kargo tamamen ücretsizdir. Bu tutarın altındaki siparişlerde soğuk zincir kargo ücreti 99 TL'dir."
  },
  {
    q: "Hangi ödeme yöntemleri geçerli?",
    a: "Kredi/banka kartı (256-bit SSL korumalı), Havale/EFT, kapıda ödeme veya WhatsApp üzerinden hızlı sipariş oluşturma seçeneklerini kullanabilirsiniz."
  },
  {
    q: "Ürünlerde katkı maddesi veya koruyucu var mı?",
    a: "Kesinlikle hayır. Tüm ürünlerimiz doğrudan Trabzon'daki yerel üreticilerden temin edilir, hiçbir koruyucu, renklendirici veya yapay aroma içermez."
  }
];