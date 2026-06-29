'use client';

import { motion } from 'framer-motion';
import { Microscope, CheckCircle, GraduationCap, Library } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

const DEPARTMENTS = [
  'Chemistry',
  'Computer Science',
  'Information Technology',
  'Mathematics',
  'Physics',
  'Biology',
  'Biochemistry',
  'Biotechnology',
  'Microbiology',
  'Food Science and Technology',
];

const REQUIREMENTS = [
  {
    programme:
      'B.Sc. in\n(i) Chemistry,\n(ii) Computer Science,\n(iii) Information Technology,\n(iv) Mathematics,\n(v) Physics.',
    utme: 'Five Credit level passes at SSCE (or its equivalent) including English Language, Mathematics, Chemistry, Physics and any other relevant science subjects in not more than two sittings.',
    directEntry:
      "ND/ HND with minimum of Lower Credit level pass in relevant field or Two 'A' level passes (or JUPEB passes) in two relevant subjects (Biology, Botany, Chemistry, Geography, Mathematics and Physics)",
    remarks:
      'UTME subjects are: English Language, Mathematics, Physics and Chemistry',
  },
  {
    programme:
      'B.Sc. in\n(i) Biology,\n(ii) Biochemistry,\n(iii) Biotechnology,\n(iv) Microbiology',
    utme: 'Five Credit level passes at SSCE (or its equivalent) including English Language, Mathematics, Chemistry, Biology and any other relevant science subjects (Technical Drawing, Agricultural Science and Geography) and at least a pass in Physics in not more than two sittings.',
    directEntry:
      "ND/ HND with minimum of Lower Credit level pass in relevant field or Two 'A' level passes (or JUPEB passes) in two relevant subjects (Biology, Botany, Chemistry, Geography, Mathematics and Physics)",
    remarks:
      'UTME subjects are: English Language, Biology, Chemistry and any relevant science subject.',
  },
  {
    programme: 'B.Sc. Food Science and Technology',
    utme: 'Five Credit passes at SSCE (or its equivalent) including English Language, Mathematics, Physics, Chemistry, and any other Science subject.',
    directEntry:
      "ND/HND with minimum of Lower Credit level pass in relevant field or Two 'A' level passes (or JUPEB passes) in Chemistry, Physics or Mathematics.",
    remarks:
      'UTME subjects are: English language, Chemistry, Biology, Physics or Mathematics.',
  },
];

export default function ScienceComputingFacultyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-brand-blue/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[
              { label: 'Academics' },
              { label: 'Faculties' },
              { label: 'Science & Computing' },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-4xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-500/30">
              <Microscope className="h-3.5 w-3.5 text-cyan-400" />
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Faculty Profile
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Faculty of{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-brand-blue">
                Science &amp; Computing
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
              Advancing knowledge through scientific discovery, computational
              innovation, and extensive hands-on experience.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-16 md:py-24">
        <div className="container px-4 md:px-8 mx-auto max-w-6xl space-y-16">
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
                    The Faculty of Science and Computing comprises 10
                    departments, each handled by professionals with years of
                    experience. The University of Agriculture and Environmental
                    Sciences, Umuagwo currently offers a B.Sc. in all science
                    and computing-related courses, providing a 4-year study
                    programme driven by practical, hands-on experience.
                  </p>
                </div>
              </div>
              <div className="md:col-span-2 bg-brand-text text-white p-8 md:p-12 flex flex-col justify-center">
                <Library className="h-10 w-10 text-cyan-400 mb-6" />
                <h2 className="text-xl font-black tracking-tight mb-6">
                  10 Core Departments
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                  {DEPARTMENTS.map((dept, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle className="h-4 w-4 mt-0.5 text-cyan-400 shrink-0" />
                      <span className="text-white/80 font-medium text-sm leading-tight">
                        {dept}
                      </span>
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
              <div className="h-10 w-10 rounded-xl bg-cyan-500/15 flex items-center justify-center shrink-0">
                <GraduationCap className="h-5 w-5 text-cyan-500" />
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
                      <th className="p-5 border-b border-brand-text/10 min-w-[220px]">
                        Programme
                      </th>
                      <th className="p-5 border-b border-brand-text/10 min-w-[300px]">
                        UTME Requirements
                      </th>
                      <th className="p-5 border-b border-brand-text/10 min-w-[280px]">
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
                          <p className="text-sm font-medium text-cyan-700 leading-relaxed">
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
