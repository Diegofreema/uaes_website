'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  FlaskConical,
  GraduationCap,
  Building2,
  Wrench,
  Globe,
  CalendarDays,
  UserCircle,
} from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

const interventions = [
  {
    id: 1,
    icon: FlaskConical,
    title: 'Institutional Based Research (IBR)',
    color: 'from-brand-green to-emerald-500',
    iconBg: 'bg-brand-green/10',
    border: 'border-brand-green/20',
    iconColor: 'text-green-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(183,228,199,0.2)]',
  },
  {
    id: 2,
    icon: GraduationCap,
    title: 'Academic Staff Training Development (ASTD)',
    color: 'from-brand-blue to-sky-500',
    iconBg: 'bg-brand-blue/10',
    border: 'border-brand-blue/20',
    iconColor: 'text-blue-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(173,198,229,0.2)]',
  },
  {
    id: 3,
    icon: Building2,
    title: 'Physical Infrastructural Development',
    color: 'from-brand-purple to-violet-500',
    iconBg: 'bg-brand-purple/10',
    border: 'border-brand-purple/20',
    iconColor: 'text-violet-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(220,211,233,0.3)]',
  },
  {
    id: 4,
    icon: Wrench,
    title: 'Physical Infrastructural Maintenance',
    color: 'from-orange-400 to-amber-500',
    iconBg: 'bg-orange-400/10',
    border: 'border-orange-400/20',
    iconColor: 'text-orange-500',
    glow: 'group-hover:shadow-[0_0_30px_rgba(251,191,36,0.2)]',
  },
  {
    id: 5,
    icon: Globe,
    title: 'Conference Attendance',
    color: 'from-brand-yellow to-yellow-500',
    iconBg: 'bg-brand-yellow/15',
    border: 'border-brand-yellow/25',
    iconColor: 'text-amber-600',
    glow: 'group-hover:shadow-[0_0_30px_rgba(241,216,138,0.25)]',
  },
];

export default function UaesTetfundInterventionPage() {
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
            items={[{ label: 'About' }, { label: 'UAES TETFUND Intervention' }]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              UAES{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-green to-brand-yellow">
                TETFUND
              </span>{' '}
              Intervention
            </h1>
            <p className="mt-6 text-lg text-white/60 leading-relaxed max-w-2xl">
              Tertiary Education Trust Fund initiatives supporting research,
              infrastructure, and academic development at UAES.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-5xl space-y-14">
          {/* Post meta card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10 p-6 md:p-8 rounded-2xl border border-brand-text/10 bg-white/60 backdrop-blur-sm shadow-sm"
          >
            {/* Logo */}
            <div className="relative h-20 w-40 shrink-0">
              <Image
                src="/tetfund-logo.jpg"
                alt="TETFUND Logo"
                fill
                className="object-contain"
                sizes="160px"
              />
            </div>

            <div className="h-px md:h-12 md:w-px bg-brand-text/10 shrink-0" />

            <div className="flex flex-wrap gap-5 text-sm text-brand-text/60">
              <span className="flex items-center gap-2">
                <UserCircle className="h-4 w-4" />
                <span className="font-semibold">Admin</span>
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                <span>Jan 25, 2023</span>
              </span>
            </div>
          </motion.div>

          {/* Intervention cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {interventions.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.55,
                    ease: 'easeOut',
                    delay: index * 0.1,
                  }}
                  className={`relative flex items-start gap-5 p-7 rounded-2xl border ${item.border} bg-white/70 backdrop-blur-sm shadow-sm transition-all duration-400 ${item.glow} group overflow-hidden`}
                >
                  {/* Number watermark */}
                  <span className="absolute top-3 right-4 text-6xl font-black text-brand-text/4 select-none leading-none group-hover:text-brand-text/8 transition-colors duration-500">
                    {String(item.id).padStart(2, '0')}
                  </span>

                  {/* Icon */}
                  <div
                    className={`shrink-0 h-12 w-12 rounded-xl ${item.iconBg} border ${item.border} flex items-center justify-center group-hover:scale-110 transition-transform duration-400`}
                  >
                    <Icon className={`h-5 w-5 ${item.iconColor}`} />
                  </div>

                  {/* Text */}
                  <div className="relative z-10">
                    <div
                      className={`h-1 w-8 rounded-full bg-linear-to-r ${item.color} mb-3`}
                    />
                    <h3 className="text-lg font-bold text-brand-text leading-snug uppercase tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
