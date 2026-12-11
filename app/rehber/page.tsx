import { articles } from '@/lib/articles';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Teknik Rehberler',
  description: 'Betonarme yapı mühendisliği, taşıyıcı sistem tasarımı, deprem mühendisliği ve uygulama detaylandırması hakkında kapsamlı teknik rehberler.',
  path: '/rehber'
});

export default function RehberIndex() {
  const categories = [...new Set(articles.map(a => a.category))];

  return (
    &lt;div className="rehber-index"&gt;
      &lt;p className="eyebrow"&gt;MKA STATİK · BETON AKS&lt;/p&gt;
      &lt;h1&gt;Teknik Rehberler&lt;/h1&gt;
      &lt;p className="lead"&gt;
        Betonarme yapı mühendisliğinden deprem tasarimine, taşıyıcı sistem seçiminden uygulama detaylandırmasına kadar kapsamlı teknik rehberler. Her içerik genel mühendislik bilgilendirmesi niteliğindedir; proje kararları güncel mevzuat ve yetkin mühendislik değerlendirmesiyle verilmelidir.
      &lt;/p&gt;
      {categories.map(category =&gt; {
        const categoryArticles = articles.filter(a =&gt; a.category === category);
        return (
          &lt;section key={category}&gt;
            &lt;h2&gt;{category}&lt;/h2&gt;
            &lt;ul&gt;
              {categoryArticles.map(article =&gt; (
                &lt;li key={article.slug}&gt;
                  &lt;a href={`/rehber/${article.slug}`}&gt;{article.title}&lt;/a&gt;
                  &lt;p&gt;{article.description}&lt;/p&gt;
                &lt;/li&gt;
              ))}
            &lt;/ul&gt;
          &lt;/section&gt;
        );
      })}
    &lt;/div&gt;
  );
}
