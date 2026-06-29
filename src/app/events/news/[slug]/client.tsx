'use client';
import {
  CATEGORY_COLORS,
  type NewsArticle,
} from '@/features/news/data/news-data';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Tag, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type Props = {
  article: NewsArticle;
  related: NewsArticle[];
  paragraphs: string[];
};

export const NewsArticleClient = ({ article, related, paragraphs }: Props) => {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      {/* Hero image */}
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-brand-text/90 via-brand-text/50 to-black/20" />

        {/* Overlay content */}
        <div className="absolute inset-0 flex flex-col justify-end container px-4 md:px-8 mx-auto pb-10 gap-4 z-10">
          <PageBreadcrumb
            variant="dark"
            items={[
              { label: 'Events' },
              { label: 'News', href: '/events/news' },
              {
                label:
                  article.title.length > 40
                    ? article.title.slice(0, 40) + '…'
                    : article.title,
              },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col gap-3 max-w-3xl"
          >
            <CategoryBadge category={article.category} />
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              {article.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <div className="flex-1 py-14 md:py-20">
        <div className="container px-4 md:px-8 mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Article body */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
              className="lg:col-span-8 space-y-8"
            >
              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-5 text-sm text-brand-text/50 pb-6 border-b border-brand-text/10">
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {article.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {article.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {article.readTime}
                </span>
              </div>

              {/* Body paragraphs */}
              <div className="prose prose-lg max-w-none text-brand-text/75 leading-relaxed space-y-6">
                {paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Back button */}
              <div className="pt-6 border-t border-brand-text/10">
                <Link
                  href="/events/news"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-text/60 hover:text-brand-text transition-colors group"
                >
                  <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  Back to News
                </Link>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.25 }}
              className="lg:col-span-4 space-y-8"
            >
              {/* Share / info card */}
              <div className="rounded-2xl border border-brand-text/10 bg-white/60 p-6 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                  Article Info
                </h3>
                <div className="space-y-3 text-sm text-brand-text/70">
                  <div className="flex justify-between">
                    <span className="text-brand-text/40">Author</span>
                    <span className="font-semibold text-right">
                      {article.author}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-text/40">Published</span>
                    <span className="font-semibold">{article.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-text/40">Category</span>
                    <CategoryBadge category={article.category} />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-text/40">Read Time</span>
                    <span className="font-semibold">{article.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Related articles */}
              {related.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                    Related Articles
                  </h3>
                  <div className="flex flex-col gap-4">
                    {related.map((r) => (
                      <RelatedCard key={r.id} article={r} />
                    ))}
                  </div>
                </div>
              )}
            </motion.aside>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Sub-components ───────────────────────────────────────
const CategoryBadge = ({ category }: { category: NewsArticle['category'] }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${CATEGORY_COLORS[category]}`}
  >
    <Tag className="h-3 w-3" />
    {category}
  </span>
);

const RelatedCard = ({ article }: { article: NewsArticle }) => (
  <Link
    href={`/events/news/${article.slug}`}
    className="group flex flex-col gap-3 p-5 rounded-2xl border border-brand-text/8 bg-white/60 hover:border-brand-text/20 hover:shadow-md transition-all duration-300"
  >
    <div className="relative h-36 rounded-xl overflow-hidden">
      <Image
        src={article.image}
        alt={article.title}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-500"
        sizes="33vw"
      />
    </div>
    <CategoryBadge category={article.category} />
    <h4 className="text-sm font-bold text-brand-text leading-snug line-clamp-2 group-hover:text-brand-text/70 transition-colors">
      {article.title}
    </h4>
    <p className="text-xs text-brand-text/40 flex items-center gap-1.5">
      <Calendar className="h-3 w-3" />
      {article.date}
    </p>
  </Link>
);
