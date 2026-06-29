'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface SectionBannerProps {
  title: string;
  description: string;
  buttonText: string;
  bgColor: string;
  textColor: string;
}

export const SectionBanner = ({
  title,
  description,
  buttonText,
  bgColor,
  textColor,
}: SectionBannerProps) => {
  return (
    <section
      className={`${bgColor} ${textColor} py-20 relative overflow-hidden flex items-center justify-center`}
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        {/* Placeholder for SVG Pattern Background */}
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="pattern"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path d="M0 40L40 0H20L0 20M40 40V20L20 40" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            {title}
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            {description}
          </p>
          <Button
            variant="outline"
            className={`rounded-none px-8 py-6 text-lg border-current hover:bg-black/10 transition-colors`}
          >
            {buttonText}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
