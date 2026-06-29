'use client';

import Link from 'next/link';
import { Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface FloatingAboutButtonProps {
  href: string;
}

export function FloatingAboutButton({ href }: FloatingAboutButtonProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link href={href}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          className="flex items-center justify-center gap-2 bg-[#11B67A]/90 hover:bg-[#11B67A] backdrop-blur-md text-white px-5 py-3 rounded-full shadow-[0_0_20px_rgba(17,182,122,0.4)] hover:shadow-[0_0_30px_rgba(17,182,122,0.7)] border border-[#11B67A]/50 transition-all focus:outline-none focus:ring-2 focus:ring-[#11B67A] focus:ring-offset-2 focus:ring-offset-white"
          aria-label="About this journal"
        >
          <Info className="w-5 h-5 drop-shadow-sm" />
          <span className="font-medium tracking-wide hidden sm:inline drop-shadow-sm">
            About Journal
          </span>
        </motion.button>
      </Link>
    </div>
  );
}
