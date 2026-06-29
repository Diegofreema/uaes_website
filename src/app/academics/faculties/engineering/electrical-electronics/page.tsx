'use client';

import { motion } from 'framer-motion';
import { Cog, Users } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';
import { DownloadPdf } from '@/features/shared/components/download-pdf';

export default function ElectricalElectronicsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-blue/10 blur-[100px] -translate-y-1/3 translate-x-1/3" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[
              { label: 'Academics' },
              {
                label: 'Engineering',
                href: '/academics/faculties/engineering',
              },
              { label: 'Electrical & Electronics' },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-4xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-blue/20 border border-brand-blue/30">
              <Cog className="h-3.5 w-3.5 text-brand-blue" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                Department Profile
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Department of{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-blue to-teal-400">
                Electrical &amp; Electronics Engineering
              </span>
            </h1>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-16 md:py-24">
        <div className="container px-4 md:px-8 mx-auto max-w-5xl space-y-16">
          {/* HOD & Handbooks - Top Row */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* HOD Profile */}
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="rounded-3xl border border-brand-text/10 bg-white p-8 md:p-10 flex flex-col sm:flex-row gap-6 items-start shadow-sm"
            >
              <div className="h-16 w-16 rounded-2xl bg-brand-blue/10 flex items-center justify-center shrink-0">
                <Users className="h-8 w-8 text-brand-blue" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Acting Head of Department
                </p>
                <h3 className="text-2xl font-black tracking-tight text-brand-text mb-3">
                  Engr. Dr. Onwunta E. K. Onwunta
                </h3>
                <div className="space-y-1.5 text-sm font-medium text-brand-text/70">
                  <p>B.Eng, M.Tech, D.Tech</p>
                  <p className="text-brand-text/50">
                    COREN Registration Number: R14564
                  </p>
                  <p>
                    <a
                      href="mailto:eee@uaes.edu.ng"
                      className="text-brand-blue hover:underline"
                    >
                      eee@uaes.edu.ng
                    </a>
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Handbooks */}
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="bg-brand-text rounded-3xl p-8 md:p-10 text-white shadow-xl flex flex-col justify-center"
            >
              <h2 className="text-2xl font-black tracking-tight mb-6">
                Our Handbooks
              </h2>
              <div className="grid gap-4">
                <DownloadPdf
                  title="BMASS Handbook"
                  href="https://uaes.edu.ng/img/announcement/EEE%20BMAS%20final.pdf"
                />
                <DownloadPdf
                  title="CCMASS Handbook"
                  href="https://uaes.edu.ng/img/announcement/EEE%20CCMAS%20final.pdf"
                />
              </div>
            </motion.section>
          </div>

          {/* Vision & Mission */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Our Focus
                </p>
                <h2 className="text-3xl font-black tracking-tight text-brand-text">
                  Vision
                </h2>
              </div>
              <div className="prose prose-brand max-w-none text-brand-text/75 leading-relaxed bg-white rounded-3xl p-8 border border-brand-text/10 shadow-sm relative overflow-hidden group h-full">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-blue"></div>
                <p className="m-0 text-brand-text/80">
                  To be a global leader in Electrical and Electronic Engineering
                  education, research, and innovation, driving technological
                  advancements and shaping the future of students, the host
                  community, and society through the discovery, dissemination,
                  and application of cutting-edge engineering solutions.
                </p>
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="space-y-6"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Our Purpose
                </p>
                <h2 className="text-3xl font-black tracking-tight text-brand-text">
                  Mission
                </h2>
              </div>
              <div className="prose prose-brand max-w-none leading-relaxed bg-brand-text text-white rounded-3xl p-8 shadow-xl relative overflow-hidden group h-full">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:bg-brand-blue/30 transition-colors duration-500 pointer-events-none" />
                <p className="relative z-10 text-white/80 m-0">
                  The Electrical and Electronic Engineering Department is
                  committed to providing a conducive environment for teaching,
                  research, and innovation, equipping graduates with technical
                  expertise, leadership skills, and entrepreneurial mindset to
                  drive technological advancements, industrial growth, and
                  societal development. Through industry collaboration,
                  technology transfer, and community service, the Department
                  aims to produce engineers who contribute to national and
                  global progress.
                </p>
              </div>
            </motion.section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
