import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { articles } from '@/lib/articles-all';
import { services } from '@/lib/services';

type SitemapEntry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: '/', priority: 1, changeFrequency: 'weekly' as const },
    { path: '/hizmetler', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/rehber', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/bursa', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/hakkimizda', priority: 0.5, changeFrequency: 'yearly' as const },
    { path: '/iletisim', priority: 0.6, changeFrequency: 'yearly' as const },
  ];

  const entries: SitemapEntry[] = [
    ...staticPages.map((page) => ({
      url: new URL(page.path, SITE.url).toString(),
      lastModified: new Date(),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...articles.map((article) => ({
      url: new URL(`/rehber/${article.slug}`, SITE.url).toString(),
      lastModified: article.dateModified,
      changeFrequency: 'monthly' as const,
      priority: article.category === 'Bursa ve İlçelerinde Statik Proje' ? 0.8 : 0.75,
    })),
    ...services.map((service) => ({
      url: new URL(`/hizmetler/${service.slug}`, SITE.url).toString(),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
  ];

  // Keep each canonical URL exactly once in the generated XML.
  const unique = new Map<string, SitemapEntry>();
  for (const entry of entries) {
    const normalizedUrl = new URL(entry.url).toString();
    if (!unique.has(normalizedUrl)) unique.set(normalizedUrl, { ...entry, url: normalizedUrl });
  }
  return [...unique.values()];
}
