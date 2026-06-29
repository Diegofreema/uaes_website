'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Bell } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

// ─── Data ─────────────────────────────────────────────────
const PDF_TABS = [
  { id: 'nota', label: 'I', path: '/nota.pdf' },
  { id: 'secondb', label: 'II', path: '/secondb.pdf' },
  { id: 'batchc', label: 'III', path: '/batchc.pdf' },
  { id: 'alist1', label: 'IV', path: '/alist1.pdf' },
];

export default function AdmissionListPage() {
  const [active, setActive] = useState(PDF_TABS[0]);

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-green/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[{ label: 'Admissions' }, { label: 'Admission List' }]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6 max-w-5xl"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/20 border border-brand-green/30">
                <Bell className="h-3.5 w-3.5 text-brand-green animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
                  Official Notice
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Our Latest Admission{' '}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-green to-brand-yellow">
                  List is Out!
                </span>
              </h1>
              <p className="text-white/60">
                Check the tabs below for all admission batches — 2025/2026
                Academic Session.
              </p>
            </div>

            {/* Download active PDF */}
            <a
              href={active.path}
              download
              className="inline-flex items-center gap-2.5 shrink-0 rounded-full bg-brand-yellow text-brand-text px-6 py-3 text-sm font-black hover:bg-brand-yellow/90 transition-colors duration-200 shadow-lg"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          </motion.div>
        </div>
      </section>

      {/* Viewer */}
      <main className="flex-1 py-10 md:py-14">
        <div className="container px-4 md:px-8 mx-auto max-w-5xl space-y-6">
          {/* Tab switcher */}
          <div className="flex flex-wrap items-center gap-2">
            {PDF_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold border transition-all duration-200 cursor-pointer
                  ${
                    active.id === tab.id
                      ? 'bg-brand-text text-white border-brand-text shadow-md'
                      : 'bg-white/60 text-brand-text/60 border-brand-text/15 hover:border-brand-text/30 hover:text-brand-text'
                  }`}
              >
                <FileText className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* PDF iframe */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="rounded-3xl overflow-hidden border border-brand-text/10 shadow-xl bg-white"
          >
            <iframe
              src={active.path}
              title={active.label}
              className="w-full"
              style={{ height: '85vh', minHeight: '600px', border: 'none' }}
            />
          </motion.div>

          {/* Fallback */}
          <p className="text-center text-sm text-brand-text/40">
            Having trouble viewing?{' '}
            <a
              href={active.path}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand-text/60 underline underline-offset-2 hover:text-brand-text transition-colors"
            >
              Open in a new tab
            </a>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
