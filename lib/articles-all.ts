import type { Article } from './articles';
import { articles as baseArticles } from './articles';
import { extraArticles } from './articles-extra';

// Keep the primary article records authoritative and add only genuinely new slugs.
const articleMap = new Map<string, Article>();

for (const article of [...baseArticles, ...extraArticles]) {
  if (!articleMap.has(article.slug)) articleMap.set(article.slug, article);
}

export const articles: Article[] = [...articleMap.values()];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
