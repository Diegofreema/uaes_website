'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Leaf,
  Cpu,
  Users,
  Laptop,
  GraduationCap,
} from 'lucide-react';

const faculties = [
  {
    id: 1,
    name: 'Environmental Science',
    departmentsCount: 4,
    href: '/academics/faculties/environmental-science',
    icon: Leaf,
    color: 'from-green-400 to-brand-green',
    bgAccent: 'bg-green-500/10',
    borderHover: 'group-hover:border-brand-green/50',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(183,228,199,0.3)]',
  },
  {
    id: 2,
    name: 'Engineering',
    departmentsCount: 5,
    href: '/academics/faculties/engineering',
    icon: Cpu,
    color: 'from-brand-blue to-blue-500',
    bgAccent: 'bg-brand-blue/10',
    borderHover: 'group-hover:border-brand-blue/50',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(173,198,229,0.3)]',
  },
  {
    id: 3,
    name: 'Arts, Management and Social Sciences',
    departmentsCount: 3,
    href: '/academics/faculties/arts-management-social-sciences',
    icon: Users,
    color: 'from-fuchsia-400 to-brand-purple',
    bgAccent: 'bg-brand-purple/10',
    borderHover: 'group-hover:border-brand-purple/50',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(220,211,233,0.3)]',
  },
  {
    id: 4,
    name: 'Science and Computing',
    departmentsCount: 11,
    href: '/academics/faculties/science-computing',
    icon: Laptop,
    color: 'from-amber-400 to-brand-yellow',
    bgAccent: 'bg-brand-yellow/10',
    borderHover: 'group-hover:border-brand-yellow/50',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(241,216,138,0.3)]',
  },
];

export const FacultiesSection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-brand-bg">
      {/* Background Decorators */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden h-full w-full z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-yellow/10 blur-[130px] rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-blue/10 blur-[150px] rounded-full -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container px-4 md:px-6 relative z-10 mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-text/5 border border-brand-text/10 backdrop-blur-md"
          >
            <GraduationCap className="h-4 w-4 text-brand-text mb-0.5" />
            <span className="text-xs font-bold tracking-widest text-brand-text uppercase">
              Academic Excellence
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-brand-text mb-6">
              Our Faculties and <br className="hidden md:block" /> their{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-text/80 to-brand-text">
                Departments
              </span>
            </h2>
            <p className="text-lg md:text-xl text-brand-text/70 leading-relaxed max-w-2xl mx-auto">
              Checkout the list of our faculties, departments and programmes all
              carefully selected, accredited and approved by the Nigeria
              Universities Commission.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 auto-rows-fr">
          {faculties.map((faculty, index) => {
            const Icon = faculty.icon;
            return (
              <motion.div
                key={faculty.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  ease: 'easeOut',
                  delay: index * 0.1,
                }}
                className="h-full"
              >
                <Link href={faculty.href} className="block h-full group">
                  <div
                    className={`relative h-full flex flex-col p-8 rounded-3xl bg-brand-bg border border-brand-text/10 shadow-lg transition-all duration-500 ease-in-out ${faculty.borderHover} ${faculty.glowColor} overflow-hidden`}
                  >
                    {/* Hover internal glow/gradient */}
                    <div className="absolute inset-0 bg-linear-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    {/* Animated corner accent */}
                    <div
                      className={`absolute top-0 right-0 w-32 h-32 bg-linear-to-bl ${faculty.color} opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 rounded-bl-full pointer-events-none`}
                    />

                    {/* Icon Container */}
                    <div
                      className={`relative h-16 w-16 rounded-2xl ${faculty.bgAccent} border border-brand-text/5 flex items-center justify-center mb-8 shrink-0 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 ease-out`}
                    >
                      <Icon className="h-8 w-8 text-brand-text drop-shadow-sm relative z-10" />
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-md bg-current text-brand-text rounded-2xl pointer-events-none" />
                    </div>

                    {/* Content */}
                    <div className="mt-auto space-y-4 relative z-10 flex-1 flex flex-col justify-end">
                      <h3 className="text-2xl font-bold tracking-tight text-brand-text group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-brand-text group-hover:to-brand-text/60 transition-colors duration-300">
                        {faculty.name}
                      </h3>

                      <div className="flex items-center justify-between mt-auto pt-4 relative">
                        {/* subtle divider */}
                        <div className="absolute top-0 left-0 w-full h-px bg-brand-text/10 group-hover:bg-brand-text/20 transition-colors duration-300" />

                        <div className="flex items-center space-x-2">
                          <span className="flex h-1.5 w-1.5 rounded-full bg-brand-text/40 group-hover:bg-brand-text/80 group-hover:animate-pulse" />
                          <span className="text-sm font-semibold text-brand-text/70 group-hover:text-brand-text/90 transition-colors duration-300">
                            {faculty.departmentsCount} Departments
                          </span>
                        </div>

                        <div className="h-8 w-8 rounded-full bg-brand-text/5 flex items-center justify-center group-hover:bg-brand-text group-hover:text-brand-bg transition-colors duration-300">
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
