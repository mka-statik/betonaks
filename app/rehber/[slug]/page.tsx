import { notFound } from 'next/navigation';
import { articles, getArticle } from '@/lib/articles-all';
import { SITE } from '@/lib/site';
import { buildMetadata, articleJsonLd, breadcrumbJsonLd } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) return {};

  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/rehber/${article.slug}`,
    type: 'article',
    publishedTime: article.datePublished,
    modifiedTime: article.dateModified,
  });
}

export default async function ArticlePage({ params }: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  const related = article.related
    .map(getArticle)
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const jsonLd = articleJsonLd({
    title: article.title,
    description: article.description,
    path: `/rehber/${article.slug}`,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
  });

  const crumbs = breadcrumbJsonLd([
    { name: 'Ana Sayfa', path: '/' },
    { name: 'Teknik Rehberler', path: '/rehber' },
    { name: article.title, path: `/rehber/${article.slug}` },
  ]);

  return (
    <article className="article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <p className="eyebrow">{article.category} · BETON AKS</p>
      <h1>{article.title}</h1>
      <p className="lead">{article.intro}</p>
      <p className="notice">
        Bu içerik genel mühendislik bilgilendirmesidir. Proje kararları; yapıya ait
        veriler, güncel mevzuat ve yetkin mühendislik değerlendirmesiyle verilmelidir.
      </p>
      {article.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
      <section>
        <h2>MKA Statik ile betonarme proje çalışmaları</h2>
        <p>
          MKA Statik Proje Ofisi, Bursa merkezli olarak betonarme yapıların statik
          proje, taşıyıcı sistem tasarımı ve mevcut yapı değerlendirme süreçlerinde
          mühendislik hizmetleri sunar. Her yapının mimari, geoteknik ve kullanım
          koşulları kendi özelinde ele alınmalıdır.
        </p>
        <p><a href="tel:+905365930955">0536 593 09 55</a></p>
        <p><a href="/iletisim">Proje ve mühendislik hizmetleri hakkında iletişime geçin.</a></p>
      </section>
      {article.sources && article.sources.length > 0 && (
        <aside className="related">
          <h2>Teknik ve yerel kaynaklar</h2>
          <ul>
            {article.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
              </li>
            ))}
          </ul>
        </aside>
      )}
      {related.length > 0 && (
        <aside className="related">
          <h2>İlgili teknik rehberler</h2>
          <ul>
            {related.map((item) => (
              <li key={item.slug}><a href={`/rehber/${item.slug}`}>{item.title}</a></li>
            ))}
          </ul>
        </aside>
      )}
      <p className="guide-index-footnote">{SITE.legalName} · {SITE.city}</p>
    </article>
  );
}
