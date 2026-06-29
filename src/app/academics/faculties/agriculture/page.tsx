'use client';

import { motion } from 'framer-motion';
import { Leaf, CheckCircle, GraduationCap, Library } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

const DEPARTMENTS = [
  'Agricultural Economics',
  'Agricultural Extension',
  'Crop Science',
  'Animal Science',
  'Soil Science',
  'Forestry & Wildfire',
  'Fisheries / Aquaculture',
];

const REQUIREMENTS = [
  {
    programme:
      'B. Agriculture\n(Agric. Economics, Agric Extension, Crop Production, Animal Production, Soil Science, Forestry & Wildfire)',
    utme: 'Five Credit passes at SSCE (or its equivalent) including English, Mathematics, Chemistry and Biology/ Agricultural Science. At least a pass in Physics. At least a pass in Biology must back up the Credit pass in Agric Science.',
    directEntry:
      "ND/HND with minimum of Lower Credit level pass in relevant field or Two 'A' level passes or JUPEB passes in Chemistry and one of Botany/Zoology/ Biology/ Physics/Agric. Science, Geography, Maths., Geology, Economics and Health Science.",
    remarks:
      'UTME subjects are English language, Chemistry, Biology/ Agricultural Science and Mathematics/ Physics.',
  },
  {
    programme: 'B. Fisheries and Aquaculture',
    utme: 'Five Credit passes at SSCE (or its equivalent) including English, Mathematics, Chemistry and Biology/ Agricultural Science. At least a pass in Physics. At least a pass in Biology must back up the Credit pass in Agric Science.',
    directEntry:
      "ND/HND with minimum of Lower Credit level pass in relevant field or Two 'A' level passes or JUPEB passes in Chemistry and one of Botany/Zoology/ Biology/ Physics/Agric. Science, Geography, Maths., Geology, Economics and Health Science.",
    remarks:
      'UTME subjects are English Language, Chemistry, Biology/ Agricultural Science and Mathematics/ Physics.',
  },
];

export default function AgricultureFacultyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-green/10 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-brand-yellow/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[
              { label: 'Academics' },
              { label: 'Faculties' },
              { label: 'Agriculture' },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/20 border border-brand-green/30">
              <Leaf className="h-3.5 w-3.5 text-brand-green" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-green">
                Faculty Profile
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Faculty of{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-green to-brand-yellow">
                Agriculture
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
              Cultivating the next generation of agricultural innovators through
              hands-on experience and professional excellence.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-16 md:py-24">
        <div className="container px-4 md:px-8 mx-auto max-w-5xl space-y-16">
          {/* Intro Section */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-text/10 bg-white shadow-xl overflow-hidden"
          >
            <div className="grid md:grid-cols-5 gap-0">
              <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-2xl font-black tracking-tight text-brand-text mb-6">
                  About the Faculty
                </h2>
                <div className="space-y-4 text-brand-text/70 leading-relaxed font-medium">
                  <p>
                    The Faculty of Agriculture is comprised of 7 departments,
                    each handled by professionals with years of experience. The
                    University of Agriculture and Environmental Sciences,
                    Umuagwo currently offers a Bachelor Degree in Agriculture,
                    which is a 4-year study programme with extensive hands-on
                    experience.
                  </p>
                </div>
              </div>
              <div className="md:col-span-2 bg-brand-text text-white p-8 md:p-12 flex flex-col justify-center">
                <Library className="h-10 w-10 text-brand-green mb-6" />
                <h2 className="text-xl font-black tracking-tight mb-6">
                  7 Core Departments
                </h2>
                <ul className="space-y-3">
                  {DEPARTMENTS.map((dept, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-brand-green shrink-0" />
                      <span className="text-white/80 font-medium">{dept}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Admission Requirements Table */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-brand-green/15 flex items-center justify-center shrink-0">
                <GraduationCap className="h-5 w-5 text-brand-green" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                  Requirements
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  Admission Criteria
                </h2>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-brand-text/10 shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-brand-text/5 text-brand-text font-black text-sm uppercase tracking-wide">
                      <th className="p-5 border-b border-brand-text/10 min-w-[250px]">
                        Programme
                      </th>
                      <th className="p-5 border-b border-brand-text/10 min-w-[250px]">
                        UTME Requirements
                      </th>
                      <th className="p-5 border-b border-brand-text/10 min-w-[250px]">
                        Direct Entry Requirements
                      </th>
                      <th className="p-5 border-b border-brand-text/10 min-w-[200px]">
                        Remarks / UTME Subjects
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-text/10">
                    {REQUIREMENTS.map((req, idx) => (
                      <tr
                        key={idx}
                        className="hover:bg-brand-text/2 transition-colors group"
                      >
                        <td className="p-5 align-top">
                          <p className="font-bold text-brand-text whitespace-pre-wrap">
                            {req.programme}
                          </p>
                        </td>
                        <td className="p-5 align-top">
                          <p className="text-brand-text/70 text-sm leading-relaxed">
                            {req.utme}
                          </p>
                        </td>
                        <td className="p-5 align-top">
                          <p className="text-brand-text/70 text-sm leading-relaxed">
                            {req.directEntry}
                          </p>
                        </td>
                        <td className="p-5 align-top">
                          <p className="text-sm font-medium text-brand-green leading-relaxed">
                            {req.remarks}
                          </p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
