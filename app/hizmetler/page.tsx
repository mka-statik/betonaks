import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/lib/services';
import { buildMetadata } from '@/lib/seo';
import { ContentImage, getVisual, getSecondaryVisual } from '@/lib/visuals';

export const metadata: Metadata = buildMetadata({
  title: 'Betonarme Statik Proje ve Mühendislik Hizmetleri',
  description: 'Betonarme statik proje, taşıyıcı sistem tasarımı, mevcut bina performans analizi, güçlendirme, endüstriyel yapı ve teknik raporlama hizmetleri.',
  path: '/hizmetler',
});

const groups = [
  { id:'statik-proje', title:'Statik Proje ve Taşıyıcı Sistem Tasarımı', description:'Yeni yapıların taşıyıcı sistem kararları, hesapları ve uygulama projeleri.', items:['Bursa Betonarme Statik Proje','Çelik Konstrüksiyon Statik Proje','Prefabrik Yapı Statik Proje','Villa Statik Proje','Apartman ve Konut Statik Proje'] },
  { id:'mevcut-yapi', title:'Mevcut Yapı Analizi ve Güçlendirme', description:'Mevcut yapıların teknik durumunun belirlenmesi ve performans odaklı müdahale projeleri.', items:['Bursa Deprem Performans Analizi','Yapı Güçlendirme Projesi','Betonarme Bina Güçlendirme','Mevcut Yapı Statik İnceleme','Tadilat ve Taşıyıcı Sistem Değişikliği'] },
  { id:'endustriyel', title:'Endüstriyel Yapılar ve Özel Yapısal Çözümler', description:'Üretim, depolama, makine ve özel kullanım gereksinimleri için mühendislik çözümleri.', items:['Bursa Fabrika Statik Proje','Endüstriyel Çelik Yapı Statik Proje','Çelik Fabrika ve Depo Projeleri','Hangar ve Büyük Açıklıklı Çelik Yapılar','Makine Temeli Statik Proje'] },
  { id:'akustik', title:'Akustik Raporlama ve Teknik Proje Dokümantasyonu', description:'Bina ve iş yeri kullanımlarına yönelik akustik değerlendirme ve teknik raporlama.', items:['Bursa Akustik Raporlama','Bina Akustiği ve Akustik Proje','Mimari Akustik Değerlendirme','Gürültü Kontrolü ve Ses Yalıtımı Raporu','İş Yeri ve Ticari Yapılar İçin Akustik Rapor'] },
];

export default function ServicesIndexPage() {
  return <section className="guide-index services-index">
    <p className="eyebrow">MKA STATİK · MÜHENDİSLİK HİZMETLERİ</p>
    <h1>Yapı türüne ve ihtiyaca göre mühendislik hizmetleri</h1>
    <p className="lead">Yeni yapı projelerinden mevcut bina değerlendirmesine, endüstriyel tesislerden akustik raporlamaya uzanan hizmet alanlarımızı ana kategoriler altında inceleyin.</p>
    <ContentImage visual={getVisual('hizmetler','fabrika')} priority />
    <div className="service-category-grid service-index-grid">{groups.map(group=><section className="service-category-card" id={group.id} key={group.id}><span className="category-number">0{groups.indexOf(group)+1}</span><h2>{group.title}</h2><p>{group.description}</p><ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul></section>)}</div>
    <ContentImage visual={getSecondaryVisual('hizmetler','betonarme temel')} />
    <div className="service-detail-links"><h2>Detaylı mühendislik hizmetleri</h2><div className="guide-grid">{services.map(service=><article className="guide-card" key={service.slug}><p className="guide-card-category">MÜHENDİSLİK HİZMETİ</p><h3><Link href={'/hizmetler/'+service.slug}>{service.title}</Link></h3><p>{service.description}</p><Link className="guide-card-link" href={'/hizmetler/'+service.slug}>Hizmet kapsamını incele →</Link></article>)}</div></div>
    <aside className="guide-contact"><h2>Projeniz için teknik değerlendirme</h2><p>Mimari proje, mevcut yapı belgeleri veya ekipman bilgileri üzerinden ihtiyaç duyulan mühendislik çalışmasının kapsamını değerlendirebiliriz.</p><a href="tel:+905365930955">0536 593 09 55</a></aside>
  </section>;
}
