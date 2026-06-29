'use client';

import { FloatingAboutButton } from '@/components/FloatingAboutButton';
import { AuthorCard } from '@/components/AuthorCard';
import { motion, Variants } from 'framer-motion';

export default function UjsmsJournalPage() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 300, damping: 24 },
    },
  };

  return (
    <div className="relative min-h-screen bg-brand-bg overflow-hidden selection:bg-[#11B67A]/30">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-[#11B67A]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto py-24 px-4 md:px-8 relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto space-y-16"
        >
          <motion.div variants={item} className="text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-linear-to-r from-zinc-900 via-zinc-800 to-zinc-600 tracking-tight pb-2">
              UJSMS Journal
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 leading-relaxed max-w-2xl mx-auto font-light">
              Welcome to the University Journal of Science and Management
              Studies collection. Discover groundbreaking research from our
              featured authors.
            </p>
          </motion.div>

          <motion.div variants={item} className="space-y-8">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl md:text-3xl font-bold font-serif text-zinc-900 tracking-wide">
                Featured Authors
              </h2>
              <div className="h-px flex-1 bg-linear-to-r from-zinc-300 to-transparent" />
            </div>

            <div className="grid grid-cols-1 gap-6">
              <motion.div variants={item}>
                <AuthorCard
                  name="Dr. Jane Doe"
                  role="Senior Researcher"
                  bio="Expert in sustainable materials and advanced manufacturing processes with over 15 years of industry experience."
                  href="/academics/journals/ujsms/author/1"
                />
              </motion.div>
              <motion.div variants={item}>
                <AuthorCard
                  name="Prof. John Smith"
                  role="Lead Scientist"
                  bio="Specializes in renewable energy systems and their integration into modern electrical grids."
                  href="/academics/journals/ujsms/author/2"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <FloatingAboutButton href="/academics/journals/ujsms/about" />
    </div>
  );
}
