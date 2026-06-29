'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Eye, Target, Sparkles } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

const pillars = [
  {
    icon: Eye,
    label: 'Vision',
    text: 'To become a leader in the discovery, dissemination and application of new knowledge in areas of Agriculture and Environmental Sciences for the development of self and of society.',
    iconBg: 'bg-brand-green/10',
    border: 'border-brand-green/20',
    iconColor: 'text-green-600',
  },
  {
    icon: Target,
    label: 'Mission',
    text: 'To provide excellent and conducive environment for teaching, learning, research, and service that shall be renowned, distinguished and attractive nationally and internationally.',
    iconBg: 'bg-brand-blue/10',
    border: 'border-brand-blue/20',
    iconColor: 'text-blue-600',
  },
  {
    icon: Sparkles,
    label: 'Donate, Plant & Nurture',
    text: 'UAES, a unique innovation with mandate to improve knowledge and create a sustainable agricultural practice in Imo State and Nigeria in General. The Ag. Vice Chancellor who is an Agricultural Economist on resumption initiated the above slogan which has since become a lingo for staff and students, as all are mandated to donate, plant and nurture a fruit bearing tree within the University community.',
    iconBg: 'bg-brand-yellow/15',
    border: 'border-brand-yellow/25',
    iconColor: 'text-amber-600',
  },
];

export default function TourPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-blue/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>

        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[{ label: 'About' }, { label: 'Take a Tour' }]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
              Take a{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-blue to-brand-green">
                Tour
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl">
              Explore the University of Agriculture and Environmental Sciences —
              our campus, our community, our mission.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-5xl space-y-16 md:space-y-20">
          {/* Intro Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-5"
          >
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-brand-text">
              University of Agriculture and Environmental Sciences Umuagwo
            </h2>
            <p className="text-lg text-brand-text/70 leading-relaxed">
              The University of Agriculture and Environmental Sciences (UAES)
              Umuagwo, is a public University established by the act of Imo
              State Parliament Law No. 4 of 2019. The establishment of this
              University was a direct response of the Government of Imo State to
              the burning need for more credible tertiary Institutions needed to
              address the yearnings of the teeming youths of Imo State and the
              broader South-Eastern Nigeria desiring for qualitative third level
              education.
            </p>
          </motion.div>

          {/* Vision / Mission / Motto */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.55,
                    ease: 'easeOut',
                    delay: i * 0.12,
                  }}
                  className={`rounded-2xl border ${pillar.border} ${pillar.iconBg} p-7 space-y-4 bg-white/60 shadow-sm hover:shadow-md transition-shadow duration-300`}
                >
                  <div
                    className={`h-11 w-11 rounded-xl ${pillar.iconBg} border ${pillar.border} flex items-center justify-center`}
                  >
                    <Icon className={`h-5 w-5 ${pillar.iconColor}`} />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                    {pillar.label}
                  </p>
                  <p className="text-brand-text/80 leading-relaxed italic text-base">
                    &ldquo;{pillar.text}&rdquo;
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex justify-center"
          >
            <a
              href="https://portal.uaes.edu.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-brand-text px-8 py-4 text-base font-bold text-brand-bg shadow-xl hover:shadow-2xl hover:bg-brand-text/90 transition-all duration-300 group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2.5">
                Access the Student Portal
                <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </a>
          </motion.div>

          {/* YouTube Video */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-4"
          >
            <h3 className="text-2xl md:text-3xl font-black tracking-tight text-brand-text">
              Virtual Campus Tour
            </h3>
            <p className="text-brand-text/60">
              Get a visual feel of our beautiful campus and community.
            </p>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-brand-text/10 group aspect-video">
              <div className="absolute inset-0 rounded-3xl pointer-events-none border-2 border-transparent group-hover:border-brand-blue/30 transition-colors duration-500 z-10" />
              <iframe
                src="https://www.youtube.com/embed/5H3ZQUdoUGE"
                title="UAES Campus Tour"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                className="w-full h-full"
                style={{ border: 0 }}
              />
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
