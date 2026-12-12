/**
 * AGHAYEV AGENCY — Mərkəzi konfiqurasiya
 * ------------------------------------------------------------
 * Saytdakı bütün əlaqə məlumatları, layihələr, xidmətlər və
 * forma seçimləri bu fayldan oxunur.
 *
 * YENİ LAYİHƏ ƏLAVƏ ETMƏK ÜÇÜN:
 *  1. `projects` massivinə yeni obyekt əlavə edin.
 *  2. `categoryKey` mütləq `filters` siyahısındakı açarlardan biri olmalıdır.
 *  3. `preview.layout` üçün js/previews.js-dəki şablonlardan birini seçin
 *     (academy, fitness, restaurant, beauty, medical) və ya yenisini yazın.
 *     Rənglər (`theme`) və mətnlər (`content`) hər layihə üçün ayrıca verilir.
 */
window.SITE_CONFIG = {
  brand: {
    name: "AGHAYEV AGENCY",
    monogram: "AA",
    tagline: "Bizneslər üçün müasir veb-saytlar",
  },

  contact: {
    whatsappDisplay: "010 391 09 01",
    whatsappNumber: "994103910901",
    whatsappUrl: "https://wa.me/994103910901",
    phoneTel: "+994103910901",
    instagramHandle: "@aghayev.agency",
    instagramUrl: "https://www.instagram.com/aghayev.agency/",
    // Bütün WhatsApp düymələri YALNIZ bu mesajı istifadə edir (tək mənbə)
    defaultMessage: "Salam! Veb-sayt hazırlanması xidmətlərinizlə bağlı ətraflı məlumat əldə etmək istərdim. Qiymətlər və sifariş prosesi barədə məlumat verə bilərsiniz?",
  },

  // Filtr düymələri. Filtrləmə YALNIZ `key` ilə aparılır.
  filters: [
    { key: "all", label: "Hamısı" },
    { key: "education", label: "Təhsil" },
    { key: "restaurant", label: "Restoran" },
    { key: "beauty", label: "Gözəllik" },
    { key: "fitness", label: "Fitness" },
    { key: "medical", label: "Tibb" },
  ],

  projects: [
    {
      id: "zenit-academy",
      name: "ZENIT ACADEMY",
      categoryKey: "education",
      categoryLabel: "Təhsil və Akademiya",
      description:
        "Təhsil müəssisəsi üçün hazırlanmış müasir veb-sayt. Tədris proqramlarının, kursların və akademiya haqqında məlumatların təqdimatı.",
      url: "https://zenitacademy.lovable.app/",
      features: ["Tədris proqramları", "Kurs təqdimatı", "Akademiya haqqında"],
      preview: {
        layout: "academy",
        theme: {
          bg: "#F4F6FB",
          surface: "#FFFFFF",
          ink: "#0E1B3D",
          muted: "#6B7899",
          primary: "#2347C5",
          accent: "#F2B33D",
          soft: "#E4EAFB",
        },
        content: {
          brand: "ZENIT",
          nav: ["Kurslar", "Proqramlar", "Haqqımızda", "Əlaqə"],
          cta: "Qeydiyyat",
          eyebrow: "Tədris mərkəzi",
          headline: ["Biliklə", "gələcəyə"],
          primaryBtn: "Kurslara bax",
          secondaryBtn: "Ətraflı",
          courses: [
            { title: "Riyaziyyat", icon: "sigma", tone: "primary" },
            { title: "İngilis dili", icon: "globe", tone: "accent" },
            { title: "IT kursları", icon: "code", tone: "ink" },
          ],
        },
      },
    },
    {
      id: "ironcore-fitness",
      name: "IRONCORE FITNESS",
      categoryKey: "fitness",
      categoryLabel: "Fitness və İdman",
      description:
        "Fitness mərkəzi üçün hazırlanmış dinamik veb-sayt. Xidmətlərin, məşq proqramlarının və əlaqə məlumatlarının təqdimatı.",
      url: "https://ironcore-alpha.vercel.app/",
      features: ["Məşq proqramları", "Xidmətlər", "Əlaqə məlumatları"],
      preview: {
        layout: "fitness",
        theme: {
          bg: "#0A0A0B",
          surface: "#151517",
          ink: "#F5F5F4",
          muted: "#8A8A8E",
          primary: "#FF4A1C",
          accent: "#FFB21C",
        },
        content: {
          brand: "IRONCORE",
          nav: ["Proqramlar", "Məşqçilər", "Qiymətlər", "Əlaqə"],
          cta: "Qoşul",
          headline: ["GÜCÜNÜ", "ARTIR"],
          tag: "Məşq proqramları",
          primaryBtn: "Proqramı seç",
          programs: ["GÜC", "KARDİO", "CROSSFIT"],
        },
      },
    },
    {
      id: "ocaqbasi",
      name: "OCAQBAŞI",
      categoryKey: "restaurant",
      categoryLabel: "Restoran və Qastronomiya",
      description:
        "Restoran üçün hazırlanmış müasir veb-sayt. Menyu, yeməklər və müştərilərlə əlaqə imkanlarının təqdimatı.",
      url: "https://ocaqba-restaurant-we-3gsm.bolt.host",
      features: ["Menyu", "Yeməklər", "Müştəri əlaqəsi"],
      preview: {
        layout: "restaurant",
        theme: {
          bg: "#17110D",
          surface: "#221912",
          ink: "#F6EADB",
          muted: "#B39C84",
          primary: "#D9A35B",
          accent: "#C2502E",
        },
        content: {
          brand: "Ocaqbaşı",
          nav: ["Menyu", "Haqqımızda", "Qalereya", "Rezerv"],
          cta: "Masa sifarişi",
          eyebrow: "Milli mətbəx",
          headline: "Ocaq istisi, ev dadı",
          primaryBtn: "Menyuya bax",
          menu: [
            { title: "Plov", note: "Şah plov, qazmaq" },
            { title: "Dolma", note: "Yarpaq və kələm" },
            { title: "Qutab", note: "Göyərti, ət" },
          ],
        },
      },
    },
    {
      id: "aura-beauty-studio",
      name: "AURA BEAUTY STUDIO",
      categoryKey: "beauty",
      categoryLabel: "Gözəllik və Baxım",
      description:
        "Gözəllik salonu üçün hazırlanmış zərif və müasir veb-sayt. Xidmətlərin, salon haqqında məlumatların və əlaqə imkanlarının təqdimatı.",
      url: "https://aura-beauty-studio-w-ndbt.bolt.host",
      features: ["Salon xidmətləri", "Salon haqqında", "Əlaqə imkanları"],
      preview: {
        layout: "beauty",
        theme: {
          bg: "#F8EFEA",
          surface: "#FFFFFF",
          ink: "#3B2A2F",
          muted: "#9A8287",
          primary: "#B97A8A",
          accent: "#D9B48F",
          soft: "#EFD9D3",
        },
        content: {
          brand: "Aura",
          brandSub: "BEAUTY STUDIO",
          nav: ["Xidmətlər", "Salon", "Qalereya", "Əlaqə"],
          cta: "Qeydiyyat",
          headline: "Gözəlliyinizə zərif toxunuş",
          primaryBtn: "Xidmətlər",
          services: ["Saç dizaynı", "Manikür", "Üz baxımı", "Makiyaj"],
        },
      },
    },
    {
      id: "vita-med",
      name: "VITA MED",
      categoryKey: "medical",
      categoryLabel: "Tibb və Sağlamlıq",
      description:
        "Tibb klinikası üçün hazırlanmış peşəkar veb-sayt. Tibbi xidmətlərin, klinika haqqında məlumatların və əlaqə vasitələrinin təqdimatı.",
      url: "https://vita-med-bak-da-muasir-tibb-klinika.vercel.app",
      features: ["Tibbi xidmətlər", "Klinika haqqında", "Əlaqə vasitələri"],
      preview: {
        layout: "medical",
        theme: {
          bg: "#F3F8FB",
          surface: "#FFFFFF",
          ink: "#0B2540",
          muted: "#6A8096",
          primary: "#0E8C8C",
          accent: "#2F6FE4",
          soft: "#DDF1F0",
        },
        content: {
          brand: "VITA MED",
          nav: ["Xidmətlər", "Həkimlər", "Klinika", "Əlaqə"],
          cta: "Qəbula yazıl",
          eyebrow: "Müasir tibb klinikası",
          headline: ["Sağlamlığınız", "etibarlı əllərdə"],
          primaryBtn: "Qəbula yazıl",
          secondaryBtn: "Xidmətlər",
          services: [
            { title: "Kardiologiya", icon: "heart" },
            { title: "Pediatriya", icon: "child" },
            { title: "Diaqnostika", icon: "pulse" },
          ],
        },
      },
    },
  ],

  services: [
    {
      icon: "landing",
      title: "Landing Page hazırlanması",
      text: "Bir xidmət, məhsul və ya kampaniya üçün tək səhifəlik sayt. Ziyarətçini birbaşa sizinlə əlaqəyə yönəldir.",
    },
    {
      icon: "building",
      title: "Korporativ və biznes saytları",
      text: "Şirkətinizi, xidmətlərinizi və əlaqə məlumatlarınızı bir yerdə səliqəli və peşəkar şəkildə təqdim edən sayt.",
    },
    {
      icon: "cap",
      title: "Təhsil və kurs saytları",
      text: "Kursları, tədris proqramlarını və qeydiyyat imkanını valideyn və tələbələr üçün aydın göstərən sayt.",
    },
    {
      icon: "dish",
      title: "Restoran və xidmət saytları",
      text: "Menyunu, xidmətləri, ünvanı və rezervasiya üçün əlaqəni müştəriyə rahat formada təqdim edən sayt.",
    },
    {
      icon: "bag",
      title: "E-commerce və məhsul vitrinləri",
      text: "Məhsullarınızı kateqoriyalar üzrə göstərən və müştərinin sifariş verməsini asanlaşdıran onlayn vitrin.",
    },
    {
      icon: "chat",
      title: "WhatsApp və əlaqə inteqrasiyası",
      text: "Ziyarətçi bir toxunuşla WhatsApp-a yaza, zəng edə və ya Instagram səhifənizə keçə bilir.",
    },
    {
      icon: "mobile",
      title: "Mobil optimallaşdırma",
      text: "Sayt telefonda, planşetdə və kompüterdə eyni dərəcədə rahat açılır, oxunur və idarə olunur.",
    },
    {
      icon: "search",
      title: "SEO əsaslı texniki hazırlıq",
      text: "Düzgün səhifə strukturu, başlıqlar və sürətli yüklənmə ilə saytınız axtarış sistemlərinə hazır olur.",
    },
  ],

  steps: [
    { no: "01", title: "Tanışlıq", text: "Biznesinizi, xidmətlərinizi və ehtiyaclarınızı öyrənirik." },
    { no: "02", title: "Planlaşdırma", text: "Saytın strukturu, funksiyaları və dizayn istiqaməti müəyyən edilir." },
    { no: "03", title: "Hazırlanma", text: "Veb-sayt hazırlanır, məlumatlar yerləşdirilir və funksiyalar test edilir." },
    { no: "04", title: "Təhvil", text: "Son yoxlamalardan sonra hazır sayt sizə təqdim olunur." },
  ],

};
