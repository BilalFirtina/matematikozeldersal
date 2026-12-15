export const waMessages = {
  home: 'Merhaba Dilber Öğretmen, matematik özel dersi için yazıyorum. Çocuğun sınıfını ve hedefini (LGS / TYT-AYT / okul matematiği) yazınca uygun saat ve ücreti söyleyebilir misiniz?',
  cta: 'Merhaba, çocuğun sınıfını ve hedefini yazıyorum. Uygun saatlere bakıp döner misiniz?',
  price: 'Merhaba, matematik özel dersi ücreti hakkında bilgi almak istiyorum. Sınıfı, haftalık ders sayısını ve yüz yüze/online tercihimi yazıyorum.',
};

export const site = {
  url: (import.meta.env.PUBLIC_SITE_URL || 'https://matematikozeldersal.com').replace(/\/$/, ''),
  brand: 'Adana Matematik Özel Ders',
  legalName: 'Adana Matematik Özel Ders - Dilber Öğretmen',
  teacher: 'Dilber Öğretmen',
  tagline: 'Matematiği sırayla ve sabırla çalışıyoruz.',
  description:
    "Adana'da Seyhan, Çukurova, Yüreğir ve Sarıçam'da yüz yüze; Türkiye geneli online LGS, TYT-AYT ve okul matematiği özel dersi. 10 yıldır matematik öğretiyorum.",
  phoneDisplay: '0542 480 42 54',
  phoneHref: 'tel:+905424804254',
  whatsapp: '905424804254',
  whatsappText: waMessages.home,
  email: 'info@matematikozeldersal.com',
  address: {
    locality: 'Seyhan',
    region: 'Adana',
    country: 'TR',
    display: 'Seyhan / Tellidere, Adana',
  },
  serviceAreas: ['Seyhan', 'Çukurova', 'Yüreğir', 'Sarıçam'],
  onlinePlatforms: 'Google Meet veya Zoom',
  lessonDuration: '60 dakika',
  experience: '10 yıl',
  hours: 'Hafta içi 10:00–20:00 · Hafta sonu 10:00–18:00',
  priceNote:
    "Ücreti sitede yazmıyorum; sınıf, haftada kaç ders yapılacağı ve yüz yüze/online seçimi fiyatı değiştiriyor. WhatsApp'tan yazın, durumunuza göre net söyleyeyim.",
  // Genel bölge haritası: tam adres GBP'de gizlenene kadar profil linki burada kullanılmıyor.
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Tellidere%2C%20Seyhan%2C%20Adana',
  googleBusinessUrl:
    'https://www.google.com/maps/place/?q=place_id:ChIJIX67SEWJKBUR-o-YBAS2qFk',
  googleReviewsUrl: 'https://g.page/r/CfqPmAQEtqhZEBM/review',
  photo: '/images/dilber-ogretmen-portre.jpg',
  photoAlt: "Dilber Öğretmen, Adana'da matematik öğretmeni",
  logo: '/images/logo-mark.png',
  instagram: 'https://www.instagram.com/matematiiklendin/',
  youtube: '',
  linkedin: 'https://www.linkedin.com/in/dilber-f%C4%B1rt%C4%B1na-5915a7261/',
  ga4Id: import.meta.env.PUBLIC_GA4_ID || '',
  clarityId: import.meta.env.PUBLIC_CLARITY_ID || '',
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
  defaultOgImage: '/og-matematik.jpg',
  nav: [
    { href: '/adana-matematik-ozel-ders', label: 'Adana' },
    { href: '/online-matematik-ozel-ders', label: 'Online' },
    { href: '/ucretler', label: 'Ücretler' },
    { href: '/hakkimda', label: 'Hakkımda' },
    { href: '/blog', label: 'Blog' },
    { href: '/iletisim', label: 'İletişim' },
  ],
  programNav: [
    { href: '/lgs-matematik-ozel-ders', label: 'LGS Matematik' },
    { href: '/tyt-matematik-ozel-ders', label: 'TYT Matematik' },
    { href: '/ayt-matematik-ozel-ders', label: 'AYT Matematik' },
    { href: '/okul-matematigi-ozel-ders', label: 'Okul Matematiği' },
    { href: '/sinav-koclugu', label: 'Sınav Koçluğu' },
  ],
};

export const socialLinks = [site.instagram, site.youtube, site.linkedin, site.googleBusinessUrl].filter(
  Boolean,
);

export function waLink(message = site.whatsappText) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = '/') {
  return new URL(path, `${site.url}/`).href;
}
