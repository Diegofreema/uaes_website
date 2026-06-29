'use client';

import { motion } from 'framer-motion';
import { Cog, Users } from 'lucide-react';
import Image from 'next/image';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';
import { DownloadPdf } from '@/features/shared/components/download-pdf';

export default function ChemicalPetroleumEngineeringPage() {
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
              { label: 'Chemical & Petroleum' },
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
                Chemical &amp; Petroleum Engineering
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
                  Engr. Dr. Olalekan M. Adeloye
                </h3>
                <div className="space-y-1.5 text-sm font-medium text-brand-text/70">
                  <p className="text-brand-text/50">
                    COREN Registration Number R29444
                  </p>
                  <p>
                    <a
                      href="mailto:cpe@uaes.edu.ng"
                      className="text-brand-blue hover:underline"
                    >
                      cpe@uaes.edu.ng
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
                  href="https://uaes.edu.ng/img/announcement/CHEM%20Engrg%20BMAS.pdf"
                />
                <DownloadPdf
                  title="CCMASS Handbook"
                  href="https://uaes.edu.ng/img/announcement/Approved%20CCMAS%20B.Eng%20Agricultural%20and%20Biosystems%20Engineering.pdf"
                />
              </div>
            </motion.section>
          </div>

          {/* Specializations & Vision */}
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-start">
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="md:col-span-1 space-y-6"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Programs
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text mb-4">
                  Options of Specialization
                </h2>
                <div className="space-y-3">
                  <p className="text-sm font-medium text-brand-text/70 mb-4">
                    The Department has two B.Eng programs:
                  </p>
                  <div className="p-4 rounded-xl bg-brand-blue/5 border border-brand-blue/10">
                    <h3 className="font-bold text-brand-text text-sm">
                      B.Eng. Chemical Engineering
                    </h3>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-blue/5 border border-brand-blue/10">
                    <h3 className="font-bold text-brand-text text-sm">
                      B.Eng. Petroleum Engineering
                    </h3>
                  </div>
                </div>
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="md:col-span-2 space-y-8"
            >
              <div>
                <div className="inline-block px-3 py-1 mb-4 rounded-md bg-brand-blue text-white text-xs font-bold tracking-widest uppercase">
                  Chemical Engineering Program
                </div>
                <div className="space-y-8">
                  <div className="prose prose-brand max-w-none text-brand-text/75 bg-white rounded-3xl p-8 border border-brand-text/10 shadow-sm relative overflow-hidden group">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-blue"></div>
                    <div className="flex items-center gap-3 mb-3">
                      <h2 className="text-2xl font-black tracking-tight text-brand-text m-0">
                        Vision
                      </h2>
                    </div>
                    <p className="leading-relaxed m-0 text-brand-text/80">
                      To be internationally recognized as a centre for chemical
                      engineering education equipped with manpower and
                      facilities required for human development, invention,
                      research, environmental sustainability, and economic
                      development of a nation.
                    </p>
                  </div>

                  <div className="prose prose-brand max-w-none text-brand-text/75 bg-white rounded-3xl p-8 border border-brand-text/10 shadow-sm relative overflow-hidden group">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-blue/50"></div>
                    <div className="flex items-center gap-3 mb-3">
                      <h2 className="text-2xl font-black tracking-tight text-brand-text m-0">
                        Mission
                      </h2>
                    </div>
                    <p className="leading-relaxed m-0 text-brand-text/80">
                      To train engineers and equip them with the relevant
                      knowledge and skills through specific education, and
                      industrial training for the general development of the
                      country and world at large.
                    </p>
                  </div>

                  {/* Chem Eng History */}
                  <div className="prose prose-brand max-w-none text-brand-text/75 bg-white rounded-3xl p-8 border border-brand-text/10 shadow-sm">
                    <h2 className="text-2xl font-black tracking-tight text-brand-text mb-4">
                      Brief History and Background
                    </h2>
                    <p className="leading-relaxed mb-4">
                      Chemical Engineering Programme of the Department of
                      Chemical and Petroleum Engineering involves the
                      translation of molecular information into the discovery of
                      new products and processes. In the world today, chemical
                      engineers are well prepared for a rewarding career in
                      diverse range of industries and professional arenas.
                    </p>
                    <p className="leading-relaxed mb-4">
                      Chemical Engineering Programme commenced with the
                      admission of 2021/2022 set of students. Over the years,
                      students&apos; population has grown steadily. The
                      educational aim is to equip students with theoretical and
                      practical knowledge of chemical engineering and general
                      engineering principles involving design, production,
                      project implementation, maintenance, manufacturing
                      techniques and entrepreneurial skills.
                    </p>
                    <p className="leading-relaxed m-0">
                      Electives are provided to enable students acquire broader
                      knowledge of the disciplines. Thus, curriculum for the
                      programme is designed such that graduate of the department
                      is prepared for the above engineering duties, to meet the
                      national needs and for them to remain relevant.
                    </p>
                  </div>

                  {/* Chem Eng PEOs */}
                  <div className="bg-brand-blue/5 rounded-3xl p-8 border border-brand-blue/10">
                    <h2 className="text-2xl font-black tracking-tight text-brand-text mb-2">
                      Programme Educational Objectives (PEOs)
                    </h2>
                    <p className="text-brand-text/70 text-sm mb-6 leading-relaxed">
                      In line with the mission and vision of the Department and
                      that of the university, the Chemical Engineering Programme
                      has set the following educational objectives. It is
                      expected that graduates will be able to accomplish these
                      objectives within five years after graduation in their
                      various area of specialization:
                    </p>
                    <ul className="space-y-4">
                      <li className="flex gap-4 p-5 rounded-2xl bg-white border border-brand-text/10 shadow-sm hover:border-brand-blue/30 transition-colors">
                        <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue/10 flex items-center justify-center font-black text-brand-blue text-sm">
                          PEO1
                        </div>
                        <p className="text-brand-text/80 font-medium pt-2 text-sm">
                          Graduates with the required engineering and technology
                          skills needed in chemical industries, academics and
                          socio-economic development of the nation.
                        </p>
                      </li>
                      <li className="flex gap-4 p-5 rounded-2xl bg-white border border-brand-text/10 shadow-sm hover:border-brand-blue/30 transition-colors">
                        <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue/10 flex items-center justify-center font-black text-brand-blue text-sm">
                          PEO2
                        </div>
                        <p className="text-brand-text/80 font-medium pt-2 text-sm">
                          Chemical engineers with skills for planning, design,
                          installation, operation and organization management of
                          various industrial plants.
                        </p>
                      </li>
                      <li className="flex gap-4 p-5 rounded-2xl bg-white border border-brand-text/10 shadow-sm hover:border-brand-blue/30 transition-colors">
                        <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue/10 flex items-center justify-center font-black text-brand-blue text-sm">
                          PEO3
                        </div>
                        <p className="text-brand-text/80 font-medium pt-2 text-sm">
                          Disciplined and self-reliant chemical engineers who
                          could become global leader/representative in executing
                          engineering projects.
                        </p>
                      </li>
                      <li className="flex gap-4 p-5 rounded-2xl bg-white border border-brand-text/10 shadow-sm hover:border-brand-blue/30 transition-colors">
                        <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue/10 flex items-center justify-center font-black text-brand-blue text-sm">
                          PEO4
                        </div>
                        <p className="text-brand-text/80 font-medium pt-2 text-sm">
                          Engineers who would contribute to the overall
                          development of manufacturing industries and the
                          Nigerian economy in general.
                        </p>
                      </li>
                      <li className="flex gap-4 p-5 rounded-2xl bg-white border border-brand-text/10 shadow-sm hover:border-brand-blue/30 transition-colors">
                        <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue/10 flex items-center justify-center font-black text-brand-blue text-sm">
                          PEO5
                        </div>
                        <p className="text-brand-text/80 font-medium pt-1 text-sm">
                          Graduates who could train the younger engineers
                          through novel research bearing in mind the
                          environmental and economic implication with
                          articulated report writing.
                        </p>
                      </li>
                    </ul>
                    <p className="text-brand-text/60 italic text-xs mt-6 leading-relaxed">
                      The programme&apos;s educational objectives have been
                      structured for chemical engineering graduates to fulfil
                      stakeholders&apos; satisfaction or needs. These
                      stakeholders include industry advisors, professional
                      bodies (COREN/NUC/NSChE, etc.), academic staff, employers,
                      students. Alumnis will be consulted in next review. In
                      addition, the PEOs are consistent with the vision and
                      mission of the Institution and/or faculty and
                      stakeholders&apos; requirements.
                    </p>
                  </div>

                  {/* Chem Eng POs */}
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-black tracking-tight text-brand-text mb-2">
                        Programme Outcomes (POs)
                      </h2>
                      <p className="text-brand-text/70 text-sm leading-relaxed">
                        Programme Outcomes describe the knowledge, skills and
                        attitude that students are expected to acquire upon
                        graduation. The programme outcomes were developed
                        putting into consideration the programme educational
                        objectives. A graduate of chemical engineering programme
                        accredited by COREN is expected to have ability to:
                      </p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        'Apply knowledge of science, engineering and technology principles in solving engineering problems most especially chemical engineering problems.',
                        'Identify novel research with articulated report of the findings and analyse developmental and complex engineering problems reaching substantiated conclusions via science and engineering principles.',
                        'Recommend solutions to engineering related problems and design systems, bearing in mind the environmental, and socio-economic implications.',
                        'Carry out investigation into engineering problems using scientific and systematic research methods including design of experiments, analysis and interpretation of data, and synthesis of information to provide valid conclusions.',
                        'Identify and apply appropriate analytical techniques, and ICT tools, including prediction, modelling and optimization of engineering process and production, with an understanding of their operations.',
                        'Develop engineering programme that inform humanities and social sciences assess to societal, health, legal and cultural issue and are relevant to professional engineering practice.',
                        'Establish the impact of engineering practices and solutions to the society and environment for sustainable environment.',
                        'Adopt engineering ethics in engineering practice, including adherence to the COREN Engineers Code of Conducts.',
                        'Work as a team in every sector and function effectively as an individual and as a leader.',
                        'Comprehend engineering practices, report accordingly and communicate effectively for national developmental.',
                        'Display knowledge and understanding of engineering, organization management, and financial principles in every engineering sector.',
                        'Carry out independent and lifelong learning, resulting from engineering, science, technology, and societal changes.',
                      ].map((po, idx) => (
                        <div
                          key={idx}
                          className="flex gap-3 p-5 rounded-2xl bg-white border border-brand-text/10 shadow-sm"
                        >
                          <span className="font-bold text-brand-blue text-sm shrink-0 whitespace-nowrap">
                            PO {idx + 1}
                          </span>
                          <p className="text-brand-text/80 text-sm leading-relaxed">
                            {po}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Petroleum Engineering Program */}
              <div className="pt-8 mt-8 border-t border-brand-text/10">
                <div className="inline-block px-3 py-1 mb-4 rounded-md bg-teal-600 text-white text-xs font-bold tracking-widest uppercase">
                  Petroleum Engineering Program
                </div>
                <div className="space-y-8">
                  <div className="prose prose-brand max-w-none text-brand-text/75 bg-white rounded-3xl p-8 border border-brand-text/10 shadow-sm relative overflow-hidden group">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-600"></div>
                    <div className="flex items-center gap-3 mb-3">
                      <h2 className="text-2xl font-black tracking-tight text-brand-text m-0">
                        Vision
                      </h2>
                    </div>
                    <p className="leading-relaxed m-0 text-brand-text/80">
                      To train and produce engineers with relevant skills and
                      knowledge through ICT, industrial training, software
                      development and workshop that can empower the students for
                      self-development and the general well-being of our country
                      and the world at large.
                    </p>
                  </div>

                  <div className="prose prose-brand max-w-none text-brand-text/75 bg-white rounded-3xl p-8 border border-brand-text/10 shadow-sm relative overflow-hidden group">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-600/50"></div>
                    <div className="flex items-center gap-3 mb-3">
                      <h2 className="text-2xl font-black tracking-tight text-brand-text m-0">
                        Mission
                      </h2>
                    </div>
                    <p className="leading-relaxed m-0 text-brand-text/80">
                      To be internationally known as a centre of excellence for
                      petroleum engineering studies through research innovation
                      for green energy and sustainability, equipped with
                      manpower and facilities such as piping and fitting in oil
                      and gas industry for human development of the nation.
                    </p>
                  </div>

                  <div className="prose prose-brand max-w-none text-brand-text/75 bg-white rounded-3xl p-8 border border-brand-text/10 shadow-sm">
                    <h2 className="text-2xl font-black tracking-tight text-brand-text mb-4">
                      Brief History
                    </h2>
                    <p className="leading-relaxed m-0">
                      Petroleum Engineering is a very diverse profession that
                      finds application in many knowledge areas such as science,
                      technology, finance, management and ICT. In Science, there
                      are applications in areas from Biology to Chemistry and
                      Mathematics and Engineering Science. To be equipped for
                      the challenges of the 21st Century complex and
                      real-national and world problems, Petroleum engineers must
                      develop engineering problem-solving skills, strong
                      synthetic and analytical skills.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>

          {/* Administrative Structure */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-black tracking-tight text-brand-text text-center">
              Departmental Administrative Structure
            </h2>
            <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden border border-brand-text/10 shadow-lg bg-white p-4">
              <div className="relative w-full rounded-2xl overflow-hidden bg-brand-text/5 flex items-center justify-center">
                <Image
                  src="/chemical.png"
                  alt="Departmental Organogram"
                  width={1200}
                  height={800}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
