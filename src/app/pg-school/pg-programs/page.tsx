'use client';

import { motion } from 'framer-motion';
import {
  GraduationCap,
  Globe,
  Phone,
  MapPin,
  BadgeEuro,
  FileText,
  Sparkles,
} from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

// ─── Data ─────────────────────────────────────────────────────────────────────
const partnerCountries = [
  { country: 'France', flag: '🇫🇷' },
  { country: 'Austria', flag: '🇦🇹' },
  { country: 'Italy', flag: '🇮🇹' },
  { country: 'Ghana', flag: '🇬🇭' },
  { country: 'Sierra Leone', flag: '🇸🇱' },
];

const highlights = [
  {
    icon: GraduationCap,
    label: 'Degree Awarded',
    value: 'MSc. Agroecology & Food Systems',
    color: 'bg-brand-green/10 border-brand-green/20 text-green-700',
    iconColor: 'text-green-600',
  },
  {
    icon: Sparkles,
    label: 'Duration',
    value: 'Full-time, 2 Years',
    color: 'bg-brand-blue/10 border-brand-blue/20 text-blue-700',
    iconColor: 'text-blue-600',
  },
  {
    icon: BadgeEuro,
    label: 'Partners',
    value: 'European Union & Erasmus+',
    color: 'bg-brand-yellow/15 border-brand-yellow/25 text-amber-700',
    iconColor: 'text-amber-600',
  },
  {
    icon: FileText,
    label: 'Application Fee',
    value: '₦20,000',
    color: 'bg-brand-purple/10 border-brand-purple/20 text-violet-700',
    iconColor: 'text-violet-600',
  },
];

const contacts = [
  { icon: Phone, value: '08035534759' },
  { icon: Phone, value: '08163039461' },
  { icon: Phone, value: '08033273467' },
];

// ─── Sub-components ────────────────────────────────────────────────────────────
const HighlightCard = ({
  icon: Icon,
  label,
  value,
  color,
  iconColor,
  index,
}: (typeof highlights)[0] & { index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.1 }}
    className={`flex flex-col gap-3 p-6 rounded-2xl border ${color} bg-white/60 shadow-sm hover:shadow-md transition-shadow duration-300 backdrop-blur-sm`}
  >
    <div
      className={`h-11 w-11 rounded-xl flex items-center justify-center ${color} border`}
    >
      <Icon className={`h-5 w-5 ${iconColor}`} />
    </div>
    <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
      {label}
    </p>
    <p className="font-black text-brand-text text-base leading-snug">{value}</p>
  </motion.div>
);

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function PgProgramsPage() {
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
            items={[{ label: 'PG School' }, { label: 'PG Programs' }]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-4xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
              <Globe className="h-3.5 w-3.5 text-brand-yellow" />
              <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                School of Postgraduate Studies
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Welcome to the{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-yellow to-brand-green">
                School of PG Studies
              </span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed max-w-2xl">
              University of Agriculture and Environmental Sciences (UAES),
              Umuagwo, Imo State, Nigeria
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-6xl space-y-16 md:space-y-20">
          {/* Intro text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="max-w-3xl space-y-5"
          >
            <p className="text-lg text-brand-text/75 leading-relaxed">
              The UAES, with the approval of the National Universities
              Commission (NUC), has established a School of Postgraduate Studies
              to run a{' '}
              <span className="font-bold text-brand-text">
                Master of Science Degree Programme in Agroecology and Food
                Systems
              </span>{' '}
              in collaboration with the European Union and Erasmus+ in the
              2025/2026 academic session. Candidates may undergo part of the
              two-year full-time programme in Partner Universities in France,
              Austria, Italy, Ghana or Sierra Leone.
            </p>
          </motion.div>

          {/* Highlights grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlights.map((item, i) => (
              <HighlightCard key={item.label} {...item} index={i} />
            ))}
          </div>

          {/* Special Programme card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative rounded-3xl border border-brand-blue/20 bg-white/70 overflow-hidden shadow-xl p-8 md:p-14 backdrop-blur-sm"
          >
            {/* Glow */}
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-brand-blue/5 blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-7 max-w-3xl">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-3">
                  Special Programme
                </p>
                <h2 className="text-2xl md:text-3xl font-black tracking-tight text-brand-text">
                  Special MSc Degree Programme
                </h2>
                <div className="h-1 w-14 bg-linear-to-r from-brand-blue to-brand-green rounded-full mt-4" />
              </div>

              <p className="text-brand-text/70 text-lg leading-relaxed">
                The University of Agriculture and Environmental Sciences,
                Umuagwo, in collaboration with the{' '}
                <span className="font-bold text-brand-text">
                  European Union
                </span>{' '}
                and <span className="font-bold text-brand-text">Erasmus+</span>{' '}
                invites suitably qualified candidates to apply for an intensive
                NUC-approved full‑time{' '}
                <span className="font-bold text-brand-text">
                  MSc Programme in Agroecology and Food Systems
                </span>
                . Candidates have the opportunity to conduct part of their
                studies in any of the partner universities below.
              </p>

              {/* Partner countries */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-4">
                  Partner Universities
                </p>
                <div className="flex flex-wrap gap-3">
                  {partnerCountries.map(({ country, flag }) => (
                    <div
                      key={country}
                      className="flex items-center gap-2 px-4 py-2 rounded-full border border-brand-text/10 bg-brand-text/5 hover:bg-brand-text/10 transition-colors duration-200"
                    >
                      <span className="text-lg">{flag}</span>
                      <span className="text-sm font-semibold text-brand-text">
                        {country}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="grid md:grid-cols-2 gap-6"
          >
            {/* Apply CTA */}
            <div className="relative rounded-2xl bg-brand-text text-white p-8 overflow-hidden flex flex-col gap-5">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/5 blur-2xl pointer-events-none" />
              <GraduationCap className="h-8 w-8 text-brand-yellow relative z-10" />
              <div className="relative z-10 space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-white/50">
                  Ready to Apply?
                </p>
                <h3 className="text-xl font-black">
                  Visit the School of Postgraduate Studies
                </h3>
                <p className="text-white/60 text-sm">
                  Application fee:{' '}
                  <span className="font-bold text-brand-yellow">₦20,000</span>
                </p>
              </div>
              <a
                href="https://portal.uaes.edu.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 mt-2 w-fit inline-flex items-center gap-2 rounded-full bg-brand-yellow text-brand-text px-6 py-3 text-sm font-black hover:bg-brand-yellow/90 transition-colors duration-200"
              >
                Apply Now
              </a>
            </div>

            {/* Contact card */}
            <div className="rounded-2xl border border-brand-text/10 bg-white/60 p-8 flex flex-col gap-6 shadow-sm">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                  Enquiries
                </p>
                <h3 className="text-xl font-black text-brand-text">
                  Get In Touch
                </h3>
              </div>
              <div className="space-y-3">
                {contacts.map(({ icon: Icon, value }) => (
                  <a
                    key={value}
                    href={`tel:+234${value.slice(1)}`}
                    className="flex items-center gap-3 text-brand-text/70 hover:text-brand-text transition-colors duration-200 group"
                  >
                    <div className="h-9 w-9 rounded-xl bg-brand-text/5 flex items-center justify-center shrink-0 group-hover:bg-brand-text/10 transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-semibold">{value}</span>
                  </a>
                ))}
              </div>
              <div className="flex items-start gap-3 pt-2 border-t border-brand-text/8">
                <div className="h-9 w-9 rounded-xl bg-brand-text/5 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="h-4 w-4 text-brand-text/50" />
                </div>
                <p className="text-sm text-brand-text/60 leading-relaxed">
                  School of Postgraduate Studies,
                  <br />
                  UAES, Umuagwo, Imo State, Nigeria
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
