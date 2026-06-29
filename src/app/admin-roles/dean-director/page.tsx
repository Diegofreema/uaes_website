'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { BookOpen } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

// ─── Types & Data ──────────────────────────────────────────────────────────────
type Member = { id: number; name: string; position: string; image: string };

const MEMBERS: Member[] = [
  {
    id: 1,
    name: 'Prof. Blessing I. Ogbonna',
    position: 'Dean, Faculty of Agriculture',
    image: '/admin.jpg',
  },
  {
    id: 2,
    name: 'Prof. Nkemelu C. Achike',
    position: 'Dean, Faculty of Environmental Sciences',
    image: '/admin-01.jpg',
  },
  {
    id: 3,
    name: 'Dr. Onyeka S. Obi',
    position: 'Dean, Faculty of Engineering & Technology',
    image: '/vice-chanceller.jpg',
  },
  {
    id: 4,
    name: 'Prof. Amarachi N. Orji',
    position: 'Dean, School of Postgraduate Studies',
    image: '/admin.jpg',
  },
  {
    id: 5,
    name: 'Dr. Ifeanyi M. Dike',
    position: 'Director, Research & Development',
    image: '/admin-01.jpg',
  },
  {
    id: 6,
    name: 'Dr. Chisom E. Nwafor',
    position: 'Director, Centre for Continental Studies',
    image: '/vice-chanceller.jpg',
  },
  {
    id: 7,
    name: 'Prof. Okechukwu B. Ibe',
    position: 'Director, Directorate of ICT',
    image: '/admin.jpg',
  },
  {
    id: 8,
    name: 'Dr. Stella A. Abara',
    position: 'Director, Quality Assurance',
    image: '/admin-01.jpg',
  },
];

// ─── Sub-components ────────────────────────────────────────────────────────────
const MemberCard = ({ member, index }: { member: Member; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.07 }}
    className="group flex flex-col items-center text-center rounded-3xl border border-brand-text/8 bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-xl hover:border-brand-text/20 transition-all duration-400 overflow-hidden"
  >
    {/* Image */}
    <div className="relative w-full h-60 overflow-hidden">
      <Image
        src={member.image}
        alt={member.name}
        fill
        className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-brand-text/60 via-transparent to-transparent" />
    </div>

    {/* Info */}
    <div className="p-6 space-y-2">
      <h3 className="text-lg font-black tracking-tight text-brand-text leading-snug">
        {member.name}
      </h3>
      <p className="text-sm text-brand-text/55 leading-relaxed">
        {member.position}
      </p>
    </div>
  </motion.div>
);

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function DeanDirectorPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-blue/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[
              { label: 'Administration' },
              { label: 'Deans & Directors' },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20">
              <BookOpen className="h-3.5 w-3.5 text-brand-blue" />
              <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                Academic Leadership
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
              Deans &amp;{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-blue to-brand-green">
                Directors
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl">
              Meet the Deans and Directors leading UAES faculties, schools and
              directorates towards academic excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {MEMBERS.map((member, i) => (
              <MemberCard key={member.id} member={member} index={i} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
