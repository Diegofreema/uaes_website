import { NEWS } from '@/features/news/data/news-data';
import { notFound } from 'next/navigation';
import { NewsArticleClient } from './client';

type Props = { params: Promise<{ slug: string }> };

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = NEWS.find((n) => n.slug === slug);
  if (!article) notFound();

  const related = NEWS.filter(
    (n) => n.slug !== slug && n.category === article.category,
  ).slice(0, 3);
  const paragraphs = article.body.split('\n\n').filter(Boolean);

  return (
    <NewsArticleClient
      article={article}
      related={related}
      paragraphs={paragraphs}
    />
  );
}
