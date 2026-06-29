'use client';

import { motion } from 'framer-motion';
import { SectionContainer } from '@/features/shared/components/section-container';
import Link from 'next/link';

const newsItems = [
  {
    title: 'PA Day for Elementary and Secondary Schools',
    date: 'Sep 22, 2023',
    category: 'News',
  },
  {
    title: 'Welcome Back Students!',
    date: 'Sep 05, 2023',
    category: 'Events',
  },
  {
    title: 'Fall Extracurricular Signups',
    date: 'Sep 10, 2023',
    category: 'Announcements',
  },
];

export const NewsGrid = () => {
  return (
    <SectionContainer>
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-text mb-4">
            Stay Informed and Engaged
          </h2>
          <p className="text-lg text-brand-text/70">
            Latest news and events from our community.
          </p>
        </div>
        <Link
          href="/events/news"
          className="text-brand-text font-bold  underline hover:text-brand-text/80 transition-colors"
        >
          View All News
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {newsItems.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="h-48 bg-brand-text/5 mb-6 overflow-hidden relative">
              {/* Image Placeholder */}
              <div className="absolute inset-0 bg-brand-text/10 group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="flex items-center gap-3 text-sm text-brand-text/60 mb-3 font-semibold uppercase tracking-wider">
              <span>{item.category}</span>
              <span>&bull;</span>
              <span>{item.date}</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-brand-text group-hover:text-brand-text/80 transition-colors">
              {item.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  );
};
