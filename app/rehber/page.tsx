import type { Metadata } from 'next';
import Link from 'next/link';
import { articles } from '@/lib/articles-all';
import { SITE } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Betonarme Statik Proje Teknik Rehberleri',
  description: 'Betonarme statik proje, taşıyıcı sistem tasarımı, deprem mühendisliği, temel, donatı ve mevcut yapı performans analizi konularında teknik rehberler.',
  path: '/rehber',
});

export default function GuideIndexPage() {
  const categories = [...new Set(articles.map((article) => article.category))];

  return (
    <section className="guide-index">
      <p className="eyebrow">BETON AKS · TEKNİK BİLGİ KÜTÜPHANESİ</p>
      <h1>Betonarme Statik Proje ve Taşıyıcı Sistem Rehberleri</h1>
      <p className="lead">
        Betonarme yapıların taşıyıcı sistem kararlarından analiz ve boyutlandırmaya,
        detaylandırmadan mevcut yapı değerlendirmesine kadar uzanan mühendislik
        sürecini teknik başlıklar üzerinden inceleyin.
      </p>
      <p className="guide-index-intro">
        Bu rehberler; yapı sahipleri, mimarlar, teknik ekipler ve mühendislik
        öğrencileri için hazırlanmıştır. Her içerik genel teknik bilgi sunar.
        Gerçek projelerde tasarım kararları, yapıya ait mimari ve geoteknik veriler
        ile yürürlükteki mevzuat esas alınarak verilmelidir.
      </p>

      <p className="guide-index-intro"><Link href="/hizmetler">Betonarme statik proje ve mühendislik hizmetlerinin kapsamını inceleyin.</Link></p>

      <div className="guide-category-list" aria-label="Rehber kategorileri">
        {categories.map((category) => (
          <span key={category}>{category}</span>
        ))}
      </div>

      <div className="guide-grid">
        {articles.map((article) => (
          <article className="guide-card" key={article.slug}>
            <p className="guide-card-category">{article.category}</p>
            <h2><Link href={`/rehber/${article.slug}`}>{article.title}</Link></h2>
            <p>{article.description}</p>
            <Link className="guide-card-link" href={`/rehber/${article.slug}`}>
              Teknik rehberi incele <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>

      <aside className="guide-contact">
        <h2>Betonarme statik proje desteği</h2>
        <p>
          Yeni yapıların taşıyıcı sistem tasarımı veya mevcut betonarme yapıların
          teknik değerlendirmesi için MKA Statik Proje Ofisi ile iletişime geçin.
          Bursa merkezli mühendislik hizmetleri proje verileri üzerinden
          değerlendirilir.
        </p>
        <a href="tel:+905365930955">0536 593 09 55</a>
      </aside>
      <p className="guide-index-footnote">{SITE.legalName} · {SITE.city}</p>
    </section>
  );
}
