import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Hakkımızda – MKA Statik Proje Ofisi',
  description: 'İnşaat Mühendisi Mert Kaan Arı tarafından yürütülen MKA Statik Proje Ofisi; Bursa merkezli betonarme statik proje ve yapı mühendisliği.',
  path: '/hakkimizda',
});

export default function AboutPage() {
  return (
    <article className="article">
      <p className="eyebrow">MKA STATİK PROJE OFİSİ</p>
      <h1>Betonarme yapı mühendisliğinde proje ve uygulama yaklaşımı</h1>
      <p className="lead">
        MKA Statik Proje Ofisi, İnşaat Mühendisi Mert Kaan Arı tarafından
        Bursa merkezli olarak yürütülen statik proje ve yapı mühendisliği ofisidir.
      </p>
      <section>
        <h2>Mühendislik yaklaşımı</h2>
        <p>
          Çalışmaların odağında betonarme yapıların taşıyıcı sistem tasarımı,
          statik proje, mevcut bina performans değerlendirmesi ve güçlendirme
          projeleri yer alır. Her yapı; mimari ihtiyaçlar, kullanım amacı,
          geoteknik veriler, deprem etkileri ve uygulama koşulları birlikte
          değerlendirilerek ele alınır.
        </p>
        <p>
          Proje sürecinde analiz modeli, eleman boyutlandırması, temel çözümü,
          donatı detayları ve uygulama paftaları birbirinden kopuk aşamalar
          olarak görülmez. Tasarım kararlarının sahada doğru uygulanabilmesi
          için disiplinler arası koordinasyon ve açık teknik dokümantasyon önemlidir.
        </p>
      </section>
      <section>
        <h2>Mesleki gelişim</h2>
        <div className="about-timeline">
          <div><span>2011–2016</span><h3>İnşaat Mühendisliği eğitimi</h3><p>Ömer Halisdemir Üniversitesi bünyesinde yapı, taşıyıcı sistem ve mühendislik alanlarında akademik temel oluşturuldu.</p></div>
          <div><span>2016</span><h3>Mesleki başlangıç</h3><p>Proje, tasarım ve saha uygulamalarına yönelik mesleki çalışma dönemi başladı.</p></div>
          <div><span>2016–Günümüz</span><h3>Proje ve uygulama deneyimi</h3><p>Konut, villa, ticari yapı, fabrika, atölye, depo ve farklı taşıyıcı sistemlerde proje ve uygulama süreçleri sürdürüldü.</p></div>
        </div>
      </section>
      <section>
        <h2>Çalışma alanları</h2>
        <ul>
          <li>Betonarme statik proje ve taşıyıcı sistem tasarımı</li>
          <li>Mevcut betonarme bina performans analizi</li>
          <li>Betonarme güçlendirme projeleri</li>
          <li>Endüstriyel yapı, fabrika, atölye ve depo projeleri</li>
          <li>Temel sistemleri ve iksa ile ilişkili mühendislik değerlendirmeleri</li>
        </ul>
      </section>
      <section>
        <h2>Bursa merkezli mühendislik hizmetleri</h2>
        <p>
          Ofis, Bursa Nilüfer merkezli çalışma yaklaşımıyla Bursa ve çevresindeki
          proje ihtiyaçlarını değerlendirir. Hizmet kapsamı, yapının türü ve
          teknik belgeleri incelendikten sonra proje özelinde belirlenir.
        </p>
      </section>
    </article>
  );
}
