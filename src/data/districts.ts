import type { Faq } from './faqs';

export type District = {
  slug: string;
  name: string;
  title: string;
  h1: string;
  description: string;
  lead: string;
  intro: string[];
  neighborhoods: string[];
  logistics: string[];
  focus: string[];
  faqs: Faq[];
};

export const districts: District[] = [
  {
    slug: 'seyhan-matematik-ozel-ders',
    name: 'Seyhan',
    title: 'Seyhan Matematik Özel Ders | Dilber Öğretmen',
    h1: "Seyhan'da Matematik Özel Ders",
    description:
      "Seyhan'da yüz yüze birebir matematik özel dersi. LGS, TYT-AYT ve 5-12. sınıf; Tellidere çevresindeki ders yeri veya öğrencinin evi. 10 yıldır matematik öğretiyorum.",
    lead:
      "Seyhan'da Tellidere çevresindeki ders yerinde ya da öğrencinin evinde yüz yüze ders yapıyorum.",
    intro: [
      "Seyhan'ın merkezindeyim. Tellidere, Mithatpaşa, Reşatbey ve çevresindeki öğrencilerle çalışıyorum. Dersler tek öğrenciyle ve 60 dakika.",
      "Benim için ilk iş konu anlatmak değil, çocuğun nerede takıldığını görmek. Tahtada çözerken hangi adımı atladığına, hangi soruda kalemini bıraktığına bakıyorum. Sonra o eksiği kapatacak sırayı çıkarıyorum.",
      "Ders yeri iki türlü oluyor: Tellidere çevresindeki ders yeri ya da öğrencinin evi. Tam adresi randevu netleşince veriyorum. Eve gittiğimde velinin evde olmasını istiyorum.",
    ],
    neighborhoods: ['Tellidere', 'Mithatpaşa', 'Reşatbey', 'Kurtuluş ve çevresi'],
    logistics: [
      'Dersler 60 dakika ve tek öğrenciyle.',
      'Tellidere çevresindeki ders yeri ya da öğrencinin evi.',
      'Tam adresi randevu netleşince veriyorum.',
      'Eve gittiğimde velinin evde olmasını istiyorum.',
    ],
    focus: [
      '8. sınıf LGS matematik',
      '9-12. sınıf TYT-AYT matematik',
      '5-7. sınıf okul matematiği ve yazılı hazırlığı',
      'Sınav koçluğu ve düzenli takip',
    ],
    faqs: [
      {
        q: "Seyhan'ın her mahallesine geliyor musunuz?",
        a: 'Seyhan merkez ve yakın çevresinde ders yapıyorum. Yol süresi ve saat uygunluğunu görüşürken kontrol ediyoruz.',
      },
      {
        q: 'Dersler Seyhan’da nerede yapılıyor?',
        a: 'Tellidere çevresindeki ders yerinde ya da öğrencinin evinde. Tam adresi randevu netleşince paylaşıyorum.',
      },
      {
        q: 'Seyhan’da online ders de alabilir miyim?',
        a: 'Alabilirsiniz. Yüz yüze saat uymuyorsa Google Meet ya da Zoom’dan ders yapıyoruz.',
      },
      {
        q: 'Ücretler ne kadar?',
        a: 'Ücreti sitede yazmıyorum. Sınıf, hedef ve haftada kaç ders alacağınıza göre WhatsApp’tan net bilgi veriyorum.',
      },
    ],
  },
  {
    slug: 'cukurova-matematik-ozel-ders',
    name: 'Çukurova',
    title: 'Çukurova Matematik Özel Ders | Dilber Öğretmen',
    h1: "Çukurova'da Matematik Özel Ders",
    description:
      "Çukurova'da yüz yüze birebir matematik özel dersi. LGS, TYT-AYT ve 5-12. sınıf; Toros, Güzelyalı, Mahfesığmaz çevresi ve öğrencinin evinde. Dilber Öğretmen.",
    lead:
      "Çukurova'da Toros, Güzelyalı ve Mahfesığmaz çevresindeki öğrencilerle evde ya da ders yerinde yüz yüze çalışıyorum.",
    intro: [
      "Çukurova'da okul saatleri yoğun, çocukların günü uzun. Toros, Güzelyalı, Mahfesığmaz ve çevresindeki öğrencilerle ders yapıyorum.",
      "Ders genelde öğrencinin evinde oluyor. Veli evdeyse hem çocuk rahat ediyor hem ders düzeni bozulmuyor. İsterseniz Seyhan/Tellidere çevresindeki ders yerine de gelebilirsiniz.",
      "LGS ve TYT-AYT döneminde okul takvimine, deneme tarihlerine ve hedef netlere göre haftayı planlıyorum. Ödev takibi WhatsApp’tan yürüyor.",
    ],
    neighborhoods: ['Toros', 'Güzelyalı', 'Mahfesığmaz', 'Yurt ve çevresi'],
    logistics: [
      'Dersler 60 dakika ve tek öğrenciyle.',
      'Öğrencinin evi ya da Seyhan/Tellidere çevresindeki ders yeri.',
      'Tam adresi randevu netleşince veriyorum.',
      'Ders öncesi ve sonrası veliye kısa bilgi veriyorum.',
    ],
    focus: [
      '8. sınıf LGS matematik',
      '9-12. sınıf TYT-AYT matematik',
      '5-7. sınıf okul matematiği',
      'Deneme analizi ve haftalık plan',
    ],
    faqs: [
      {
        q: 'Çukurova’da dersler nerede yapılıyor?',
        a: 'Öğrencinin evinde ya da Seyhan/Tellidere çevresindeki ders yerinde. Hangisi uyuyorsa görüşmede karar veriyoruz.',
      },
      {
        q: 'Çukurova’nın hangi mahallelerine geliyorsunuz?',
        a: 'Toros, Güzelyalı, Mahfesığmaz ve yakın çevresi önceliğim. Yol süresini görüşmede kontrol ediyorum.',
      },
      {
        q: 'LGS için haftada kaç ders uygun?',
        a: 'Çocuğun seviyesine ve okul programına göre haftada 1 ya da 2 ders. Başlarken 1 dersle gidip duruma bakmak da mümkün.',
      },
      {
        q: 'Online ders seçeneği var mı?',
        a: 'Var. Çukurova’da yüz yüze saat uymazsa online ders yapıyoruz.',
      },
    ],
  },
  {
    slug: 'yuregir-matematik-ozel-ders',
    name: 'Yüreğir',
    title: 'Yüreğir Matematik Özel Ders | Dilber Öğretmen',
    h1: "Yüreğir'de Matematik Özel Ders",
    description:
      "Yüreğir'de yüz yüze birebir matematik özel dersi. LGS, TYT-AYT ve 5-12. sınıf; öğrencinin evinde veya Seyhan/Tellidere çevresinde. Dilber Öğretmen.",
    lead:
      "Yüreğir'de öğrencinin evinde ya da Seyhan/Tellidere çevresindeki ders yerinde yüz yüze ders yapıyorum.",
    intro: [
      "Yüreğir, Seyhan Nehri’nin doğusunda büyük bir ilçe. Merkez, Sinanpaşa ve Kışla çevresindeki öğrencilerle çalışıyorum.",
      "Yüreğir’den Tellidere çevresine ulaşmak mümkün; ama ders saatini çocuğun okuluna ve ailenin günlük düzenine göre kuruyoruz. Evde ders de seçenekler arasında.",
      "8. sınıf LGS ve 11-12. sınıf TYT-AYT döneminde düzenli takip çok işe yarıyor. Her hafta planı konuşuyoruz, ödevi kontrol ediyorum, denemedeki yanlışları birlikte ayırıyoruz.",
    ],
    neighborhoods: ['Yüreğir merkez', 'Sinanpaşa', 'Kışla', 'Seyhan Nehri doğu yakası'],
    logistics: [
      'Dersler 60 dakika ve tek öğrenciyle.',
      'Öğrencinin evi ya da Seyhan/Tellidere çevresindeki ders yeri.',
      'Yol süresine göre ders saatini birlikte ayarlıyoruz.',
      'Tam adresi randevu netleşince veriyorum.',
    ],
    focus: [
      '8. sınıf LGS matematik',
      '9-12. sınıf TYT-AYT matematik',
      '5-7. sınıf okul matematiği',
      'Sınav koçluğu ve ödev takibi',
    ],
    faqs: [
      {
        q: 'Yüreğir’e yüz yüze ders için geliyor musunuz?',
        a: 'Yüreğir merkez ve yakın çevresinde ders yapıyorum. Yol süresi ve saat uygunluğunu görüşmede netleştiriyoruz.',
      },
      {
        q: 'Dersler nerede yapılıyor?',
        a: 'Öğrencinin evinde ya da Seyhan/Tellidere çevresindeki ders yerinde. Tam adresi randevudan sonra paylaşıyorum.',
      },
      {
        q: 'Yüreğir’den online ders alabilir miyim?',
        a: 'Alabilirsiniz. Google Meet ya da Zoom’dan ders yapıyoruz.',
      },
      {
        q: 'Ücret bilgisi nereden alınır?',
        a: 'WhatsApp’tan yazın. Sınıfı ve haftada kaç ders istediğinizi sorup net fiyat söylüyorum.',
      },
    ],
  },
  {
    slug: 'saricam-matematik-ozel-ders',
    name: 'Sarıçam',
    title: 'Sarıçam Matematik Özel Ders | Dilber Öğretmen',
    h1: "Sarıçam'da Matematik Özel Ders",
    description:
      "Sarıçam'da yüz yüze birebir matematik özel dersi. LGS, TYT-AYT ve 5-12. sınıf; öğrencinin evinde veya Seyhan/Tellidere çevresinde. Dilber Öğretmen.",
    lead:
      "Sarıçam'da öğrencinin evinde ya da Seyhan/Tellidere çevresindeki ders yerinde yüz yüze ders yapıyorum.",
    intro: [
      "Sarıçam, Adana’nın kuzeydoğusunda ve hızla büyüyen bir ilçe. Merkez, Buruk ve çevresindeki öğrencilerle çalışıyorum.",
      "Merkeze yol uzun olduğu için ders saatini buna göre ayarlıyoruz. Evde ders aile için daha rahat oluyor; isterseniz Tellidere çevresindeki ders yerine de gelebilirsiniz.",
      "LGS ve YKS’de ders kadar ders dışındaki tekrar da önemli. Bu yüzden her dersin sonunda ne çalışacağını kısa kısa yazıyorum.",
    ],
    neighborhoods: ['Sarıçam merkez', 'Buruk', 'Esentepe ve çevresi'],
    logistics: [
      'Dersler 60 dakika ve tek öğrenciyle.',
      'Öğrencinin evi ya da Seyhan/Tellidere çevresindeki ders yeri.',
      'Ders saatini yol süresine göre planlıyoruz.',
      'Tam adresi randevu netleşince veriyorum.',
    ],
    focus: [
      '8. sınıf LGS matematik',
      '9-12. sınıf TYT-AYT matematik',
      '5-7. sınıf okul matematiği',
      'Haftalık plan ve ödev takibi',
    ],
    faqs: [
      {
        q: 'Sarıçam’a yüz yüze ders için geliyor musunuz?',
        a: 'Sarıçam merkez ve yakın çevresinde ders yapıyorum. Yol süresini görüşmede kontrol ediyoruz.',
      },
      {
        q: 'Dersler nerede yapılıyor?',
        a: 'Öğrencinin evinde ya da Seyhan/Tellidere çevresindeki ders yerinde. Tam adresi randevudan sonra paylaşıyorum.',
      },
      {
        q: 'Sarıçam’dan online ders alabilir miyim?',
        a: 'Alabilirsiniz. Google Meet ya da Zoom’dan ders yapıyoruz.',
      },
      {
        q: 'Hangi sınıflara ders veriyorsunuz?',
        a: '5-12. sınıf matematik, LGS, TYT ve AYT. İsterseniz sınav koçluğunu ayrıca planlıyoruz.',
      },
    ],
  },
];

export function getDistrict(slug: string) {
  return districts.find((district) => district.slug === slug);
}
