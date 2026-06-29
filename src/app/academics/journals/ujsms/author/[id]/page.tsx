'use client';

import { useState, useMemo, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import { JournalCard, JournalCardProps } from '@/components/JournalCard';
import { motion, AnimatePresence, Variants } from 'framer-motion';

// Dummy data covering multiple journals representing publications by this author
const DUMMY_JOURNALS: JournalCardProps[] = [
  {
    id: 'j1',
    title:
      'Advancements in Sustainable Composite Materials for Urban Infrastructure',
    createdAt: '2023-11-15T00:00:00Z',
    abstract:
      'This paper explores the integration of highly durable, sustainable composite materials into modern urban infrastructure, evaluating their lifecycle impacts and cost-efficiency.',
    downloadUrl: '#', // Real URL would be a PDF endpoint
    externalUrl: 'https://example.com/journal/1',
  },
  {
    id: 'j2',
    title: 'Optimized Manufacturing Processes and Energy Efficiency',
    createdAt: '2024-02-20T00:00:00Z',
    abstract:
      'An analysis of newly developed manufacturing techniques that significantly reduce energy consumption while maintaining high production output.',
    downloadUrl: '#',
    externalUrl: 'https://example.com/journal/2',
  },
  {
    id: 'j3',
    title: 'Theoretical Frameworks for Post-Industrial Material Recovery',
    createdAt: '2024-05-10T00:00:00Z',
    abstract:
      'A comprehensive review of theoretical strategies and practical implementations for recovering and reusing post-industrial waste materials.',
    downloadUrl: '#',
    externalUrl: 'https://example.com/journal/3',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

export default function UjsmsAuthorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredJournals = useMemo(() => {
    if (!searchQuery.trim()) return DUMMY_JOURNALS;
    const query = searchQuery.toLowerCase();
    return DUMMY_JOURNALS.filter(
      (journal) =>
        journal.title.toLowerCase().includes(query) ||
        journal.abstract.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  return (
    <div className="relative min-h-screen bg-brand-bg overflow-hidden selection:bg-[#11B67A]/30">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-[#11B67A]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto py-20 px-4 md:px-8 max-w-5xl relative z-10">
        <motion.div
          initial="hidden"
          animate="show"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-10">
            <Link
              href="/academics/journals/ujsms"
              className="inline-flex items-center gap-2 text-zinc-600 hover:text-[#11B67A] transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to UJSMS Authors</span>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-12 space-y-4">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-transparent bg-clip-text bg-linear-to-r from-zinc-900 to-zinc-600 tracking-tight">
              Author Publications
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 font-light">
              Viewing journals for Author ID:{' '}
              <span className="text-[#11B67A] font-medium">{id}</span>
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mb-12 relative group max-w-xl"
          >
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-zinc-500 group-focus-within:text-[#11B67A] transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 border border-zinc-200/80 rounded-2xl bg-white/60 backdrop-blur-sm text-zinc-900 placeholder-zinc-500 focus:ring-2 focus:ring-[#11B67A]/50 focus:border-[#11B67A] transition-all outline-none shadow-sm"
              placeholder="Search journals by title or abstract..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredJournals.length > 0 ? (
                filteredJournals.map((journal) => (
                  <motion.div
                    key={journal.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      scale: 0.95,
                      transition: { duration: 0.2 },
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  >
                    <JournalCard {...journal} />
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="col-span-full py-16 text-center text-zinc-600 bg-white/40 border border-zinc-200/80 rounded-2xl backdrop-blur-sm"
                >
                  <p className="text-lg font-light">
                    No journals found matching your search criteria.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
