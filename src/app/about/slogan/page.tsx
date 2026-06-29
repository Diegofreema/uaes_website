'use client';

import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

export default function SloganPage() {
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
            items={[{ label: 'About' }, { label: 'Our Slogan' }]}
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-green to-brand-yellow">
                Slogan
              </span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-5xl space-y-16">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-text/5 border border-brand-text/10 mb-8">
              <Leaf className="h-3.5 w-3.5 text-green-600" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-text/60">
                Our Slogan at UAES
              </span>
            </div>

            {/* Big slogan display */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-transparent bg-clip-text bg-linear-to-r from-brand-text to-brand-text/60"
            >
              Donate, Plant &amp; Nurture
            </motion.h2>
          </motion.div>

          {/* Description card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
            className="relative rounded-3xl border border-brand-green/20 bg-brand-green/5 p-8 md:p-14 overflow-hidden shadow-md max-w-3xl mx-auto"
          >
            {/* Leaf decoration */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-brand-green/10 blur-3xl pointer-events-none" />
            <Leaf className="absolute top-6 right-6 h-8 w-8 text-brand-green/15" />

            <p className="text-xl md:text-2xl text-brand-text/80 leading-relaxed font-medium relative z-10">
              UAES, a unique innovation with mandate to improve knowledge and
              create a sustainable agricultural practice in Imo State and
              Nigeria in General. The Ag. Vice Chancellor who is an Agricultural
              Economist on resumption initiated the above slogan which has since
              become a lingo for staff and students, as all are mandated to{' '}
              <span className="font-bold text-brand-text">
                donate, plant and nurture
              </span>{' '}
              a fruit bearing tree within the University community.
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
