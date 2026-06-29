'use client';

import { Footer } from '@/features/shared/components/footer';
import { Header } from '@/features/shared/components/header';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';
import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, Target } from 'lucide-react';
import Image from 'next/image';

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' as const, delay: i * 0.12 },
  }),
};

const pillars = [
  {
    icon: Lightbulb,
    label: 'Vision',
    text: 'To become a leader in the discovery, dissemination and application of new knowledge in areas of Agriculture and Environmental Sciences for the development of self and of society.',
    accent: 'bg-brand-green/10 border-brand-green/20 text-green-600',
  },
  {
    icon: Target,
    label: 'Mission',
    text: 'To provide excellent and conducive environment for teaching, learning, research, and service that shall be renowned, distinguished and attractive nationally and internationally.',
    accent: 'bg-brand-blue/10 border-brand-blue/20 text-blue-600',
  },
];

export default function HistoryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-white/3 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>

        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[{ label: 'About' }, { label: 'Our History' }]}
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-yellow to-brand-green">
                History
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl">
              The story of how the University of Agriculture and Environmental
              Sciences came to be — from vision to reality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-6xl space-y-20 md:space-y-28">
          {/* Section 1 — Founding History */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={cardVariants}
              className="space-y-6 order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-text/5 border border-brand-text/10">
                <BookOpen className="h-3.5 w-3.5 text-brand-text/60" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-text/60">
                  Founding Story
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-brand-text">
                University of Agriculture and Environmental Sciences Umuagwo
              </h2>

              <div className="space-y-5 text-brand-text/70 text-lg leading-relaxed">
                <p>
                  The University of Agriculture and Environmental Sciences was
                  initially planned to take-off at the premises of Imo State
                  Polytechnic Umuagwo (with the main campus to be at the
                  Aboh/Okpala former proposed campus of the Old Imo State
                  University) according to the establishment law No. 4 of 2019
                  as gazetted.
                </p>
                <p>
                  However, this plan was reversed by Government following total
                  rejection of this arrangement by the academic staff of the
                  Polytechnic that coopted host communities, which was evident
                  in the violent demonstration that disrupted activities in the
                  Umuagwo campus of the Polytechnic for several weeks. During
                  the same period, the earlier proposed Aboh/Okpala main campus
                  was given tremendous facelift and the University of
                  Agriculture and Environmental Sciences was billed to take off
                  at Aboh/Okpala.
                </p>
                <p className="font-medium text-brand-text">
                  The government of Imo State led by H.E, Hope Uzodimma (CRF)
                  after resolving all existing issues, has moved the main campus
                  back to Umuagwo.
                </p>
              </div>
            </motion.div>

            <motion.div
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={cardVariants}
              className="order-1 lg:order-2"
            >
              <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="/history-1.jpg"
                  alt="UAES Campus"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-linear-to-r from-transparent via-brand-text/10 to-transparent" />

          {/* Section 2 — About UAES */}
          <div>
            <motion.div
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={cardVariants}
              className="max-w-3xl mb-12"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-text/5 border border-brand-text/10 mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-text/60">
                  About UAES
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-brand-text mb-6">
                About UAES
              </h2>
              <p className="text-lg text-brand-text/70 leading-relaxed">
                The University of Agriculture and Environmental Sciences (UAES)
                Umuagwo, is a public University established by the act of Imo
                State Parliament Law No. 4 of 2019. The establishment of this
                University was a direct response of the Government of Imo State
                to the burning need for more credible tertiary Institutions
                needed to address the yearnings of the teeming youths of Imo
                State and the broader South-Eastern Nigeria desiring for
                qualitative third level education.
              </p>
            </motion.div>

            {/* Vision / Mission / Motto cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              {pillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.label}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                    variants={cardVariants}
                    className={`relative rounded-2xl border p-7 bg-white/60 backdrop-blur-sm shadow-sm overflow-hidden group hover:shadow-md transition-shadow duration-300`}
                  >
                    <div
                      className={`h-11 w-11 rounded-xl ${pillar.accent.split(' ')[0]} border ${pillar.accent.split(' ')[1]} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-400`}
                    >
                      <Icon
                        className={`h-5 w-5 ${pillar.accent.split(' ')[2]}`}
                      />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-2">
                      {pillar.label}
                    </p>
                    <p className="text-brand-text/80 leading-relaxed font-medium text-base">
                      &ldquo;{pillar.text}&rdquo;
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* 3 image placeholders */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['University View', 'Academic Life', 'Campus Events'].map(
                (label, i) => (
                  <motion.div
                    key={label}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-40px' }}
                    variants={cardVariants}
                  >
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-md">
                      <Image
                        src={['/admin.jpg', '/admin-01.jpg', '/gate.jpg'][i]}
                        alt={label}
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  </motion.div>
                ),
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
