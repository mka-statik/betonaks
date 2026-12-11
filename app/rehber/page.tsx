import { notFound } from 'next/navigation';

import { articles, getArticle } from '@/lib/articles-all';
import { SITE } from '@/lib/site';

import { buildMetadata, articleJsonLd, breadcrumbJsonLd } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams(){
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: {
  params: Promise&lt;{ slug: string }&gt;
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
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  const related = article.related
    .map(getArticle)
    .filter((item): item is NonNullable&lt;typeof item&gt; => Boolean(item));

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
    &lt;article className="article"&gt;
      &lt;script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      /&gt;
      &lt;script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(crumbs),
        }}
      /&gt;
      &lt;p className="eyebrow"&gt;{article.category} · BETON AKS&lt;/p&gt;
      &lt;h1&gt;{article.title}&lt;/h1&gt;
      &lt;p className="lead"&gt;{article.intro}&lt;/p&gt;
      &lt;p className="notice"&gt;
        Bu içerik genel mühendislik bilgilendirmesidir. Proje kararları;
        yapıya ait veriler, güncel mevzuat ve yetkin mühendislik
        değerlendirmesiyle verilmelidir.
      &lt;/p&gt;
      {article.sections.map((section, index) =&gt; (
        &lt;section key={section.heading}&gt;
          &lt;h2&gt;{section.heading}&lt;/h2&gt;
          {section.paragraphs.map((paragraph) =&gt; (
            &lt;p key={paragraph}&gt;{paragraph}&lt;/p&gt;
          ))}
        &lt;/section&gt;
      ))}
      &lt;section&gt;
        &lt;h2&gt;MKA Statik ile betonarme proje çalışmaları&lt;/h2&gt;
        &lt;p&gt;
          MKA Statik Proje Ofisi, Bursa merkezli olarak betonarme yapıların statik
          proje, taşıyıcı sistem tasarımı ve mevcut yapı değerlendirme
          süreçlerinde mühendislik hizmetleri sunar. Her yapının mimari,
          geoteknik ve kullanım koşulları kendi özelinde ele alınmalıdır.
        &lt;/p&gt;
        &lt;p&gt;
          &lt;a href="/iletisim"&gt;Proje ve mühendislik hizmetleri hakkında iletişime geçin.&lt;/a&gt;
        &lt;/p&gt;
      &lt;/section&gt;
      {related.length &gt; 0 &amp;&amp; (
        &lt;aside className="related"&gt;
          &lt;h2&gt;İlgili teknik rehberler&lt;/h2&gt;
          &lt;ul&gt;
            {related.map((item) =&gt; (
              &lt;li key={item.slug}&gt;
                &lt;a href={`/rehber/${item.slug}`}&gt;{item.title}&lt;/a&gt;
              &lt;/li&gt;
            ))}
          &lt;/ul&gt;
        &lt;/aside&gt;
      )}
    &lt;/article&gt;
  );
}
