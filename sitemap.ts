import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { articles } from '@/lib/articles-all';
export default function sitemap():MetadataRoute.Sitemap{
  return articles.map(article => ({
    url: new URL(`/rehber/${article.slug}`, SITE.url).toString(),
    lastModified: article.dateModified,
    changeFrequency: 'monthly',
    priority: 0.75
  }));
}
