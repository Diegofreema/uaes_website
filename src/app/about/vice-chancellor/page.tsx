'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Award, BookOpen, GraduationCap, Quote } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

const credentials = [
  'B.Agric. (Hons)',
  'MSc.',
  'PhD (Nig)',
  'L.L.B.',
  'B.L.',
  'Dip. in SMEs',
  'FNAAE',
  'FFAMAN',
  'FASN',
  'EMF',
];

export default function ViceChancellorPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-green/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>

        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[{ label: 'About' }, { label: 'Vice Chancellor' }]}
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
              Office of the{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-green to-brand-yellow">
                Vice Chancellor
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl">
              Leadership at the helm of academic excellence, innovation, and
              service at UAES.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-6xl space-y-16 md:space-y-24">
          {/* Profile Section */}
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            {/* Photo column */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="lg:col-span-2"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group aspect-4/5">
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent z-10" />
                <Image
                  src="/vice-chanceller.jpg"
                  alt="Prof. Christopher C. Eze, JP."
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  priority
                />
                {/* Name overlay */}
                <div className="absolute bottom-0 left-0 w-full p-6 z-20">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-brand-yellow mb-2">
                    Ag. Vice Chancellor
                  </p>
                  <h2 className="text-xl md:text-2xl font-black text-white leading-tight">
                    PROF. CHRISTOPHER C. EZE, JP.
                  </h2>
                  <div className="h-0.5 w-10 bg-brand-green rounded-full mt-3" />
                </div>
              </div>

              {/* Credentials pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {credentials.map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-text/5 border border-brand-text/10 text-brand-text/70"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Text column */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
              className="lg:col-span-3 space-y-8"
            >
              {/* Welcome badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-text/5 border border-brand-text/10">
                <GraduationCap className="h-3.5 w-3.5 text-brand-text/60" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-text/60">
                  Welcome Address
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Welcome To
                </p>
                <h3 className="text-3xl md:text-4xl font-black tracking-tight text-brand-text">
                  UAES, UMUAGWO
                </h3>
              </div>

              {/* Divider */}
              <div className="h-px w-16 bg-linear-to-r from-brand-green to-brand-yellow rounded-full" />

              {/* Quote highlight */}
              <div className="relative pl-5 border-l-2 border-brand-green/40">
                <Quote className="absolute -top-1 -left-3 h-5 w-5 text-brand-green/30" />
                <p className="text-lg text-brand-text/70 italic leading-relaxed">
                  It is with great pleasure that I welcome you to the University
                  of Agriculture and Environmental Sciences (UAES).
                </p>
              </div>

              <div className="space-y-5 text-brand-text/75 text-lg leading-relaxed">
                <p>
                  Established in 2019 with the vision of advancing learning and
                  academic excellence, UAES has been steadfast in its mission to
                  become a citadel of learning — a community distinguished by
                  excellence in teaching, research, and service to humanity, as
                  well as a catalyst and agent for development.
                </p>
                <p>
                  Upon my resumption as the Acting Vice-Chancellor of this
                  esteemed institution, I introduced a unique innovation aligned
                  with the university&apos;s mandate. I have instructed every
                  staff member and student to donate, plant, and nurture a
                  fruit-bearing tree to green the university and create a
                  sustainable environment.
                </p>
                <p>
                  Our collective commitment to transforming our nation must be
                  encouraged; therefore, I invite everyone interested in the
                  transformation that UAES is championing to join us in
                  fostering sustainability in knowledge, practice, and
                  leadership.
                </p>
              </div>

              {/* Signature block */}
              <div className="pt-4 flex items-start gap-4 border-t border-brand-text/8">
                <div className="h-12 w-12 rounded-2xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center shrink-0">
                  <Award className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-black text-brand-text text-lg tracking-tight">
                    PROF. CHRISTOPHER C. EZE, JP.
                  </p>
                  <p className="text-sm text-brand-text/50 mt-0.5">
                    Acting Vice Chancellor, UAES Umuagwo
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Responsibilities section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative rounded-3xl border border-brand-text/10 bg-white/60 p-8 md:p-12 overflow-hidden shadow-md"
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-brand-yellow/5 blur-3xl pointer-events-none -translate-y-1/3 translate-x-1/3" />
            <div className="flex items-center gap-3 mb-6">
              <div className="h-11 w-11 rounded-xl bg-brand-text/5 border border-brand-text/10 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-brand-text/60" />
              </div>
              <h3 className="text-2xl font-black tracking-tight text-brand-text">
                Role of the Vice Chancellor
              </h3>
            </div>
            <p className="text-brand-text/70 text-lg leading-relaxed">
              The Vice Chancellor is the chief academic and administrative
              officer of the university, responsible for providing leadership
              and direction to the university community in line with its mandate
              of knowledge, innovation, and excellence. The office is central to
              policy formulation, academic development, and the overall
              governance of UAES.
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
