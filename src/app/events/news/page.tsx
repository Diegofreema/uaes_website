'use client';

import {
  CATEGORIES,
  NEWS,
  type NewsCategory,
} from '@/features/news/data/news-data';
import { FeaturedCard, NewsCard } from '@/features/news/news-card';
import { Footer } from '@/features/shared/components/footer';
import { Header } from '@/features/shared/components/header';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

// ─── Page ────────────────────────────────────────────────
export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('All');

  const featured = NEWS.find((n) => n.featured)!;
  const filtered = NEWS.filter(
    (n) =>
      !n.featured &&
      (activeCategory === 'All' || n.category === activeCategory),
  );

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-yellow/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[{ label: 'Events' }, { label: 'News' }]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
              Latest{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-yellow to-brand-green">
                News
              </span>
            </h1>
            <p className="mt-6 text-lg text-white/60 leading-relaxed max-w-2xl">
              Stay updated with the latest happenings, research breakthroughs,
              events, and more from UAES.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-16 md:py-24">
        <div className="container px-4 md:px-8 mx-auto max-w-7xl space-y-14">
          <FeaturedCard article={featured} />

          {/* Category filter */}
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all duration-200 cursor-pointer
                  ${
                    activeCategory === cat
                      ? 'bg-brand-text text-white border-brand-text shadow-md'
                      : 'bg-white/60 text-brand-text/60 border-brand-text/10 hover:border-brand-text/30 hover:text-brand-text'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((article, i) => (
                <NewsCard key={article.id} article={article} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
