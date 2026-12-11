import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { articles } from '@/lib/articles-all';
import { services } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL('/rehber', SITE.url).toString(),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...articles.map((article) => ({
      url: new URL(`/rehber/${article.slug}`, SITE.url).toString(),
      lastModified: article.dateModified,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
    {
      url: new URL('/hizmetler', SITE.url).toString(),
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...services.map((service) => ({
      url: new URL(`/hizmetler/${service.slug}`, SITE.url).toString(),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
  ];
}
