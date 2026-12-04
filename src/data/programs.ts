export type Program = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  bullets: string[];
};

export const programs: Program[] = [
  {
    slug: '/lgs-matematik-ozel-ders',
    title: 'LGS Matematik',
    eyebrow: '8. sınıf',
    summary:
      '8. sınıfta önce konu eksiğini kapatıyoruz. Sonra yeni nesil soruya nereden bakacağını, denemede yanlışını nasıl ayıracağını öğreniyoruz.',
    bullets: [
      'Önce seviye ölçümü, sonra eksik konu listesi',
      'Yeni nesil soruda okuma ve modelleme alışkanlığı',
      'Deneme sonrası yanlışları konuya göre ayırma',
    ],
  },
  {
    slug: '/tyt-matematik-ozel-ders',
    title: 'TYT Matematik',
    eyebrow: '9-12. sınıf ve mezun',
    summary:
      'Temelde açık kalan yer varken hız çalışmak boşa gidiyor. Önce eksiği kapatıyoruz, sonra soru tipini tanıyor ve süre tutuyoruz.',
    bullets: [
      'İşlem ve konu eksiklerini sıraya koyma',
      'Soru tipini tanıma, kısa yolu görme',
      'Süre tutarak deneme, ardından analiz',
    ],
  },
  {
    slug: '/ayt-matematik-ozel-ders',
    title: 'AYT Matematik',
    eyebrow: '11-12. sınıf ve mezun',
    summary:
      'AYT’de uzun soru göz korkutur. Soruyu parçalara ayırmayı, veriyi not almayı ve sonucu geri kontrol etmeyi alışkanlık haline getiriyoruz.',
    bullets: [
      'Konuyu ezber değil, mantığıyla kurma',
      'Uzun soruda veriyi ayırma ve plan yapma',
      'Hedef bölüme göre konu sırası',
    ],
  },
  {
    slug: '/okul-matematigi-ozel-ders',
    title: 'Okul Matematiği',
    eyebrow: '5-12. sınıf',
    summary:
      'Okulda konu işlenirken geride kalmışsa bir sonraki yazılıya yetişmek zorlaşıyor. Müfredatı takip edip açığı hemen kapatıyorum.',
    bullets: [
      'Okul takvimine göre ders planı',
      'Yazılı öncesi konu tekrarı ve örnek soru',
      'Temeldeki açıkları kapatma',
    ],
  },
  {
    slug: '/online-matematik-ozel-ders',
    title: 'Online Matematik',
    eyebrow: 'Türkiye geneli',
    summary:
      'Ekranın önünde de ders olur; yeter ki öğrenci soru çözsün, ben de nerede takıldığını göreyim. 60 dakika, birebir, ekran paylaşımlı.',
    bullets: [
      'Türkiye’nin her yerinden birebir ders',
      'Ekran paylaşımı, dijital not, soru çözümü',
      'WhatsApp’tan ödev ve ders takibi',
    ],
  },
  {
    slug: '/sinav-koclugu',
    title: 'Sınav Koçluğu',
    eyebrow: 'LGS ve YKS',
    summary:
      'Ders saati tek başına yetmiyor; çalışma düzeni de gerekiyor. Haftalık planı kuruyor, deneme sonrası bakıyor, veliye haber veriyorum.',
    bullets: [
      'Haftalık çalışma planı',
      'Deneme sonrası yanlış analizi',
      'Veli ile düzenli iletişim',
    ],
  },
];

export const levels = [
  '5. sınıf',
  '6. sınıf',
  '7. sınıf',
  '8. sınıf (LGS)',
  '9. sınıf',
  '10. sınıf',
  '11. sınıf',
  '12. sınıf (TYT/AYT)',
  'Mezun (TYT/AYT)',
];
