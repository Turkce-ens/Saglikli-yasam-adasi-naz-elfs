const SVG_WATER_ICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7dd3fc"/>
          <stop offset="100%" stop-color="#0284c7"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="22" fill="#0f2942"/>
      <path d="M60 18 C60 18 28 58 28 78 A32 32 0 0 0 92 78 C92 58 60 18 60 18 Z" fill="url(#g)" stroke="#e0f2fe" stroke-width="4"/>
      <circle cx="48" cy="76" r="6" fill="#ffffff" opacity="0.65"/>
    </svg>`
  );

const WATER_GLASS_IMG = 'assets/su-bardagı.jpg';

const SCENE_IMAGES = {
  intro:   'assets/intro.jpeg',
  map:     'assets/map.jpeg',
  food:    'assets/food.jpeg',
  water:   'assets/water.jpeg',
  move:    'assets/move.jpeg',
  sleep:   'assets/sleep.jpeg',
  hygiene: 'assets/hygiene.jpeg'
};

const BASKET_IMG = 'assets/basket.jpg';
const SOAP_IMG   = 'assets/sabun.jpg';
const HAND_IMG   = 'assets/hygiene.jpeg';

const TEACHER_PASSCODE = 'Sağlık5';

const GOOGLE_FORM_CONFIG = {
  enabled: true,
  formActionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSf_E0vGM05JX8piTZGdqrMIOy2e5JiG-hm6oKLRBnDQuAoziA/formResponse',
  sheetFeedUrl: '',
  entries: {
    studentName: 'entry.88946214',
    studentClass: 'entry.1456003177',
    score: 'entry.1682668633',
    correctCount: 'entry.441566344',
    wrongCount: 'entry.684540796',
    badges: 'entry.553936695',
    gaps: 'entry.1834831685',
    plan: 'entry.1523361595',
    receiptCode: 'entry.1665991718',
    summary: ''
  }
};

const GAME_INFO = {
  title: 'Sağlıklı Yaşam Adası',
  tag: 'Minik Kaşifler',
  slogan: 'Her seçim bir iz bırakır; sağlığını keşfet.',
  cta: 'Başla'
};

const STAGE_THEMES = {
  intro:   { accent: '#7c5dfa', border: '#4c35a8', panel: 'rgba(18, 22, 42, 0.56)' },
  map:     { accent: '#3b82f6', border: '#1d4ed8', panel: 'rgba(18, 32, 58, 0.58)' },
  food:    { accent: '#f59e0b', border: '#b45309', panel: 'rgba(42, 26, 14, 0.58)' },
  water:   { accent: '#06b6d4', border: '#0e7490', panel: 'rgba(14, 42, 54, 0.58)' },
  move:    { accent: '#22c55e', border: '#15803d', panel: 'rgba(18, 44, 28, 0.58)' },
  sleep:   { accent: '#8b5cf6', border: '#5b21b6', panel: 'rgba(29, 20, 56, 0.60)' },
  hygiene: { accent: '#0ea5e9', border: '#0369a1', panel: 'rgba(15, 36, 56, 0.58)' }
};

const BADGE_META = {
  'Dengeli Tabak': { symbol: '🥗', color: '#22c55e', topic: 'Dengeli Beslenme', detail: 'Doğal, lifli ve vitaminli besinleri işlenmiş ürünlerden ayırt etme.' },
  'Berrak Pınar':  { symbol: '💧', color: '#0ea5e9', topic: 'Sıvı Tüketimi', detail: 'Günlük su ihtiyacını şekerli içecekler yerine suyla karşılama.' },
  'Orman Koşusu':  { symbol: '🏃', color: '#10b981', topic: 'Fiziksel Aktivite', detail: 'Düzenli hareketin kas, kemik ve kalp sağlığına katkısını kavrama.' },
  'Yıldız Uykusu': { symbol: '🌙', color: '#a855f7', topic: 'Uyku Hijyeni', detail: 'Ekranısız ve düzenli yatma öncesi rutinini doğru sıralama.' },
  'Pırıl Pırıl':   { symbol: '🧼', color: '#38bdf8', topic: 'Kişisel Temizlik', detail: 'Sabun ve sürtünmeyle el hijyenini sağlama.' }
};

const TOPIC_GAPS = {
  spot:    { title: 'Besin Grupları ve Sağlıklı Seçimler', detail: 'Doğal besinlerle şekerli/tuzlu paketli ürünleri ayırt etmede kararsızlık veya eksik seçim görüldü.' },
  tf:      { title: 'Temel Sağlık Bilgileri (Doğru/Yanlış)', detail: 'Kahvaltı dengesi, susuzluk yönetimi, diş fırçalama ve ekran ışığı konularında yanlış/kilitli yanıtlar var.' },
  hint:    { title: 'İpucu Temelli Karar Verme', detail: 'Günlük senaryolarda ipucunu kullanarak en sağlıklı alternatifi seçme adımı pekiştirilmeli.' },
  cause:   { title: 'Sağlıkta Sebep - Sonuç İlişkisi', detail: 'Su tüketimi, hareket ve hijyen alışkanlıklarının vücuttaki fizyolojik etkileri tekrar edilmeli.' },
  quiz:    { title: 'Değerlendirme Senaryoları', detail: 'Spor, yemek öncesi temizlik ve uyku öncesi hazırlık sorularında eksik/yanlış yanıtlar bulunuyor.' },
  food:    { title: 'Dengeli Beslenme (Beslenme Bahçesi)', detail: 'Sepet görevinde rozet tamamlanmadı veya yanlış besin yakalandı.' },
  water:   { title: 'Hidrasyon Alışkanlığı (Su Pınarı)', detail: '6 bardak su hedefine ulaşma veya düzenli su takibi eksik.' },
  move:    { title: 'Aktif Yaşam (Hareket Ormanı)', detail: 'Hareketli yaşam tercihini pekiştirme ve hareketsizlikten kaçınma alanı eksik.' },
  sleep:   { title: 'Uyku Rutini (Tatlı Rüyalar)', detail: '5 adımlı uyku öncesi sırasını hatasız kurma konusunda tekrar gerekiyor.' },
  hygiene: { title: 'El Hijyeni (Temizlik Köşesi)', detail: 'Sabunla ovalama görevi tamamlanmadı veya rozet kazanılmadı.' }
};

const GAGNE_STAGES = [
  { id: 1, title: 'Dikkati Çekme', bg: 'intro', game: 'spot' },
  { id: 2, title: 'Hedefi Bildirme', bg: 'map', game: 'match' },
  { id: 3, title: 'Ön Bilgileri Hatırlatma', bg: 'food', game: 'tf' },
  { id: 4, title: 'İçeriği Sunma', bg: 'map', game: 'cards' },
  { id: 5, title: 'Rehberlik Sağlama', bg: 'water', game: 'hint' },
  { id: 6, title: 'Performansı Ortaya Çıkarma', bg: 'food', game: 'zones' },
  { id: 7, title: 'Dönüt Verme', bg: 'hygiene', game: 'cause' },
  { id: 8, title: 'Performansı Değerlendirme', bg: 'sleep', game: 'quiz' },
  { id: 9, title: 'Değerlendirme Karnesi & Plan', bg: 'move', game: 'plan' }
];

const SPOT_ITEMS = [
  { id: 'fruit',  label: 'Taze Meyve',   ok: true,  img: 'assets/elma.jpg',     hint: 'İpucu: Vitamin ve lif kaynağı doğal besinleri düşün.' },
  { id: 'candy',  label: 'Renkli Şeker', ok: false, img: 'assets/cikolata.jpg', hint: 'İpucu: Şekerli paketli ürünler temel sağlıklı yaşam simgesi değildir.' },
  { id: 'water',  label: 'Sulukta Su',   ok: true,  img: 'assets/suluk.jpg',    hint: 'İpucu: Vücudun günlük sıvı dengesini destekleyen öğeyi hatırla.' },
  { id: 'soda',   label: 'Gazlı İçecek', ok: false, img: 'assets/kola.jpg',     hint: 'İpucu: Asitli ve şekerli içecekler sağlıklı seçim sayılmaz.' },
  { id: 'yogurt', label: 'Yoğurt',       ok: true,  img: 'assets/yogurt.jpg',   hint: 'İpucu: Kalsiyum ve probiyotik içeren besini düşün.' },
  { id: 'chips',  label: 'Tuzlu Cips',   ok: false, img: 'assets/cips.jpg',     hint: 'İpucu: Aşırı tuz ve yağ içeren atıştırmalıklardan kaçın.' }
];

const TF_ITEMS = [
  { text: 'Kahvaltıda tam tahıl, yumurta ve sebze dengeli enerji sağlar.', answer: true, hint: 'İpucu: Tek bir besin grubu yerine protein, lif ve vitamin dengesini düşün.' },
  { text: 'Susuzluk hissini en iyi gideren içecek meyve aromalı gazozdur.', answer: false, hint: 'İpucu: Şekerli içecekler kan şekerini oynatır; vücudun asıl ihtiyacı nedir?' },
  { text: 'Dişleri günde iki kez fırçalamak mine tabakasını korur.', answer: true, hint: 'İpucu: Sabah ve gece rutininin ağız sağlığındaki etkisini hatırla.' },
  { text: 'Uyku öncesi uzun süre ekran ışığına bakmak uykuyu derinleştirir.', answer: false, hint: 'İpucu: Parlak ekranların melatonin salgısına etkisini düşün.' }
];

const CATCH_ITEMS = [
  { label: 'Elma',    img: 'assets/elma.jpg',    good: true },
  { label: 'Çilek',   img: 'assets/cilek.jpg',   good: true },
  { label: 'Havuç',   img: 'assets/havuc.jpg',   good: true },
  { label: 'Brokoli', img: 'assets/brokoli.jpg', good: true },
  { label: 'Yoğurt',  img: 'assets/yogurt.jpg',  good: true },
  { label: 'Suluk',   img: 'assets/suluk.jpg',   good: true },
  { label: 'Donut',   img: 'assets/donut.jpg',   good: false },
  { label: 'Kola',    img: 'assets/kola.jpg',    good: false },
  { label: 'Cips',    img: 'assets/cips.jpg',    good: false }
];

const ZONES = [
  { id: 'food',    name: 'Beslenme Bahçesi', desc: 'Sepetle sağlıklı besinleri yakala', badge: 'Dengeli Tabak', img: 'assets/food.jpeg',    type: 'basket' },
  { id: 'water',   name: 'Su Pınarı',        desc: '6 bardak su hedefine ulaş',         badge: 'Berrak Pınar',  img: 'assets/water.jpeg',   type: 'water' },
  { id: 'move',    name: 'Hareket Ormanı',   desc: 'Aktif yaşamı seç',                 badge: 'Orman Koşusu',  img: 'assets/move.jpeg',    type: 'move' },
  { id: 'sleep',   name: 'Tatlı Rüyalar',    desc: '5 adımlı uyku sırasını kur',       badge: 'Yıldız Uykusu', img: 'assets/sleep.jpeg',   type: 'sleep' },
  { id: 'hygiene', name: 'Temizlik Köşesi',  desc: 'Sabunla elleri ovala',             badge: 'Pırıl Pırıl',   img: 'assets/hygiene.jpeg', type: 'hygiene' }
];

const HINT_SCENARIOS = [
  {
    clue: 'Koşu sonrası terle kaybedilen sıvıyı en dengeli karşılayan seçeneği bul.',
    hint: 'İpucu: İlave şeker ve kafein içermeyen doğal kaynağı seç.',
    options: [
      { label: 'Sulukta Su',   sub: 'Doğal denge',    img: 'assets/suluk.jpg',    ok: true },
      { label: 'Gazlı İçecek', sub: 'Şekerli içecek', img: 'assets/kola.jpg',     ok: false },
      { label: 'Çikolata',     sub: 'Yüksek şeker',   img: 'assets/cikolata.jpg', ok: false }
    ]
  },
  {
    clue: 'Okulda öğle arasında odaklanmayı destekleyen ara öğünü seç.',
    hint: 'İpucu: Lif ve doğal besin içeren seçeneğe yönel.',
    options: [
      { label: 'Yoğurt & Meyve', sub: 'Dengeli ara öğün', img: 'assets/yogurt.jpg', ok: true },
      { label: 'Donut',          sub: 'İşlenmiş tatlı',   img: 'assets/donut.jpg',  ok: false },
      { label: 'Cips',           sub: 'Aşırı tuz/yağ',   img: 'assets/cips.jpg',   ok: false }
    ]
  }
];

const SLEEP_STEPS = [
  'Ekranları kapat',
  'Ilık duş al',
  'Dişlerini fırçala',
  'Kitap oku',
  'Işıkları kapat'
];

const CAUSE_CARDS = [
  { left: 'Düzenli su içmek', img: WATER_GLASS_IMG, choices: ['Uykuyu geciktirir', 'Vücut ısısını dengeler'], correct: 1, hint: 'İpucu: Hücrelerin çalışması ve ısı dengesi için su ne işe yarar?' },
  { left: 'Günde 60 dk hareket', img: 'assets/move.jpeg', choices: ['Kemik ve kalbi güçlendirir', 'Kasları zayıflatır'], correct: 0, hint: 'İpucu: Düzenli egzersiz dolaşımı ve iskelet sistemini nasıl etkiler?' },
  { left: 'Sabunla 20 sn yıkama', img: 'assets/hygiene.jpeg', choices: ['Cildi kurutmaz', 'Mikropları uzaklaştırır'], correct: 1, hint: 'İpucu: Temas yüzeylerindeki bulaş riskini azaltan etkiyi düşün.' }
];

const FINAL_QUIZ = [
  { q: 'Spor çantana hangi ara öğünü koyarsın?', opts: ['Gazlı içecek', 'Paketli cips', 'Yoğurt ve elma'], ans: 2, hint: 'İpucu: Uzun süreli enerji veren doğal bir ikili arıyorsun.' },
  { q: 'Yemekten önce en doğru adım hangisi?', opts: ['Kuru peçeteyle silmek', 'Sabunla 20 sn yıkamak', 'Beklemek'], ans: 1, hint: 'İpucu: Görünmeyen mikroplar yalnızca sürtünme ve sabunla azalır.' },
  { q: 'Yatmadan 45 dk önce ne yapmalısın?', opts: ['Kitap okumak', 'Parlak ekran izlemek', 'Ağır tatlı yemek'], ans: 0, hint: 'İpucu: Sinir sistemini sakinleştiren ekranısız bir alışkanlık seç.' }
];

const PLAN_CHOICES = [
  'Tabakta sebze ve meyve',
  'Mataramı suyla doldurmak',
  'Parkta 30+ dk hareket',
  'Yatmadan önce ekran kapatmak'
];