'use client';

import { motion } from 'framer-motion';
import { BookMarked, ArrowRight, Info, AlertTriangle } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

const STEPS = [
  'Log in to your student account using your username and password.',
  'Navigate to your left panel and click on "Course Registration".',
  'All your courses for the semester will have been pre-selected automatically. Simply add any carryovers (if applicable) and click submit.',
  'After submission, print your course registration form — this is your gateway into the exam halls.',
];

const PORTAL_URL = 'https://portal.uaes.edu.ng/';

export default function CourseRegistrationPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-brand-blue/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[
              { label: 'Academics' },
              { label: 'Useful Links' },
              { label: 'Course Registration' },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20">
              <BookMarked className="h-3.5 w-3.5 text-brand-blue" />
              <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                Student Portal
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Online Course{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-blue to-brand-green">
                Registration
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
              Register your semester courses on the UAES Student Information
              Management System — a mandatory requirement for exam admission.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-3xl space-y-10">
          {/* Why it matters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
            className="flex gap-4 rounded-2xl border border-brand-text/10 bg-white/70 p-7"
          >
            <Info className="h-5 w-5 text-brand-blue shrink-0 mt-0.5" />
            <p className="text-brand-text/70 text-sm leading-relaxed">
              Students are required to register all their courses for the
              semester on the UAES Student Information Management System. This
              forms the basis for admission into exam halls — every student must
              present their course registration form before being admitted into
              any exam hall.
            </p>
          </motion.div>

          {/* Warning */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.2 }}
            className="flex gap-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-6"
          >
            <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-amber-800/80 text-sm leading-relaxed font-medium">
              Course registration is{' '}
              <span className="font-black text-amber-900">mandatory</span>. You
              will not be allowed into the exam hall without a printed course
              registration form.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="space-y-5">
            <h2 className="text-2xl font-black tracking-tight text-brand-text">
              Steps to Register Online Courses
            </h2>
            <div className="space-y-3">
              {STEPS.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{
                    duration: 0.45,
                    ease: 'easeOut',
                    delay: i * 0.1,
                  }}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-brand-text/8 bg-white/70 hover:border-brand-text/20 hover:shadow-md transition-all duration-300"
                >
                  <span className="h-8 w-8 rounded-xl bg-brand-text flex items-center justify-center text-sm font-black text-white shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-brand-text/75 leading-relaxed pt-0.5 text-sm">
                    {step}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative rounded-3xl bg-brand-text text-white p-10 overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-2">
              <BookMarked className="h-9 w-9 text-brand-blue" />
              <h3 className="text-2xl font-black leading-snug">
                Ready to register your courses?
              </h3>
              <p className="text-white/55 text-sm">
                Log in to your student account and register your semester
                courses now.
              </p>
            </div>
            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 rounded-full bg-brand-blue text-white px-7 py-3.5 text-sm font-black hover:bg-brand-blue/90 transition-colors duration-200 shadow-xl shrink-0 group"
            >
              Visit the UAES Portal
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
