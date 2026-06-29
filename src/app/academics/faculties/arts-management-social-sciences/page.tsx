'use client';

import { motion } from 'framer-motion';
import { Landmark, CheckCircle, Library } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

// Note: Stated as 10 departments in the brief, but 'Marketing' was listed twice.
// Rendering the unique 9 to avoid duplicates, plus keeping the exact text provided.
const DEPARTMENTS = [
  'Peace Studies & Conflict Resolution',
  'Criminology & Security Studies',
  'Psychology',
  'Taxation',
  'Business Administration',
  'Marketing',
  'Cooperate & Rural Development',
  'Entrepreneurship',
  'Accounting',
];

export default function ArtsManagementSocialSciencesFacultyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-orange-500/10 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-brand-yellow/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[
              { label: 'Academics' },
              { label: 'Faculties' },
              { label: 'Arts, Management & Social Sciences' },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-4xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/30">
              <Landmark className="h-3.5 w-3.5 text-orange-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
                Faculty Profile
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Faculty of{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-brand-yellow">
                Arts, Management &amp; Social Sciences
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
              Fostering leadership, analytical thinking, and a deeper
              understanding of human society and commerce.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-16 md:py-24">
        <div className="container px-4 md:px-8 mx-auto max-w-5xl space-y-16">
          {/* Intro Section */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-text/10 bg-white shadow-xl overflow-hidden"
          >
            <div className="grid md:grid-cols-5 gap-0">
              <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-2xl font-black tracking-tight text-brand-text mb-6">
                  About the Faculty
                </h2>
                <div className="space-y-4 text-brand-text/70 leading-relaxed font-medium">
                  <p>
                    The Faculty of Arts, Management and Social Sciences
                    departments are handled by professionals with years of
                    experience. The University of Agriculture and Environmental
                    Sciences, Umuagwo currently offers B.Sc/B.A in Arts,
                    Management and Social Sciences which is a 4-year study
                    program with hands-on experience.
                  </p>
                </div>
              </div>
              <div className="md:col-span-2 bg-brand-text text-white p-8 md:p-12 flex flex-col justify-center">
                <Library className="h-10 w-10 text-orange-400 mb-6" />
                <h2 className="text-xl font-black tracking-tight mb-6">
                  Departments
                </h2>
                <ul className="space-y-3">
                  {DEPARTMENTS.map((dept, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="h-4 w-4 mt-0.5 text-orange-400 shrink-0" />
                      <span className="text-white/80 font-medium leading-tight">
                        {dept}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
