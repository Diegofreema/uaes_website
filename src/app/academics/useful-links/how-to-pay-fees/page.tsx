'use client';

import { motion } from 'framer-motion';
import { CreditCard, ArrowRight, Info, Receipt, Banknote } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

// ─── Data ─────────────────────────────────────────────────────────────────────
const applicationFeeSteps = [
  'On submitting the application form, you will see an invoice for application fee payment. You can instantly pay online using your ATM card, or print the invoice and pay at any commercial bank.',
  'On the invoice page, there is a button to print your application summary — do not forget to print this page.',
  'After a successful payment (online or offline), you will receive an email alert from UAES acknowledging your application and payment.',
  'Keep your application summary form and bring it to the school if and when you are eventually admitted.',
  'When admitted, you will receive an email telling you how to proceed. You can also check your admission status anytime by clicking "Check Status" on the application page and entering your application number (sent to you after paying the application fee).',
];

const otherFeesSteps = [
  'Visit the UAES portal and log in to your student account.',
  'If you have a pending invoice or an unpaid fee, the system will automatically display it to you.',
  'Click on "Get Invoice".',
  'On the invoice page, click the print button to visit the bank for payment, or use the "Pay Online" button to pay with your ATM card.',
  'After a successful payment (online or offline), you will receive an email alert from UAES acknowledging your payment.',
  'You can always log in and print any of your payment receipts at any time.',
  'If you encounter any challenge, do not hesitate to visit the ICT unit and lay your complaint.',
];

const PORTAL_URL = 'https://portal.uaes.edu.ng/';

// ─── Sub-component ─────────────────────────────────────────────────────────────
const StepList = ({ steps, accent }: { steps: string[]; accent: string }) => (
  <div className="space-y-3">
    {steps.map((step, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.07 }}
        className="flex items-start gap-4 p-5 rounded-2xl border border-brand-text/8 bg-white/70 hover:border-brand-text/20 hover:shadow-md transition-all duration-300"
      >
        <span
          className={`h-8 w-8 rounded-xl ${accent} flex items-center justify-center text-sm font-black text-white shrink-0`}
        >
          {i + 1}
        </span>
        <p className="text-brand-text/75 leading-relaxed pt-0.5 text-sm">
          {step}
        </p>
      </motion.div>
    ))}
  </div>
);

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function HowToPayFeesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-brand-yellow/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[
              { label: 'Academics' },
              { label: 'Useful Links' },
              { label: 'How to Pay Fees' },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20">
              <CreditCard className="h-3.5 w-3.5 text-brand-yellow" />
              <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                Fees & Payments
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              How to Pay{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-yellow to-brand-green">
                Fees at UAES
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
              Fees payment at UAES has been simplified so students can pay from
              the comfort of their rooms, anywhere.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-3xl space-y-14">
          {/* Intro callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
            className="flex gap-4 rounded-2xl border border-brand-yellow/25 bg-brand-yellow/5 p-6"
          >
            <Info className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-brand-text/70 text-sm leading-relaxed">
              Outside the application fee, the process for paying{' '}
              <span className="font-bold text-brand-text">all other fees</span>{' '}
              is exactly the same across UAES.
            </p>
          </motion.div>

          {/* Application Fee Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-brand-yellow/15 flex items-center justify-center shrink-0">
                <Receipt className="h-4.5 w-4.5 text-amber-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                  Step-by-step
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  How to Pay Application Fee
                </h2>
              </div>
            </div>
            <StepList steps={applicationFeeSteps} accent="bg-amber-500" />
          </section>

          {/* Other Fees Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-brand-green/15 flex items-center justify-center shrink-0">
                <Banknote className="h-4.5 w-4.5 text-brand-green" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                  Step-by-step
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  How to Pay Every Other Fee
                </h2>
              </div>
            </div>
            <StepList steps={otherFeesSteps} accent="bg-brand-green" />
          </section>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative rounded-3xl bg-brand-text text-white p-10 overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-2">
              <CreditCard className="h-9 w-9 text-brand-yellow" />
              <h3 className="text-2xl font-black leading-snug">
                Ready to make a payment?
              </h3>
              <p className="text-white/55 text-sm">
                Log in to your student account on the UAES portal to view and
                pay your invoices.
              </p>
            </div>
            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 rounded-full bg-brand-yellow text-brand-text px-7 py-3.5 text-sm font-black hover:bg-brand-yellow/90 transition-colors duration-200 shadow-xl shrink-0 group"
            >
              Visit the UAES Portal
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
