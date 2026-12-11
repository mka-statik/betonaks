import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { ContentImage, getVisual, getSecondaryVisual } from '@/lib/visuals';

export const metadata: Metadata = buildMetadata({
  title: 'Hakkımızda – MKA Statik Proje Ofisi',
  description: 'İnşaat Mühendisi Mert Kaan Arı tarafından yürütülen MKA Statik Proje Ofisi; Bursa merkezli statik proje, taşıyıcı sistem tasarımı ve yapı mühendisliği.',
  path: '/hakkimizda',
});

const serviceGroups = [
  { title: 'Statik Proje ve Taşıyıcı Sistem Tasarımı', items: ['Bursa Betonarme Statik Proje', 'Çelik Konstrüksiyon Statik Proje', 'Prefabrik Yapı Statik Proje', 'Villa Statik Proje', 'Apartman ve Konut Statik Proje'] },
  { title: 'Mevcut Yapı Analizi ve Güçlendirme', items: ['Bursa Deprem Performans Analizi', 'Yapı Güçlendirme Projesi', 'Betonarme Bina Güçlendirme', 'Mevcut Yapı Statik İnceleme', 'Tadilat ve Taşıyıcı Sistem Değişikliği'] },
  { title: 'Endüstriyel Yapılar ve Özel Yapısal Çözümler', items: ['Bursa Fabrika Statik Proje', 'Endüstriyel Çelik Yapı Statik Proje', 'Çelik Fabrika ve Depo Projeleri', 'Hangar ve Büyük Açıklıklı Çelik Yapılar', 'Makine Temeli Statik Proje'] },
  { title: 'Akustik Raporlama ve Teknik Proje Dokümantasyonu', items: ['Bursa Akustik Raporlama', 'Bina Akustiği ve Akustik Proje', 'Mimari Akustik Değerlendirme', 'Gürültü Kontrolü ve Ses Yalıtımı Raporu', 'İş Yeri ve Ticari Yapılar İçin Akustik Rapor'] },
];

export default function AboutPage() {
  return <article className="article about-page">
    <p className="eyebrow">MKA STATİK PROJE OFİSİ</p>
    <h1>Yapı mühendisliğinde proje, analiz ve uygulama yaklaşımı</h1>
    <p className="lead">MKA Statik Proje Ofisi, İnşaat Mühendisi Mert Kaan Arı tarafından Bursa merkezli olarak yürütülen; farklı yapı türleri için statik proje, taşıyıcı sistem tasarımı ve teknik değerlendirme hizmetleri sunan mühendislik ofisidir.</p>
    <ContentImage visual={getVisual('hakkimizda','statik proje')} priority />
    <section><h2>Mühendislik yaklaşımı</h2><p>Çalışmaların odağında betonarme yapıların taşıyıcı sistem tasarımı ve statik projelendirilmesi bulunur. Bunun yanında çelik ve prefabrik yapı sistemleri, mevcut yapıların performans değerlendirmesi, güçlendirme ve endüstriyel yapılara yönelik özel çözümler de çalışma alanlarımız arasındadır.</p><p>Proje sürecinde mimari ihtiyaçlar, kullanım amacı, geoteknik veriler, deprem etkileri, analiz modeli, eleman boyutlandırması, temel çözümü ve uygulama detayları bir bütün olarak değerlendirilir. Amaç, hesap sonuçlarının yanı sıra sahada uygulanabilir, koordineli ve anlaşılır teknik dokümantasyon üretmektir.</p></section>
    <section><h2>Hizmet alanlarımız</h2><p>Statik proje ve yapı mühendisliği çalışmalarımızı dört ana başlık altında topluyoruz. Aşağıdaki başlıklar hizmet kapsamımızı tanıtır; her işin teknik içeriği yapının verilerine göre ayrıca belirlenir.</p>
      <div className="service-category-grid">{serviceGroups.map(group=><section className="service-category-card" key={group.title}><h3>{group.title}</h3><ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul></section>)}</div>
    </section>
    <ContentImage visual={getSecondaryVisual('hakkimizda','endüstriyel yapı')} />
    <section><h2>Mesleki gelişim</h2><div className="about-timeline">
      <div><span>2011–2016</span><h3>İnşaat Mühendisliği eğitimi</h3><p>Ömer Halisdemir Üniversitesi bünyesinde yapı, taşıyıcı sistem ve mühendislik alanlarında akademik temel oluşturuldu.</p></div>
      <div><span>2016</span><h3>Mesleki başlangıç</h3><p>Proje, tasarım ve saha uygulamalarına yönelik mesleki çalışma dönemi başladı.</p></div>
      <div><span>2016–Günümüz</span><h3>Proje ve uygulama deneyimi</h3><p>Konut, villa, ticari yapı, fabrika, atölye, depo ve farklı taşıyıcı sistemlerde proje ve uygulama süreçleri sürdürüldü.</p></div>
    </div></section>
    <section><h2>Bursa merkezli mühendislik hizmetleri</h2><p>Ofis adresi Karaman Mah. Koray Sk. No: 1, Nilüfer / Bursa'dır. Bursa ve çevresindeki proje ihtiyaçları; yapının türü, teknik belgeleri ve çalışma kapsamı üzerinden değerlendirilir.</p></section>
  </article>;
}
