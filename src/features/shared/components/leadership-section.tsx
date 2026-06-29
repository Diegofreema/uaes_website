'use client';

import { motion } from 'framer-motion';
import { SectionContainer } from '@/features/shared/components/section-container';

const leaders = [
  { name: 'Anna Patejczuk', role: 'Principal' },
  { name: 'Kevin Morrison', role: 'Superintendent' },
  { name: 'Jack Dixon', role: 'Trustee' },
  { name: 'German Morales', role: 'Vice Principal' },
  { name: 'Anna Demchenko', role: 'Vice Principal' },
];

export const LeadershipSection = () => {
  return (
    <SectionContainer>
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-text mb-4">
          Our Leadership
        </h2>
        <p className="text-lg text-brand-text/70">
          Dedicated professionals guiding our school forward.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {leaders.map((leader, idx) => (
          <motion.div
            key={leader.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="text-center"
          >
            <div className="w-48 h-48 mx-auto bg-brand-text/10 rounded-full mb-6 overflow-hidden">
              {/* Profile Picture Placeholder */}
            </div>
            <h3 className="font-serif text-2xl font-bold text-brand-text mb-2">
              {leader.name}
            </h3>
            <p className="text-brand-text/70 text-lg uppercase tracking-wide text-sm font-semibold">
              {leader.role}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  );
};
