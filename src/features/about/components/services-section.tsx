'use client';

import { motion } from 'framer-motion';
import { SectionContainer } from '@/features/shared/components/section-container';

const services = [
  {
    title: 'Student Services',
    description:
      'We provide support to students in their transition from elementary school, throughout the secondary school years and to college, university or the workplace. We have workers, who support students in making appropriate course selections and providing information on graduation requirements, post-secondary planning, and career opportunities.',
    color: 'bg-brand-banner-purple/20',
  },
  {
    title: 'Library Information Centre',
    description:
      'The focus of the Library Information Centre at St. Ignatius College School is to encourage our students to become information literate and lifelong learners. The library is fully automated and secure. Students and staff are encouraged to use the library for academic purposes. The focus of the library information centre is to teach students to research efficiently and effectively.',
    color: 'bg-brand-banner-blue/20',
  },
  {
    title: 'Resource Department',
    description:
      'At St. Ignatius College School, students who need additional academic support can access the services of the Resource Department, which assists students in variety of ways: working with students within a classroom, providing a place to write tests and exams in a smaller setting, offering the Learning Strategies course, and developing students’ reading levels.',
    color: 'bg-brand-banner-green/20',
  },
  {
    title: 'Enriched/ Gifted Program',
    description:
      'The program is open to any student who wishes to participate in the many activities offered. These include Encounters With Canada, U of T Mentorship Program, Student UN Conferences, Canadian Club Luncheons and others. Gifted students assist in running the different school-wide initiatives.',
    color: 'bg-brand-banner-yellow/20',
  },
];

export const ServicesSection = () => {
  return (
    <SectionContainer className="bg-brand-background">
      <div className="max-w-4xl mx-auto mb-16 text-center">
        <motion.h2
          className="font-serif text-4xl md:text-5xl font-bold text-brand-text mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Individual Attention For Every Student
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {services.map((service, idx) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className={`p-8 rounded-2xl ${service.color} flex flex-col justify-center h-full hover:-translate-y-2 transition-transform duration-300`}
          >
            <h3 className="font-serif text-2xl font-bold text-brand-text mb-4">
              {service.title}
            </h3>
            <p className="text-brand-text/80 leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  );
};
