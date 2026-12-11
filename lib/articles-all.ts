import type { Article } from './articles';

import { articles as baseArticles } from './articles';

import { extraArticles } from './articles-extra';

export const articles: Article[] = [...baseArticles, ...extraArticles];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
