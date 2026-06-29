'use client';

import { motion } from 'framer-motion';
import { SectionContainer } from '@/features/shared/components/section-container';

export const DiscoverSection = () => {
  return (
    <SectionContainer className="bg-brand-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-text mb-6">
            Discover St. Ignatius College School
          </h2>
        </motion.div>

        <div className="space-y-8 text-lg text-brand-text/80 leading-relaxed">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            The school is organized on a two-semester system and courses are
            offered at the Academic, Applied, Locally Developed, and
            Pre-Advanced Placement levels in grades 9 and 10, and at the
            University, College, Workplace, and Advanced Placement levels in
            grades 11 and 12.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Our school is a certified Eco-School at the Silver Level. Our
            community shows an ongoing commitment to the well-being of our
            environment through a comprehensive recycling and education program.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            The success of our co-op program is enhanced by the resources
            accessible to us in our immediate community. Our students benefit
            from a rich variety of work experiences due to our proximity to the
            Bay Street business district, Queen’s Park, Toronto hospitals,
            theatres, universities, colleges, museums, art galleries and many
            others.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Our location provides our students and teachers with unique
            opportunities. Being in the heart of Toronto and next door to the
            University of Toronto, the Royal Ontario Museum, and the Ontario
            Legislature, among others, allows teachers to enrich the curriculum.
            St. Ignatius College School is a diverse and progressive community
            where every attempt is made to meet the needs of all students.
          </motion.p>
        </div>
      </div>
    </SectionContainer>
  );
};
