'use client';

import { motion } from 'framer-motion';
import { Eye, Target } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

const sections = [
  {
    id: 'vision',
    icon: Eye,
    label: 'Our Vision',
    quote:
      'to become a leader in the discovery, dissemination and application of new knowledge in areas of Agriculture and Environmental Sciences for the development of self and of society.',
    accentFrom: 'from-brand-green',
    accentTo: 'to-brand-blue',
    bgGlow: 'bg-brand-green/8',
    borderColor: 'border-brand-green/20',
    iconBg: 'bg-brand-green/10',
    iconColor: 'text-green-600',
    glowColor: 'bg-brand-green/10',
    patternColor: 'text-brand-green/5',
  },
  {
    id: 'mission',
    icon: Target,
    label: 'Our Mission',
    quote:
      'to provide excellent and conducive environment for teaching, learning, research, and service that shall be renowned, distinguished and attractive nationally and internationally.',
    accentFrom: 'from-brand-yellow',
    accentTo: 'to-brand-purple',
    bgGlow: 'bg-brand-yellow/8',
    borderColor: 'border-brand-yellow/25',
    iconBg: 'bg-brand-yellow/15',
    iconColor: 'text-amber-600',
    glowColor: 'bg-brand-yellow/10',
    patternColor: 'text-brand-yellow/5',
  },
];

export default function MissionVisionPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Page Hero Banner */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        {/* Background texture */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-white/3 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>

        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[{ label: 'About' }, { label: 'Mission & Vision' }]}
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
              Mission &{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-green to-brand-yellow">
                Vision
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl">
              The guiding principles that drive excellence, innovation, and
              service at the University of Agriculture and Environmental
              Sciences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-6xl space-y-10 md:space-y-14">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.7,
                  ease: 'easeOut',
                  delay: index * 0.1,
                }}
                className={`relative rounded-3xl border ${section.borderColor} bg-white/70 backdrop-blur-sm overflow-hidden shadow-lg group`}
              >
                {/* Ambient glow blob */}
                <div
                  className={`absolute -top-16 -right-16 w-64 h-64 rounded-full ${section.glowColor} blur-3xl pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-700`}
                />

                <div className="relative z-10 p-8 md:p-14 lg:p-16 flex flex-col md:flex-row gap-10 md:gap-16 items-start">
                  {/* Icon block */}
                  <div className="shrink-0">
                    <div
                      className={`h-20 w-20 rounded-2xl ${section.iconBg} border ${section.borderColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-sm`}
                    >
                      <Icon className={`h-9 w-9 ${section.iconColor}`} />
                    </div>
                    {/* Vertical accent line on desktop */}
                    <div
                      className={`hidden md:block mt-6 mx-auto w-0.5 h-full min-h-[80px] bg-linear-to-b ${section.accentFrom} ${section.accentTo} opacity-20 rounded-full`}
                    />
                  </div>

                  {/* Text content */}
                  <div className="flex-1 space-y-6">
                    <div>
                      <p
                        className={`text-xs font-bold uppercase tracking-widest mb-3 text-transparent bg-clip-text bg-linear-to-r ${section.accentFrom} ${section.accentTo}`}
                      >
                        {section.label}
                      </p>
                      <h2 className="text-3xl md:text-4xl font-black tracking-tight text-brand-text">
                        {section.label}
                      </h2>
                    </div>

                    {/* Divider */}
                    <div
                      className={`h-px w-16 bg-linear-to-r ${section.accentFrom} ${section.accentTo} rounded-full`}
                    />

                    {/* Quote block */}
                    <blockquote className="relative pl-6 border-l-2 border-brand-text/10">
                      <p className="text-xl md:text-2xl text-brand-text/80 font-medium leading-relaxed italic">
                        &ldquo;{section.quote}&rdquo;
                      </p>
                    </blockquote>

                    {/* Long-form label tag */}
                    <div
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${section.iconBg} border ${section.borderColor}`}
                    >
                      <Icon className={`h-3.5 w-3.5 ${section.iconColor}`} />
                      <span
                        className={`text-xs font-bold uppercase tracking-widest ${section.iconColor}`}
                      >
                        UAES {section.label}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
