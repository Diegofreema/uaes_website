'use client';

import { motion } from 'framer-motion';
import { SectionContainer } from '@/features/shared/components/section-container';

export const ServicesSection = () => {
  return (
    <SectionContainer className="bg-brand-text/5">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-text mb-4">
          Student Services
        </h2>
        <p className="text-lg text-brand-text/70">
          Comprehensive support for every student.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {['Academic Counselling', 'Personal Counselling', 'Resources'].map(
          (service, idx) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative h-80 overflow-hidden bg-brand-text/10"
            >
              {/* Image Placeholder */}
              <div className="absolute inset-0 bg-brand-text/20 group-hover:bg-brand-text/30 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <h3 className="text-2xl font-serif text-white opacity-90 group-hover:opacity-100 transition-opacity font-bold">
                  {service}
                </h3>
              </div>
              {/* Outline hover effect */}
              <div className="absolute inset-4 border border-white/0 group-hover:border-white/50 transition-colors" />
            </motion.div>
          ),
        )}
      </div>
    </SectionContainer>
  );
};
