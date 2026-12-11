import type { Metadata } from 'next';
import Link from 'next/link';
import { articles } from '@/lib/articles-all';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Bursa Betonarme Statik Proje – İlçe Rehberleri',
  description: 'Nilüfer, Osmangazi, Yıldırım, Gemlik, İnegöl ve Bursa ilçelerinde betonarme statik proje ve yapı mühendisliği ihtiyaçlarına yönelik yerel teknik rehberler.',
  path: '/bursa',
});

export default function BursaIndexPage() {
  const districts = articles.filter((article) => article.category === 'Bursa ve İlçelerinde Statik Proje');
  return (
    <section className="guide-index">
      <p className="eyebrow">BETON AKS · BURSA YEREL PROJE REHBERİ</p>
      <h1>Bursa ve İlçelerinde Betonarme Statik Proje</h1>
      <p className="lead">
        Bursa genelinde konut, ticari yapı, sanayi tesisi, depo ve mevcut binalar
        için statik proje ihtiyaçlarını ilçe ve yapı profili üzerinden inceleyin.
      </p>
      <p className="guide-index-intro">
        İlçe sayfaları yerel yapı ve üretim profillerine göre hazırlanmıştır.
        Zemin koşulları, imar hakları ve ruhsat koşulları ise her parsel için
        güncel resmi belgeler ve geoteknik etüt üzerinden ayrıca doğrulanmalıdır.
      </p>
      <div className="guide-grid">
        {districts.map((article) => (
          <article className="guide-card" key={article.slug}>
            <p className="guide-card-category">BURSA · İLÇE REHBERİ</p>
            <h2><Link href={`/rehber/${article.slug}`}>{article.title}</Link></h2>
            <p>{article.description}</p>
            <Link className="guide-card-link" href={`/rehber/${article.slug}`}>İlçe rehberini incele <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
      <aside className="guide-contact">
        <h2>Bursa'da betonarme statik proje desteği</h2>
        <p>Yeni yapı, endüstriyel tesis veya mevcut bina değerlendirmesi için proje belgeleri üzerinden teknik kapsam belirlenir.</p>
        <a href="tel:+905365930955">0536 593 09 55</a>
      </aside>
    </section>
  );
}
