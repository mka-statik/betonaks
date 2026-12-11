import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/lib/services';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Betonarme Statik Proje ve Mühendislik Hizmetleri',
  description: 'Betonarme statik proje, taşıyıcı sistem tasarımı, mevcut bina performans analizi, güçlendirme, endüstriyel yapı ve temel projelendirme hizmetleri.',
  path: '/hizmetler',
});

export default function ServicesIndexPage() {
  return (
    <section className="guide-index">
      <p className="eyebrow">MKA STATİK · MÜHENDİSLİK HİZMETLERİ</p>
      <h1>Betonarme Statik Proje ve Yapı Mühendisliği Hizmetleri</h1>
      <p className="lead">
        Yeni yapıların taşıyıcı sistem tasarımından mevcut betonarme binaların
        performans değerlendirmesine ve güçlendirme projelerine kadar mühendislik
        sürecini yapı ve ihtiyaç özelinde ele alıyoruz.
      </p>
      <p className="guide-index-intro">
        Hizmet kapsamı; yapının kullanım amacı, mimari ve geoteknik verileri,
        mevcut durumu ve işverenin teknik ihtiyaçları incelendikten sonra belirlenir.
        Her projede tasarım kabulleri ve gerekli teknik girdiler açıkça tanımlanır.
      </p>
      <div className="guide-grid">
        {services.map((service) => (
          <article className="guide-card" key={service.slug}>
            <p className="guide-card-category">MÜHENDİSLİK HİZMETİ</p>
            <h2><Link href={`/hizmetler/${service.slug}`}>{service.title}</Link></h2>
            <p>{service.description}</p>
            <Link className="guide-card-link" href={`/hizmetler/${service.slug}`}>
              Hizmet kapsamını incele <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
      <aside className="guide-contact">
        <h2>Projeniz için teknik değerlendirme</h2>
        <p>
          Mimari proje, mevcut yapı belgeleri veya ekipman bilgileri üzerinden
          ihtiyaç duyulan mühendislik çalışmasının kapsamını değerlendirebiliriz.
        </p>
        <a href="tel:+905365930955">0536 593 09 55</a>
      </aside>
    </section>
  );
}
