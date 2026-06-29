'use client';

import { Download, ExternalLink, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export interface JournalCardProps {
  id: string;
  title: string;
  createdAt: string;
  abstract: string;
  downloadUrl: string;
  externalUrl: string;
}

export function JournalCard({
  title,
  createdAt,
  abstract,
  downloadUrl,
  externalUrl,
}: JournalCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group bg-white/60 backdrop-blur-xl border border-zinc-200/60 rounded-xl p-6 transition-all hover:shadow-[0_10px_40px_-10px_rgba(17,182,122,0.2)] hover:border-[#11B67A]/40 flex flex-col h-full relative overflow-hidden"
    >
      {/* Subtle top glare effect */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-zinc-300/50 to-transparent group-hover:via-[#11B67A]/50 transition-colors duration-500" />

      <div className="flex-1 space-y-5 z-10">
        <h3 className="text-xl md:text-2xl font-bold font-serif text-zinc-900 leading-tight transition-colors">
          {title}
        </h3>

        <div className="flex items-center text-xs text-[#11B67A] font-mono tracking-widest uppercase gap-2 bg-[#11B67A]/10 w-fit px-3 py-1 rounded-full border border-[#11B67A]/20">
          <Calendar className="w-3.5 h-3.5" />
          <time dateTime={createdAt}>
            {new Date(createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: '2-digit',
            })}
          </time>
        </div>

        <p className="text-zinc-600 line-clamp-4 text-sm leading-relaxed font-light">
          {abstract}
        </p>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 pt-6 border-t border-zinc-200/80 relative z-10">
        <motion.a
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href={downloadUrl}
          download
          className="flex-1 flex items-center justify-center gap-2 bg-[#11B67A]/90 hover:bg-[#11B67A] text-white px-4 py-2.5 rounded-lg font-medium transition-colors text-sm shadow-[0_4px_15px_-3px_rgba(17,182,122,0.4)] border border-[#11B67A]/50"
        >
          <Download className="w-4 h-4 drop-shadow-sm" />
          <span>Download PDF</span>
        </motion.a>

        <motion.a
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-zinc-100/80 hover:bg-zinc-200/80 backdrop-blur-sm text-zinc-700 px-4 py-2.5 rounded-lg font-medium transition-colors text-sm border border-zinc-200 hover:border-[#11B67A]/50 shadow-inner"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Read More</span>
        </motion.a>
      </div>

      {/* Decorative corner accent */}
      <div className="absolute bottom-0 right-0 w-16 h-16 bg-linear-to-tl from-[#11B67A]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-br-xl" />
    </motion.div>
  );
}
