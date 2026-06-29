import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { CATEGORY_COLORS, NewsArticle } from './data/news-data';

// ─── Sub-components ──────────────────────────────────────
const CategoryBadge = ({ category }: { category: NewsArticle['category'] }) => (
  <span
    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest border ${CATEGORY_COLORS[category]}`}
  >
    <Tag className="h-2.5 w-2.5" />
    {category}
  </span>
);
export const NewsCard = ({
  article,
  index,
}: {
  article: NewsArticle;
  index: number;
}) => (
  <motion.article
    layout
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.97 }}
    transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.07 }}
    className="group flex flex-col rounded-2xl overflow-hidden border border-brand-text/8 bg-white/70 shadow-sm hover:shadow-lg hover:border-brand-text/20 transition-all duration-400"
  >
    <div className="relative h-48 overflow-hidden">
      <Image
        src={article.image}
        alt={article.title}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-600"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
    </div>
    <div className="flex flex-col flex-1 p-6 gap-3">
      <CategoryBadge category={article.category} />
      <h3 className="text-lg font-black tracking-tight text-brand-text leading-snug group-hover:text-brand-text/80 transition-colors line-clamp-2">
        {article.title}
      </h3>
      <p className="text-brand-text/60 text-sm leading-relaxed line-clamp-3 flex-1">
        {article.excerpt}
      </p>
      <div className="flex items-center justify-between pt-3 border-t border-brand-text/8 mt-2">
        <div className="flex items-center gap-3 text-xs text-brand-text/40 font-medium">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {article.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {article.readTime}
          </span>
        </div>
        <Link
          href={`/events/news/${article.slug}`}
          className="flex items-center gap-1 text-xs font-bold text-brand-text/60 hover:text-brand-text transition-colors group/link"
        >
          Read{' '}
          <ArrowRight className="h-3 w-3 group-hover/link:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  </motion.article>
);

export const FeaturedCard = ({ article }: { article: NewsArticle }) => (
  <motion.article
    initial={{ opacity: 0, y: 32 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease: 'easeOut' }}
    className="group relative grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-brand-text/10 bg-white/70 shadow-xl hover:shadow-2xl transition-shadow duration-500"
  >
    <div className="relative h-64 lg:h-full min-h-64 overflow-hidden">
      <Image
        src={article.image}
        alt={article.title}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-700"
        sizes="(max-width: 1024px) 100vw, 50vw"
        priority
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent lg:bg-linear-to-r" />
      <div className="absolute top-4 left-4">
        <span className="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-brand-text text-white shadow">
          Featured
        </span>
      </div>
    </div>
    <div className="p-8 md:p-10 flex flex-col justify-center gap-5">
      <CategoryBadge category={article.category} />
      <h2 className="text-2xl md:text-3xl font-black tracking-tight text-brand-text leading-snug group-hover:text-brand-text/80 transition-colors">
        {article.title}
      </h2>
      <p className="text-brand-text/65 leading-relaxed">{article.excerpt}</p>
      <div className="flex items-center gap-4 text-xs text-brand-text/40 font-medium">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {article.date}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          {article.readTime}
        </span>
      </div>
      <Link
        href={`/events/news/${article.slug}`}
        className="inline-flex items-center gap-2 text-sm font-bold text-brand-text group/btn hover:gap-3 transition-all duration-200"
      >
        Read Full Story
        <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
      </Link>
    </div>
  </motion.article>
);
