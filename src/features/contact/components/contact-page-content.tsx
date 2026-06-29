'use client';

import { motion } from 'framer-motion';
import { ContactInfo } from './contact-info';
import { ContactForm } from './contact-form';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';

export function ContactPageContent() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-bg">
      <Header />
      <main className="py-20 md:py-28">
        {/* Background decorations */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[800px] w-[800px] rounded-full bg-brand-text/2 blur-3xl dark:bg-brand-text/5" />
        </div>
        <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-blue-500/3 blur-3xl mix-blend-multiply dark:bg-blue-500/8" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-purple-500/3 blur-3xl mix-blend-multiply dark:bg-purple-500/8" />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h1 className="text-4xl font-extrabold tracking-tight text-brand-text sm:text-5xl lg:text-6xl">
              Let&apos;s Start a{' '}
              <span className="text-brand-text/60">Conversation</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-brand-text/70">
              Whether you have a question about admissions, academic programs,
              or anything else, our team is ready to answer all your questions.
            </p>
          </motion.div>

          <div className="mx-auto mt-16 flex max-w-7xl flex-col-reverse gap-12 lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <ContactInfo />
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
