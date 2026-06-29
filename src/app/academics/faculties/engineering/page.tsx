'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Cog, Target, Lightbulb, Users, ArrowRight } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

const DEPARTMENTS = [
  {
    name: 'Agriculture & Biosystems Engineering',
    href: '/academics/faculties/engineering/agric-biosystems',
  },
  {
    name: 'Chemical and Petroleum Engineering',
    href: '/academics/faculties/engineering/chemical-petroleum',
  },
  { name: 'Civil Engineering', href: '/academics/faculties/engineering/civil' },
  {
    name: 'Electrical and Electronics Engineering',
    href: '/academics/faculties/engineering/electrical-electronics',
  },
  {
    name: 'Mechanical Engineering',
    href: '/academics/faculties/engineering/mechanical',
  },
];

export default function EngineeringFacultyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-blue/10 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-brand-yellow/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[
              { label: 'Academics' },
              { label: 'Faculties' },
              { label: 'Engineering' },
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
                Faculty Profile
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Faculty of{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-blue to-teal-400">
                Engineering
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
              Applying scientific knowledge to optimize natural resources, solve
              complex problems, and shape the future of our communities.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-16 md:py-24">
        <div className="container px-4 md:px-8 mx-auto max-w-6xl space-y-20">
          {/* Leaders */}
          <section className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="rounded-3xl border border-brand-text/10 bg-white p-8 flex gap-6 items-start"
            >
              <div className="h-14 w-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center shrink-0">
                <Users className="h-6 w-6 text-brand-blue" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Dean
                </p>
                <h3 className="text-xl font-black tracking-tight text-brand-text mb-2">
                  Engr. Prof. G. O. Osueke
                </h3>
                <p className="text-sm font-medium text-brand-text/60 mb-1">
                  M.ENG, B.ENG (Industrial Engineering)
                </p>
                <p className="text-sm text-brand-text/50 mb-3">
                  COREN Reg: R7802
                </p>
                <a
                  href="mailto:foe@uaes.edu.ng"
                  className="text-sm font-bold text-brand-blue hover:underline"
                >
                  foe@uaes.edu.ng
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
              className="rounded-3xl border border-brand-text/10 bg-white p-8 flex gap-6 items-start"
            >
              <div className="h-14 w-14 rounded-2xl bg-teal-500/10 flex items-center justify-center shrink-0">
                <Users className="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Associate Dean
                </p>
                <h3 className="text-xl font-black tracking-tight text-brand-text mb-2">
                  Engr. Dr. M.M Chukwu
                </h3>
                <p className="text-sm font-medium text-brand-text/60 mb-1">
                  B.Eng, M.Eng, &amp; Ph.D.
                </p>
                <p className="text-sm text-brand-text/50 mb-3">
                  COREN Reg: R29582
                </p>
                <a
                  href="mailto:foe@uaes.edu.ng"
                  className="text-sm font-bold text-teal-600 hover:underline"
                >
                  foe@uaes.edu.ng
                </a>
              </div>
            </motion.div>
          </section>

          {/* Vision & Mission */}
          <section className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="rounded-3xl bg-brand-text text-white p-10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:bg-brand-blue/30 transition-colors duration-500" />
              <div className="relative z-10">
                <Target className="h-8 w-8 text-brand-blue mb-6" />
                <h3 className="text-2xl font-black tracking-tight mb-4">
                  Our Vision
                </h3>
                <p className="text-white/70 leading-relaxed mb-6">
                  To become a global leader in discovering, disseminating, and
                  applying new and innovative ideas in areas of Engineering and
                  Technology to shape the future of our students, host
                  community, and society at large.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                  <Lightbulb className="h-4 w-4 text-brand-yellow" />
                  <span className="text-sm font-bold tracking-wide">
                    Innovation, Excellence &amp; Service
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="rounded-3xl border border-brand-text/10 bg-white p-10"
            >
              <Lightbulb className="h-8 w-8 text-brand-yellow mb-6" />
              <h3 className="text-2xl font-black tracking-tight text-brand-text mb-4">
                Our Mission
              </h3>
              <p className="text-brand-text/70 leading-relaxed">
                To provide an excellent and conducive atmosphere for teaching,
                learning, research, and community service delivery through the
                application of up-to-date technology. We strive to be renowned,
                distinguished, and attractive nationally and internationally to
                guarantee continuous improvement of our systems.
              </p>
            </motion.div>
          </section>

          {/* History */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Overview
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                History &amp; Context
              </h2>
            </div>
            <div className="prose prose-brand max-w-none text-brand-text/75 leading-relaxed bg-white rounded-3xl p-8 border border-brand-text/10 shadow-sm">
              <p>
                The University of Agriculture and Environmental Sciences (UAES)
                in Umuagwo is a public university established by an Act of Imo
                State Parliament Law No. 4 of 2019 and Amended Law No. 7 of
                2020. It is officially recognized as the 49th State University
                in Nigeria and the 171st in the Federation by the National
                Universities Commission (NUC) in 2019. The university is
                authorized to offer 29 programs under five faculties, including
                the Faculty of Engineering.
              </p>
              <p>
                Engineering is the application of scientific knowledge to
                optimize the utilization of natural resources for the benefit of
                humanity. It involves using mathematics to solve problems and is
                globally recognized as a profession. Aspiring students who wish
                to pursue a career in engineering must consider why they want to
                be an engineer and what qualities are required to become one.
              </p>
              <p>
                Being an engineer provides an opportunity to solve significant
                problems faced by communities, local governments, cities,
                countries, and the world at large. A genuine curiosity to solve
                problems, combined with a strong command of mathematics and
                physical sciences, is necessary to excel in this field.
              </p>
            </div>
          </motion.section>

          {/* Administrative Structure Image */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-black tracking-tight text-brand-text text-center">
              Administrative Structure
            </h2>
            <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden border border-brand-text/10 shadow-lg bg-white p-4">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-brand-text/5">
                <Image
                  src="/graph.png"
                  alt="Administrative Structure of the Faculty of Engineering"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </motion.section>

          {/* Departments Grid */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Programmes
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                Departments in Engineering
              </h2>
              <p className="mt-2 text-brand-text/60">
                All 6 departments have been fully accredited by the National
                Universities Commission (NUC).
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {DEPARTMENTS.map((dept) => (
                <Link
                  key={dept.name}
                  href={dept.href}
                  className="group flex flex-col justify-between p-6 rounded-2xl border border-brand-text/10 bg-white hover:border-brand-blue/30 hover:shadow-xl transition-all duration-300"
                >
                  <div className="mb-8">
                    <div className="h-10 w-10 rounded-lg bg-brand-blue/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Cog className="h-5 w-5 text-brand-blue group-hover:rotate-90 transition-transform duration-500" />
                    </div>
                    <h3 className="font-bold text-brand-text leading-tight group-hover:text-brand-blue transition-colors">
                      {dept.name}
                    </h3>
                  </div>
                  <div className="flex items-center text-sm font-bold text-brand-blue">
                    View Department
                    <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
