'use client';

import { motion } from 'framer-motion';
import { Cog, Users } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';
import { DownloadPdf } from '@/features/shared/components/download-pdf';

export default function MechanicalEngineeringPage() {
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
              { label: 'Mechanical' },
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
                Mechanical Engineering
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
                  Engr. Dr. Paul Ogheneochuko Ohwofadjeke
                </h3>
                <div className="inline-block px-2.5 py-1 rounded-md bg-brand-blue/10 text-brand-blue text-xs font-bold mb-3">
                  Senior Lecturer
                </div>
                <div className="space-y-1.5 text-sm font-medium text-brand-text/70">
                  <p>
                    PhD (2021), M.ENG (2016), BSc (2012) in Mechanical
                    Engineering
                  </p>
                  <p className="text-brand-text/50">COREN (R50078), MNSE</p>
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
                  href="https://uaes.edu.ng/img/announcement/MECHANICAL%20ENEGINEERING.pdf"
                />
                <DownloadPdf
                  title="CCMASS Handbook"
                  href="https://uaes.edu.ng/img/announcement/CCMAS%20HABNDBOOK%20FOR%20MECHANICAL%20ENGINEERING.pdf"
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
                  The vision of the Department of Mechanical Engineering is to
                  be a department with the prowess to produce students who will
                  make our university proud in creativeness and innovativeness
                  to the full of technologically driven industrial inspiration.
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
                  The mission of the Department of Mechanical Engineering is to
                  apply the international best practices in our staff to educate
                  our students with the most current digital and scientific
                  modern technology in such a way that they are both
                  theoretically and practically sound. Also, it is the priority
                  of the department to shape our students to compete with their
                  counterparts in any university globally.
                </p>
              </div>
            </motion.section>
          </div>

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
                Background
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                Brief History of the Department
              </h2>
            </div>
            <div className="prose prose-brand max-w-none text-brand-text/75 bg-white rounded-3xl p-8 md:p-10 border border-brand-text/10 shadow-sm leading-relaxed">
              <p>
                University of Agriculture and Environmental Sciences (UAES),
                Umuagwo is a public University established by an Act of Imo
                State Parliament Law No. 4 of 2019 and Amended Law No. 7 of
                2020, official Gazette No. 20, Vol. 44. The University is
                approved and licensed by the National Universities Commission
                (NUC) as the 49th State University in Nigeria and 171st in the
                Federation, in 2019, to run 29 programs under five faculties and
                one of it is the faculty of Engineering.
              </p>
              <p>
                Engineering is the application of the principles of mathematics
                and physical sciences to the solution of problems associated
                with physical materials, with a view to combating the forces of
                nature, for the benefit of mankind. Engineering is one of the
                few vocations recognized worldwide as a profession. Any aspiring
                student who wants to make a career in Engineering profession
                must ask himself (herself) these two questions: &quot;why be an
                engineer?&quot; and &quot;what does it take to be an
                Engineer?&quot; The first question needs to be explained to
                him/her in such a manner that would enable him/her appreciate
                what an engineer does. As an Engineer, you get a chance to solve
                important problems confronting your communities, local
                government areas, cities, countries and the world at large. And
                for what it takes to be an Engineer; it is important to state
                that not any kind of person can study Engineering. Curiosity to
                solve problems makes you a great Engineer with proper command of
                mathematics and physical sciences.
              </p>
              <p>
                There is a specific branch of Engineering for every interest so
                as to nurture Engineers with requisite knowledge in any chosen
                branch. Here at the Faculty of Engineering, University of
                Agriculture and Environmental Sciences, Umuagwo, Imo State, we
                presently have five departments in engineering namely: Chemical
                and Petroleum, Mechanical, Civil, Electrical/Electronics,
                Agricultural and Biosystems engineering. Considering the blue
                prints of the faculty, there is every opportunity for our
                programs to grow in number and strength to meet new challenges
                and societal needs.
              </p>

              <div className="mt-8 pt-8 border-t border-brand-text/10">
                <h3 className="text-2xl font-black text-brand-text mb-4">
                  Focus of Mechanical Engineering
                </h3>
                <p>
                  Mechanical engineering is the application of the principles of
                  physics (namely of motion, energy, and force), mathematics,
                  materials science and engineering problem-solving techniques
                  to the design, analysis, manufacture, operation and
                  maintenance of mechanical systems while ensuring competitive
                  costing, safety, reliability and efficiency of such systems.
                  The mechanical engineering discipline employs contemporary
                  design tools such as computer-aided design (CAD),
                  computer-aided manufacturing (CAM), and product lifecycle
                  management tools to analyse and design a wide variety of
                  systems.
                </p>
                <p className="mt-4 mb-6">
                  This curriculum is designed in line with contemporary global
                  trends in Mechanical Engineering education; emphasizing
                  development of materials, mass, momentum and energy balances
                  leading to the geometric description of conservation laws of
                  nature. These lead to several important constitutive models
                  and multi-physics in special fields such as:
                </p>

                <ul className="space-y-4 font-medium text-brand-text/80">
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 mt-0.5 shrink-0 rounded-full bg-brand-blue/10 flex items-center justify-center font-bold text-brand-blue text-xs">
                      A
                    </div>
                    <p className="m-0 pt-0.5">
                      <strong>
                        Linear and nonlinear mechanics Applied (solid) Mechanics
                      </strong>{' '}
                      (involving the analysis of the behaviour of solid bodies
                      subjected to external loads, stresses and/or vibrations
                      and using the information in the design and
                      manufacture/construction of such bodies).
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 mt-0.5 shrink-0 rounded-full bg-brand-blue/10 flex items-center justify-center font-bold text-brand-blue text-xs">
                      B
                    </div>
                    <p className="m-0 pt-0.5">
                      <strong>Fluid Mechanics</strong> (involving the analysis
                      of the behaviour of liquids and gases and employing the
                      knowledge in the design and development of machinery and
                      systems that can and/or do influence that behaviour –
                      pumps, fans, turbines, piping systems, et cetera).
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 mt-0.5 shrink-0 rounded-full bg-brand-blue/10 flex items-center justify-center font-bold text-brand-blue text-xs">
                      C
                    </div>
                    <p className="m-0 pt-0.5">
                      <strong>Thermal Engineering</strong> [including
                      Thermodynamics and Heat Transfer] (involving the analysis
                      of the conversion of thermal energy into work and/or other
                      forms of energy and thermal energy transport and employing
                      this knowledge in the design and development of energy
                      conversion devices and systems, e.g., power plants,
                      engines, heating, ventilation &amp; air conditioning
                      (HVAC) systems, etc.).
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 mt-0.5 shrink-0 rounded-full bg-brand-blue/10 flex items-center justify-center font-bold text-brand-blue text-xs">
                      D
                    </div>
                    <p className="m-0 pt-0.5">
                      <strong>
                        Mechanical Design and Manufacturing Engineering
                      </strong>{' '}
                      (covering the full range of mechanical-based products and
                      systems); arising from the above engineering sciences
                      synthesized together into modern software solutions of the
                      resulting complex equations that, added to 3D Solid
                      models, simulation analysis and optimization produce
                      useful design tools.
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 mt-0.5 shrink-0 rounded-full bg-brand-blue/10 flex items-center justify-center font-bold text-brand-blue text-xs">
                      E
                    </div>
                    <p className="m-0 pt-0.5">
                      <strong>
                        Industrial Engineering and Management Science.
                      </strong>
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Philosophy & Objectives */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Our Approach
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text max-w-2xl">
                The Philosophy and Objectives of Mechanical Engineering
                Programme
              </h2>
            </div>
            <div className="prose prose-brand max-w-none text-brand-text/75 bg-white rounded-3xl p-8 md:p-10 border border-brand-text/10 shadow-sm leading-relaxed">
              <h3 className="text-2xl font-black text-brand-text mb-4">
                Philosophy
              </h3>
              <p>
                The philosophy of the programme is to produce self-reliant and
                confident graduates who can bring their academic and practical
                backgrounds to bear on the problems of industry and the larger
                Nigerian society. The academic programme has been planned to
                challenge and encourage students towards developing ingenuity
                and originality in problem solving.
              </p>
              <p>
                The cornerstone of this is an early grounding in the basic
                engineering sciences and a strong emphasis on applied design in
                later years. To achieve the goals and objectives of the National
                Policy on Industrialisation and Self-Reliance, the Engineering
                and Technology education is geared towards:
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 my-6 font-medium text-brand-text/80">
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  The development of a thorough practice in engineering and
                  technology training.
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  Broad-based training in general Engineering and Technology at
                  the early stages of the programme.
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  Practical application of Engineering, Technology and
                  Manufacturing Processes.
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  Provide adequate training in human and organizational behavior
                  and management.
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  Introduction to entrepreneurial education and training.
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  Close association of the programme with industries in the
                  country.
                </li>
              </ul>

              <div className="mt-8 pt-8 border-t border-brand-text/10">
                <h3 className="text-xl font-bold text-brand-text mb-4">
                  Objectives
                </h3>
                <p className="mb-6">Our graduates are equipped to:</p>
                <div className="grid gap-3 font-medium text-brand-text/80">
                  {[
                    'Actively engage in engineering practice or in other fields, such as education, science, business, public policy, politics or governance for sustainable development.',
                    'Retain intellectual curiosity that will motivate them to pursue meaningful lifelong learning via graduate education in engineering or related fields, participation in professional development and/or industrial training courses, and/or obtain engineering certification.',
                    'Develop successful careers as mechanical engineers and apply their mechanical engineering education to address the full range of technical and societal problems with professional engineering competence, creativity, imagination, confidence and responsibility.',
                    'Occupy positions of increasing responsibility and/or assignments and aspire to positions of leadership within their profession for enhanced community participation and qualitative service delivery.',
                    'Exhibit the highest ethical and professional standards.',
                  ].map((obj, idx) => (
                    <div
                      key={idx}
                      className="flex gap-3 items-start p-4 rounded-xl bg-brand-blue/5 border border-brand-blue/10"
                    >
                      <div className="h-6 w-6 mt-0.5 shrink-0 rounded-full bg-brand-blue/20 flex items-center justify-center font-bold text-brand-blue text-xs">
                        {idx + 1}
                      </div>
                      <p className="text-sm m-0 leading-relaxed pt-0.5">
                        {obj}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
