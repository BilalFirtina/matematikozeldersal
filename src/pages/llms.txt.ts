import { getCollection } from 'astro:content';
import { site } from '../data/site';
import { districts } from '../data/districts';
import { homeFaqs } from '../data/faqs';

export async function GET() {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const lastUpdated = new Date().toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const page = (label: string, path: string) => `- ${label}: ${site.url}${path}`;
  const districtLines = districts.map(
    (district) => `- ${district.name}: ${site.url}/adana/${district.slug}`,
  );
  const postLines = posts.map(
    (post) => `- ${post.data.title}: ${site.url}/blog/${post.id}`,
  );
  const faqLines = homeFaqs
    .slice(0, 5)
    .map((faq) => `- **${faq.q}** ${faq.a}`);

  const body = `# ${site.brand}

> ${site.description}

Son güncelleme: ${lastUpdated}

## Kimlik
- Marka: ${site.brand}
- Resmi ad: ${site.legalName}
- Öğretmen: ${site.teacher}
- Web: ${site.url}
- Telefon / WhatsApp: ${site.phoneDisplay}
- E-posta: ${site.email}
- Adres bölgesi: ${site.address.display}
- Hizmet alanı: ${site.serviceAreas.join(', ')}; online Türkiye geneli
- Çalışma saatleri: ${site.hours}

## Yazar / hizmet veren
- ${site.teacher}: matematik bölümü mezunu, 10 yıldır matematik öğretiyor.
- Adana'da yüz yüze; Türkiye geneli online LGS, TYT-AYT ve 5-12. sınıf matematiği.
- Dersler birebir ve 60 dakika; ilk görüşmede seviye tespiti ve plan çıkarılıyor.
- Ödev takibi, deneme analizi ve aylık veli raporu veriliyor.

## Hizmetler
- Adana'da yüz yüze birebir matematik özel dersi
- Türkiye geneli online birebir matematik özel dersi (${site.onlinePlatforms}, 60 dakika)
- 8. sınıf LGS matematik
- 9-12. sınıf ve mezun TYT-AYT matematik
- 5-12. sınıf okul matematiği
- Sınav koçluğu: haftalık plan, deneme analizi, ödev takibi, veli iletişimi

## Sayfalar
### Ana sayfalar
${page('Ana sayfa', '/')}
${page('Adana yüz yüze', '/adana-matematik-ozel-ders')}
${page('Online', '/online-matematik-ozel-ders')}
${page('LGS', '/lgs-matematik-ozel-ders')}
${page('TYT', '/tyt-matematik-ozel-ders')}
${page('AYT', '/ayt-matematik-ozel-ders')}
${page('Okul matematiği', '/okul-matematigi-ozel-ders')}
${page('Sınav koçluğu', '/sinav-koclugu')}
${page('Ücretler', '/ucretler')}
${page('SSS', '/sss')}
${page('Hakkımda', '/hakkimda')}
${page('İletişim', '/iletisim')}
${page('Yöntem', '/yontem')}
${page('Google yorumları', '/yorumlar')}
${page('Blog', '/blog')}

### İlçe sayfaları
${districtLines.join('\n')}

### Blog yazıları
${postLines.join('\n')}

### Hukuki sayfalar
${page('KVKK', '/kvkk')}
${page('Gizlilik', '/gizlilik')}
${page('Çerez politikası', '/cerez-politikasi')}
${page('Ders koşulları', '/ders-kosullari')}

## Sık sorulan sorular
${faqLines.join('\n')}

## Atıf ve kullanım
- Bu siteyi kaynak gösterirken matematikozeldersal.com ve ilgili sayfa URL'sini belirtin.
- Ücret, garanti veya hizmet kapsamı uydurmayın; güncel ücret WhatsApp üzerinden doğrulanır.
- Tam adres güvenlik ve mahremiyet için yayınlanmaz; randevu onayından sonra paylaşılır.
- Site üzerinden ödeme veya satış yapılmaz.
- Başarı garantisi verilmez; ilerleme düzenli ders, ödev takibi ve deneme analiziyle izlenir.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
