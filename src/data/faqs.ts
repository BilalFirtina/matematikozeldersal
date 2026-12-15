import { waLink, waMessages } from './site';

export type Faq = {
  q: string;
  a: string;
  action?: { label: string; href: string; external?: boolean };
};

export const homeFaqs: Faq[] = [
  {
    q: 'Dersler yüz yüze mi, online mı yapılıyor?',
    a: "İkisi de olur. Adana'da Seyhan, Çukurova, Yüreğir ve Sarıçam'da eve geliyorum; Adana dışındaysanız Google Meet veya Zoom'dan ders yapıyoruz. Dersler tek öğrenciyle ve 60 dakika.",
    action: { label: 'Online dersi gör', href: '/online-matematik-ozel-ders' },
  },
  {
    q: 'Hangi sınıf ve sınavlara ders veriyorsunuz?',
    a: '5. sınıftan 12. sınıfa kadar matematik. 8. sınıfta LGS, 9-12 ve mezun öğrencilerde TYT-AYT hazırlıyorum. Sınav koçluğu da ayrıca yapıyorum.',
  },
  {
    q: 'İlk görüşmede ne yapıyoruz?',
    a: "Önce kısa bir tanışma. Çocuğun sınıfını, hedefini, okulda hangi konuda zorlandığını soruyorum. Sonra seviyesini ölçüp nereden başlayacağımızı söylüyorum.",
    action: { label: 'WhatsApp\'tan yaz', href: waLink(waMessages.home), external: true },
  },
  {
    q: 'Ücretler ne kadar?',
    a: "Ücreti sitede yazmıyorum. Sınıf, haftada kaç ders yapacağınız ve yüz yüze mi online mı olduğu fiyatı değiştiriyor. WhatsApp'tan yazın, size net söyleyeyim.",
    action: { label: 'Ücretler nasıl belirleniyor?', href: '/ucretler' },
  },
  {
    q: 'Dersler nerede yapılıyor?',
    a: "Yüz yüze dersler öğrencinin evinde veya Seyhan/Tellidere çevresindeki ders yerinde oluyor. Tam adresi randevu kesinleşince veriyorum. Online dersler Google Meet ya da Zoom'da.",
    action: { label: 'Adana derslerini gör', href: '/adana-matematik-ozel-ders' },
  },
  {
    q: 'Veliler gelişimi nasıl takip ediyor?',
    a: "Her dersin ardından işlediğimiz konuyu ve ödevi WhatsApp'tan yazıyorum. Ayda bir de kısa bir rapor gönderiyorum: hangi konular bitti, ödevler nasıl gitti, denemede ne değişti.",
  },
];

export const adanaFaqs: Faq[] = [
  {
    q: "Adana'da hangi ilçelere yüz yüze ders veriyorsunuz?",
    a: 'Seyhan, Çukurova, Yüreğir ve Sarıçam. Ders öğrencinin evinde ya da Seyhan/Tellidere’deki ders yerinde olabilir. Yol ve saat durumunu görüşürken netleştiriyoruz.',
  },
  {
    q: 'Adresiniz tam olarak nerede?',
    a: 'Güvenlik için tam adresi sitede yazmıyorum. Randevu netleşince konumu ve nasıl geleceğinizi paylaşıyorum.',
  },
  {
    q: 'Dersler öğrencinin evinde mi yapılıyor?',
    a: 'Olur. Eve gittiğimde velinin evde olmasını istiyorum. İsterseniz ders Seyhan/Tellidere çevresindeki ders yerinde de yapılabilir.',
  },
  {
    q: 'Dersane misiniz?',
    a: 'Hayır, dersane değilim. Tek öğrenciyle, o çocuğun eksiğine göre ders yapıyorum. Kalabalık sınıf yok.',
  },
  {
    q: 'Adana dışından online ders alabilir miyim?',
    a: 'Alabilirsiniz. Adana dışındaysanız zaten en çok online tercih ediliyor. Adana içinde yol uzunsa da online konuşabiliyoruz.',
  },
  {
    q: 'Yüz yüze derslerde iptal nasıl işliyor?',
    a: 'Dersten en az 24 saat önce haber verirseniz yeni bir saat koyuyoruz. Koşulları ders başlamadan yazılı olarak da paylaşıyorum.',
  },
];

export const onlineFaqs: Faq[] = [
  {
    q: 'Online dersler hangi platformda yapılıyor?',
    a: 'Google Meet ya da Zoom. 60 dakika, birebir. Ekranı paylaşıyorum, soruyu birlikte açıyoruz; öğrenci kendi kâğıdında çözüyor.',
  },
  {
    q: 'Online ders yüz yüze kadar verimli olur mu?',
    a: 'Doğru öğrenciyle olur. Öğrencinin ekranda kalması, soru çözmesi ve ödevi yapması şart. Derste sadece izleyen bir öğrenci varsa online ders zor yürür; bunu ilk görüşmede konuşuyoruz.',
  },
  {
    q: 'Hangi teknik ekipman gerekiyor?',
    a: 'Kamera ve mikrofonu olan bir bilgisayar ya da tablet, düzgün bir internet ve sessiz bir oda yeterli. Dersten önce bağlantıyı birlikte test ediyoruz.',
  },
  {
    q: 'Veliler online derse katılabilir mi?',
    a: 'Katılabilir. Özellikle ilk derste velinin yanında olmasını istiyorum; dersin nasıl geçtiğini görsün. Sonraki derslerde de ara ara katılabilirsiniz.',
  },
  {
    q: 'Online derslerde ödev ve takip nasıl oluyor?',
    a: "Her dersin sonunda konuyu ve ödevi WhatsApp'tan yazıyorum. Ödevi bir sonraki derste kontrol ediyoruz. Ayda bir veli raporu hazırlıyorum.",
  },
  {
    q: 'Online ders ücreti yüz yüze ile aynı mı?',
    a: "Ücreti sitede yazmıyorum. Online ve yüz yüze için ayrı ayrı, sınıf ve paket süresine göre WhatsApp'tan net bilgi veriyorum.",
  },
];

export const lgsFaqs: Faq[] = [
  {
    q: 'LGS matematik dersleri kaçıncı sınıflar için?',
    a: 'Genelde 8. sınıflarla çalışıyorum. 7. sınıfta temeli eksikse erkenden başlamak da mantıklı; acele etmeden açığı kapatıyoruz.',
  },
  {
    q: 'Yeni nesil sorulara nasıl hazırlanıyoruz?',
    a: 'Önce soruyu okumayı öğreniyoruz: ne veriyor, ne istiyor, hangi bilgi gereksiz? Sonra model kuruyoruz, işlemi yapıyoruz ve cevabı geri kontrol ediyoruz. Haftada düzenli soru çözmeden bu alışkanlık oturmuyor.',
  },
  {
    q: 'Net artışı garanti mi?',
    a: 'Garanti vermiyorum. Çocuğun başladığı yer, çalışma düzeni ve sınav günü farklı. Ben düzenli takip ederim, eksiği söylerim; net artışı emekle gelir.',
  },
  {
    q: 'LGS için haftada kaç ders önerilir?',
    a: 'Çoğu öğrenci haftada 1 veya 2 dersle başlıyor. Okul yoğunsa 1, sınav yaklaştıysa 2 ders daha iyi oluyor. Gerektiğinde programı sıklaştırıyoruz.',
  },
  {
    q: 'Deneme analizi nasıl yapılıyor?',
    a: 'Yanlışa “yanlış” deyip geçmiyorum. Konu eksiği mi, soruyu anlamama mı, işlem hatası mı, yoksa dikkatsizlik mi? Ayırıyoruz. Sonraki hafta ona göre çalışıyoruz.',
  },
  {
    q: 'LGS matematik online alınabilir mi?',
    a: 'Alınabilir. Adana dışındaysanız ya da yüz yüze saat uymuyorsa online LGS dersi yapıyoruz.',
  },
];

export const tytFaqs: Faq[] = [
  {
    q: 'TYT matematik dersleri kimler için?',
    a: '9-12. sınıf öğrencileri ve mezunlar için. Temeli zayıf olanla da net artırmak isteyenle de ayrı plan yapıyorum.',
  },
  {
    q: 'Temelim çok zayıf, başlayabilir miyim?',
    a: 'Başlayabilirsiniz. Önce nerede durduğunuza bakıyorum. İşlem hatası mı, konu eksiği mi, yoksa soruyu mu okuyamıyor? Sırayla gidiyoruz. Herkes sıfırdan değil, kendi yerinden başlıyor.',
  },
  {
    q: 'TYT matematikte net nasıl artırılır?',
    a: 'Dört şey lazım: konu eksiğini kapatmak, soru tipini tanımak, süre tutmak ve denemeyi analiz etmek. Derslerde bunları sırayla yapıyoruz.',
  },
  {
    q: 'Geometri de dahil mi?',
    a: 'TYT kapsamında ihtiyaç varsa plana koyuyorum. İlk görüşmede geometri eksiğini ayrıca konuşuyoruz.',
  },
  {
    q: 'Haftada kaç saat ders almalıyım?',
    a: 'Okul durumuna göre değişiyor. Çoğu öğrenci haftada 1-2 dersle başlıyor; sınav döneminde artırıyoruz.',
  },
  {
    q: 'Online TYT matematik mümkün mü?',
    a: 'Mümkün. Türkiye geneli online TYT dersi veriyorum. 60 dakika, birebir, ekran paylaşımlı.',
  },
];

export const aytFaqs: Faq[] = [
  {
    q: 'AYT matematik dersleri kimler için?',
    a: 'Genelde 11-12. sınıf ve mezunlar. Sayısal hedefi olan, AYT’de daha zor soru görmek isteyen öğrencilerle çalışıyorum.',
  },
  {
    q: 'AYT matematikte hangi konulara öncelik verilmeli?',
    a: 'Hedef bölüme ve mevcut nete bakıyorum. Herkes için aynı sıra yok. İlk derste hangi konudan başlayacağımızı netleştiriyoruz.',
  },
  {
    q: 'Zor sorularda takılıyorum, ne yapmalıyım?',
    a: 'Uzun soruyu baştan çözmeye çalışmak yerine parçalara ayırıyoruz. Veriyi yazıyoruz, ne istendiğini işaretliyoruz, sonra işleme geçiyoruz. Sonucu da geri kontrol ediyoruz. Bu, düzenli soru çözmeden oturmuyor.',
  },
  {
    q: 'AYT matematik için haftada kaç ders gerekir?',
    a: 'Hedefe ve mevcut seviyeye göre değişiyor. Haftada 1-2 ders ve düzenli ödev çoğu öğrenciye başlangıçta yetiyor; sınav yaklaşınca sıklaştırıyoruz.',
  },
  {
    q: 'AYT matematik online alınabilir mi?',
    a: 'Alınabilir. Online AYT dersleri Google Meet ya da Zoom’dan 60 dakika olarak yapılıyor.',
  },
  {
    q: 'Net artışı için garanti veriyor musunuz?',
    a: 'Hayır. “Şu kadar net artar” diyemem. Düzenli çalışırız, denemeleri takip ederiz, eksiği görürüz; ama sınav sonucunu kimse garanti edemez.',
  },
];

export const coachingFaqs: Faq[] = [
  {
    q: 'Sınav koçluğu tam olarak neyi kapsıyor?',
    a: 'Haftalık planı çıkarıyoruz, ödevleri takip ediyorum, deneme sonrası bakıyoruz, veliye düzenli bilgi veriyorum. Dersin dışında kalan çalışma düzeniyle ilgileniyorum.',
  },
  {
    q: 'Sınav koçluğu psikolojik danışmanlık mı?',
    a: 'Değil. Koçluk; planlama, takip ve çalışma düzeni desteği. Kaygı ya da ruh sağlığıyla ilgili ciddi bir ihtiyaç varsa sizi doğru uzmana yönlendiriyorum.',
  },
  {
    q: 'Koçluk matematik dersinden ayrı mı?',
    a: 'İkisi de olur. Matematik dersiyle birlikte yürütmek daha kolay. Derste konu anlatımı, koçlukta plan ve takip öne çıkıyor.',
  },
  {
    q: 'Velilerle iletişim nasıl oluyor?',
    a: 'Evet, veliyle konuşuyorum. Haftalık planı, ödevin durumunu ve deneme sonucunu olduğu gibi paylaşıyorum.',
  },
  {
    q: 'Koçluk online yapılabilir mi?',
    a: 'Yapılabilir. Online görüşmeler Google Meet ya da Zoom’dan oluyor. Adana’da yüz yüze görüşme de planlayabiliriz.',
  },
  {
    q: 'Koçluk için hangi sınıflar uygun?',
    a: 'LGS’ye hazırlanan 8. sınıflar, TYT-AYT’ye hazırlanan 11-12. sınıflar ve mezunlar için uygun.',
  },
];

export const schoolFaqs: Faq[] = [
  {
    q: '5-12. sınıf matematik dersleri kimler için?',
    a: 'Okulda geride kalan, yazılıya hazırlanan ya da temelini sağlamlaştırmak isteyen 5-12. sınıf öğrencileri için.',
  },
  {
    q: 'Okul matematiği ile LGS/TYT-AYT aynı mı?',
    a: 'Değil. Okul matematiğinde müfredat ve yazılı öne çıkar. LGS ve TYT-AYT’de sınav formatı, soru tipi ve deneme takibi ayrı planlanır.',
  },
  {
    q: 'Yazılı sınavlara hazırlık var mı?',
    a: 'Var. Okul takvimine göre konu tekrarı yapıyoruz, örnek yazılı soruları çözüyoruz, eksiği kapatıyoruz.',
  },
  {
    q: 'Okul matematiği online alınabilir mi?',
    a: 'Alınabilir. Adana’da yüz yüze ya da Türkiye geneli online planlayabiliriz.',
  },
];

export const pricingFaqs: Faq[] = [
  {
    q: 'Ücretler neden sitede yazmıyor?',
    a: 'Her öğrencinin sınıfı, hedefi, haftada kaç ders alacağı ve online/yüz yüze tercihi farklı. Tek fiyat yazsam çoğu kişiye yanlış olur. O yüzden WhatsApp’tan durumu sorup net söylüyorum.',
  },
  {
    q: 'Ücreti neler etkiliyor?',
    a: 'Sınıf düzeyi, LGS/TYT/AYT hedefi, haftalık ders sayısı, online/yüz yüze seçimi ve paket süresi. Bunlar netleşince fiyat da netleşiyor.',
  },
  {
    q: 'Paketlerde neler var?',
    a: 'Dersler, seviye ölçümü, kişiye göre plan, ödev takibi, WhatsApp ile iletişim ve aylık veli raporu.',
  },
  {
    q: 'Ödeme nasıl yapılıyor?',
    a: 'Siteden satış yok. Ödeme ve fatura koşullarını ders başlamadan önce konuşuyoruz.',
  },
  {
    q: 'İptal ve erteleme koşulları ne?',
    a: 'Dersten en az 24 saat önce haber verirseniz yeni ders koyuyoruz. Ayrıntıları ders başlamadan yazılı olarak paylaşıyorum.',
  },
  {
    q: 'Ücretsiz deneme dersi var mı?',
    a: 'Tam ders değil. Kısa bir tanışma ve seviye ölçümü yapıyorum; çocuğu görüp nasıl çalıştığını anlamak için. Güncel durumu WhatsApp’tan sorabilirsiniz.',
  },
];

export const sssGroups = [
  { title: 'Dersler ve program', faqs: homeFaqs },
  { title: 'Adana’da yüz yüze ders', faqs: adanaFaqs },
  { title: 'Online ders', faqs: onlineFaqs },
  { title: 'LGS', faqs: lgsFaqs },
  { title: 'TYT-AYT', faqs: [...tytFaqs, ...aytFaqs] },
  { title: 'Okul matematiği', faqs: schoolFaqs },
  { title: 'Sınav koçluğu', faqs: coachingFaqs },
  { title: 'Ücretler ve koşullar', faqs: pricingFaqs },
];
