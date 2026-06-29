'use client';

import { motion } from 'framer-motion';
import { SectionContainer } from '@/features/shared/components/section-container';

const needs = [
  {
    title: 'Spiritual Life',
    description:
      'The Chaplains of the Toronto Catholic District School Board strive to live an active Christian faith which embodies the theological virtues of faith, hope and charity. This vocation calls us to work as witnesses to the gospel values of justice, peace, reconciliation and compassion. We encourage students and staff on their faith journey.',
    color: 'bg-brand-banner-blue/20',
    borderColor: 'border-brand-banner-blue/30',
  },
  {
    title: 'A Well-Rounded Education',
    description:
      'At St. Ignatius College School, students are encouraged to combine their academic curriculum with extra-curricular activities. The staff at St. Ignatius College offer a wide range of after-school activities and students are strongly encouraged to choose an activity which meets their talents and interests.',
    color: 'bg-brand-banner-yellow/20',
    borderColor: 'border-brand-banner-yellow/30',
  },
  {
    title: 'Success For All',
    description:
      'In order to ensure that all students have opportunities to meet with academic success, St. Ignatius College School offers a Credit Recovery program, targeting students who have not accumulated the expected number of credits for their year.',
    color: 'bg-brand-banner-green/20',
    borderColor: 'border-brand-banner-green/30',
  },
];

export const NeedsSection = () => {
  return (
    <SectionContainer className="bg-white">
      <div className="text-center mb-16">
        <motion.h2
          className="font-serif text-4xl md:text-5xl font-bold text-brand-text mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          How We Meet The Needs of Students
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {needs.map((need, idx) => (
          <motion.div
            key={need.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className={`p-8 rounded-2xl ${need.color} border ${need.borderColor} hover:shadow-lg transition-shadow duration-300`}
          >
            <h3 className="font-serif text-2xl font-bold text-brand-text mb-4">
              {need.title}
            </h3>
            <p className="text-brand-text/80 leading-relaxed">
              {need.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  );
};
