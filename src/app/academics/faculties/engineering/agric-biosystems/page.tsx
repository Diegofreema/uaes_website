'use client';

import { motion } from 'framer-motion';
import { Cog, CheckCircle, Users } from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';
import { DownloadPdf } from '@/features/shared/components/download-pdf';

const MAJOR_AREAS = [
  'Farm Power and Machinery Engineering',
  'Soil and Water Resources Engineering',
];

export default function AgricBiosystemsEngineeringPage() {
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
              { label: 'Agriculture & Biosystems' },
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
                Agriculture &amp; Biosystems Engineering
              </span>
            </h1>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-16 md:py-24">
        <div className="container px-4 md:px-8 mx-auto max-w-5xl space-y-16">
          {/* HOD Profile */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-text/10 bg-white p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start shadow-sm"
          >
            <div className="h-16 w-16 rounded-2xl bg-brand-blue/10 flex items-center justify-center shrink-0">
              <Users className="h-8 w-8 text-brand-blue" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Head of Department
              </p>
              <h3 className="text-2xl font-black tracking-tight text-brand-text mb-3">
                Engr. Prof. Gregory C. Obiechefu
              </h3>
              <div className="space-y-1.5 text-sm font-medium text-brand-text/70">
                <p>
                  B.Eng. (Agricultural Engineering; Soil and Water Option) UNN
                </p>
                <p>
                  Ph.D. (Agricultural Engineering; Soil and Water Option)
                  Cranfield University, Bedford, England, UK.
                </p>
                <p className="text-brand-text/50 pt-1">
                  MNSE, R.Engr. COREN Registration (R3913)
                </p>
              </div>
            </div>
          </motion.section>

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
                History of the Department
              </h2>
            </div>
            <div className="prose prose-brand max-w-none text-brand-text/75 leading-relaxed bg-white rounded-3xl p-8 md:p-10 border border-brand-text/10 shadow-sm space-y-5 cursor-text selection:bg-brand-blue/20">
              <p>
                The Department of Agricultural and Biosystems Engineering at the
                University of Agriculture and Environmental Sciences is part of
                the Faculty of Engineering. The Department collaborates with
                other departments in the University in teaching and research.
                The Department has workshop and laboratory facilities that are
                equipped with modern and state of the art facilities. The
                Department has a research farm which is used for field
                experimentation and testing of agricultural implements.
              </p>
              <p>
                The Department started as Water and Irrigation Engineering but
                was later changed to Agricultural and Biosystems Engineering in
                2023. The laudable initiative was aimed at accommodating other
                options that were hitherto not included. Water and Irrigation
                Engineering commenced with the admission of the 2021/2022 set.
              </p>
              <p>
                Agricultural and Biosystems Engineering thereafter, commenced
                with the admission of the 2023/2024 set. The departments in the
                faculty offer the same courses at Levels 100 and 200 except for
                the introductory courses for each of the programmes at 200 level
                second semester. Electives are provided to enable students to
                acquire broader knowledge of the disciplines. Thus, curriculum
                for the programmes is designed such that graduates of the
                Department will be well equipped with both theoretical and
                practical skills.
              </p>
            </div>
          </motion.section>

          {/* Philosophy */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Mission
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                Philosophy of the Department
              </h2>
            </div>
            <div className="prose prose-brand max-w-none leading-relaxed bg-brand-text text-white rounded-3xl p-8 md:p-10 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:bg-brand-blue/30 transition-colors duration-500 pointer-events-none" />
              <p className="relative z-10 text-white/80">
                Agricultural and Biosystems engineering encompasses the
                application of all engineering knowledge to solving problems
                encountered in agricultural production, handling and processing
                of biological materials for food, feed, fibre and fuel. The
                programme is designed to prepare students for careers in machine
                systems: design and provision of power for agricultural machines
                including renewable energies and design of machines for crop and
                livestock production; processing systems for food, biofuels and
                other by-products: crop processing and storage and post-harvest
                handling; natural resources system: irrigation and drainage,
                erosion control and water conservation; environmental system:
                farm structures, waste remediation and farm electrification;
                biological system: sensors, controls and computer models to
                monitor biological processes and conversion of bio-based
                resources to food, fuel and others. It is thus very wide and all
                encompassing.
              </p>
            </div>
          </motion.section>

          {/* Curriculum Overview */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Academics
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                Overview of Curriculum
              </h2>
            </div>
            <div className="prose prose-brand max-w-none text-brand-text/75 leading-relaxed bg-white rounded-3xl p-8 md:p-10 border border-brand-text/10 shadow-sm cursor-text selection:bg-brand-blue/20">
              <p>
                Agricultural and Biosystems Engineering curriculum contains
                courses that will produce Agricultural and Biosystems Engineers
                that will be globally competitive in a world that is now a
                knowledge-based economy. The desired and required competences in
                biological systems, process instrumentation and control,
                application of robots and drones to agriculture, irrigation and
                drainage, machine development, renewable energy and food process
                systems are supported by this new curriculum.
              </p>
              <p className="mt-4">
                The curriculum emphasises courses such as soil and water
                conservation, soil mechanics, farm management and environmental
                control, project management, software engineering and design of
                machines and structural elements. Other courses include
                instrumentation and measurement, biosystems engineering, solid
                modelling and environmental and social impact analysis.
              </p>
              <p className="mt-4 font-medium text-brand-text/90">
                Agricultural and Biosystems Engineers will now have the skills
                to be gainfully employed as Design Engineers, Test Engineers,
                Product Engineers, Quality Control Engineers, Energy Engineers
                and Advisors, Machinery Maintenance Engineers, Waste Management
                Engineers, and Irrigation and Drainage Engineers.
              </p>
              <p className="mt-4 text-sm text-brand-text/60 italic">
                The new curriculum compares well with those of top global
                agricultural and biosystems engineering institutions. In all,
                the new features of agricultural engineering and its transition
                to biosystems engineering are captured in this curriculum.
              </p>
            </div>
          </motion.section>

          {/* Major Areas (Partial List so far) */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-black tracking-tight text-brand-text">
              Major Areas of Study Focus
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {MAJOR_AREAS.map((area, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-5 rounded-2xl bg-brand-blue/5 border border-brand-blue/10"
                >
                  <CheckCircle className="h-5 w-5 text-brand-blue shrink-0" />
                  <span className="font-bold text-brand-text">{area}</span>
                </div>
              ))}
            </div>
          </motion.section>
          {/* Vision */}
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
                Programme Vision
              </h2>
            </div>
            <div className="prose prose-brand max-w-none text-brand-text/75 leading-relaxed bg-white rounded-3xl p-8 md:p-10 border border-brand-text/10 shadow-sm">
              <p>
                Our vision is to provide innovative solutions applying science
                and technology in shaping the future of Agricultural and
                Biosystems Engineering through excellence in education,
                research, and industrial collaboration. The department creates a
                dynamic environment which encourages critical thinking,
                creativity and ethical leadership to address global challenges
                in agriculture, environment and food security. Leveraging on
                cutting-edge research and industrial partnerships, producing
                outstanding manpower equipped with modern innovative skills to
                drive a sustainable and virile society is our watch word.
              </p>
            </div>
          </motion.section>

          {/* Educational Objectives (PEOs) */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Goals
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                Programme Educational Objectives (PEOs)
              </h2>
              <p className="mt-2 text-brand-text/70 max-w-3xl">
                In support of our mission and that of the university, the
                department has set the following objectives. It is anticipated
                that graduates will be able to accomplish these objectives
                within five years after graduation:
              </p>
            </div>
            <div className="grid gap-4">
              {[
                {
                  id: 'PEO1',
                  text: 'Exhibit Engineering knowledge and skills to solving complex agricultural engineering problems.',
                },
                {
                  id: 'PEO2',
                  text: 'Engage in teamwork to enhance interpersonal skills and professional development.',
                },
                {
                  id: 'PEO3',
                  text: 'Demonstrate professionalism in a culturally diverse environment.',
                },
                {
                  id: 'PEO4',
                  text: 'Engage in lifelong learning with skills in research and knowledge acquisition geared towards solving societal engineering problems in a sustainable manner.',
                },
                {
                  id: 'PEO5',
                  text: 'Exhibit technical, managerial, and financial skills necessary for entrepreneurship.',
                },
              ].map((peo, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 p-6 rounded-2xl bg-white border border-brand-text/10 shadow-sm hover:border-brand-blue/30 transition-colors"
                >
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue/10 flex items-center justify-center font-black text-brand-blue text-sm">
                    {peo.id}
                  </div>
                  <p className="text-brand-text/80 font-medium pt-2">
                    {peo.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Administrative Structure (Organogram Placeholder) */}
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
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-brand-text/5 flex items-center justify-center">
                {/* 
                     Placeholder for Figure 1: Departmental Organogram.
                     Once the specific organogram image is provided, replace this div with an <Image />.
                 */}
                <p className="text-brand-text/40 font-bold uppercase tracking-widest">
                  Figure 1: Departmental Organogram
                </p>
              </div>
            </div>
          </motion.section>

          {/* Programme Outcomes (POs) */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Outcomes
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                Programme Outcomes (POs)
              </h2>
              <p className="mt-2 text-brand-text/70 max-w-3xl">
                Programme Outcomes describe what students are expected to know
                and be able to do by the time of graduation. These relate to the
                knowledge, skills, and attitudes that students acquire as they
                progress through the programme.
              </p>
            </div>

            <div className="space-y-6">
              {/* PO1 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO1
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Engineering Knowledge
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Apply knowledge of mathematics, science, engineering
                        fundamentals, and an engineering specialization to the
                        solution of developmental and complex engineering
                        problems.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO1.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate ability to identify and apply knowledge and
                        technique in mathematics, science, and engineering to
                        solve engineering problems.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO2 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO2
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Problem Analysis
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Identify, formulate, research literature, and analyze
                        developmental and complex engineering problems reaching
                        substantiated conclusions using first principles of
                        mathematics, natural sciences, and engineering sciences.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO2.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate ability to solve problems by concepts
                        through the integration of mathematics, science, and
                        engineering.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO2.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate skill in identifying vital information from
                        resources in solving problems.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO2.3
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate skill and appropriate technique and
                        ingenuity in solving developmental or engineering
                        problems.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO3 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO3
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Design/Development of Solutions
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Proffer solutions for developmental or complex
                        engineering problems and design systems, components, or
                        processes that meet specified needs with appropriate
                        consideration for public health and safety, cultural,
                        societal, and environmental considerations.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO3.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate understanding of the impact of engineering
                        decisions and solutions to societal issues.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO3.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate understanding of solutions to cultural
                        diversity based on our local context in Nigeria.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO3.3
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate knowledge of the implications of engineering
                        designs and solutions to the public health and safety of
                        all.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO4 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO4
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Investigation
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Conduct investigation into developmental or complex
                        problems using research-based knowledge and research
                        methods including design of experiments, analysis and
                        interpretation of data, and synthesis of information to
                        provide valid conclusions.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO4.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate ability to appropriately set-up and conduct
                        experiment to understand and extract underlining and
                        fundamental principles.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO4.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate ability to apply statistical tools in
                        designing and analyzing experiments.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO4.3
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate skill in applying the appropriate research
                        method in solving engineering problems.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO5 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO5
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Modern Tools Usage
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Create, select, and apply appropriate techniques,
                        resources and modern engineering and ICT tools,
                        including prediction, modelling and optimization to
                        developmental and complex engineering activities, with
                        an understanding of the limitations.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO5.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate an understanding of the inherent limitations
                        of software (application) tools, and analytical and
                        numerical techniques.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO5.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate ability to identify and apply appropriate
                        technique in investigating and solving problems of
                        engineering relevance.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO5.3
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate capability and proficiency in using modern
                        and ICT tools to solve engineering problems.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO6 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO6
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        The Engineer and Society
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Apply reasoning informed by contextual knowledge
                        including Humanities and Social Sciences to assess
                        societal, health, safety, legal and cultural issues and
                        the consequent responsibilities relevant to professional
                        engineering practice.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO6.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate awareness of legal implications of
                        professional engineering practice.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO6.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate understanding of the required contribution
                        of engineers to the society.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO7 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO7
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Environment &amp; Sustainability
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Understand the impact of professional engineering
                        solutions in societal and environmental contexts and
                        demonstrate knowledge of and need for sustainable
                        development.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO7.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate an understanding of the impact of
                        engineering solutions on the society and environment.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO7.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate ability to recognize and evaluate the
                        ethical dilemmas that may arise in the workplace.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO8 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO8
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Ethics
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Apply ethical principles and commit to professional
                        ethics and responsibilities and norms of engineering
                        practice, including adherence to the COREN Engineers
                        Code of Conducts.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO8.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate knowledge and understanding of the COREN
                        Engineers Code of Conduct.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO8.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate ability to apply professional
                        responsibilities and norms of engineering practice.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO8.3
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate understanding and appreciation of diversity.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO9 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO9
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Individual &amp; Teamwork
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Function effectively as an individual, and as a member
                        or leader in diverse teams and in multi-disciplinary
                        settings.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO9.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate knowledge and understanding in completing
                        set goals and plan tasks.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO9.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate understanding in apply, using skills
                        acquired to examine and adopt ideas as a member or team
                        lead.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO9.3
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate the ability to work with other engineering
                        discipline or multi-disciplinary settings.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO10 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO10
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Communication
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Communicate effectively on developmental or complex
                        engineering activities with the engineering community
                        and with society at large, such as being able to
                        comprehend and write effective reports and design
                        documentation, make effective presentations, and give
                        and receive clear instructions.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO10.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate the skills to communicate within the
                        engineering society and outside engineering profession.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO10.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate the ability to make presentations and be
                        able to communicate the society at large.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO10.3
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate the ability to use appropriate presentation
                        medium for proper communication and receive clear
                        instructions.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO11 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO11
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Project Management &amp; Finance
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Demonstrate knowledge and understanding of engineering,
                        management and financial principles and apply these to
                        one&apos;s own work, as a member and leader in a team,
                        to manage projects and in multi-disciplinary
                        environments.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO11.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate the ability to conduct, manage and execute
                        projects in multi-disciplinary areas.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO11.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate the ability to work within the budget when
                        executing a project for proper management.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO11.3
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate recognition or the skills needed for project
                        management.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PO12 */}
              <div className="rounded-3xl border border-brand-text/10 bg-white shadow-sm overflow-hidden">
                <div className="bg-brand-blue/5 p-6 border-b border-brand-text/10">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-blue text-white flex items-center justify-center font-black text-sm">
                      PO12
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-text text-lg">
                        Lifelong Learning
                      </h3>
                      <p className="text-brand-text/70 text-sm mt-1">
                        Recognize the need for, and have the preparations and
                        ability to engage in independent and lifelong learning
                        in the broadest context of technological and social
                        changes.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-4">
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO12.1
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate the ability to learn new technology or
                        techniques that will be used for solving life problems
                        and professional development activities.
                      </p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="text-brand-blue font-bold text-sm shrink-0 mt-0.5">
                        PO12.2
                      </span>
                      <p className="text-brand-text/80 text-sm leading-relaxed">
                        Demonstrate the ability to apply the knowledge acquired
                        from teaching, professional journals, and industry
                        publications to improve processes and systems.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Graduate Abilities */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Expectations
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                Graduate Abilities
              </h2>
              <p className="mt-2 text-brand-text/70 max-w-3xl">
                At the end of the program, our graduates will be equipped with
                the ability to:
              </p>
            </div>
            <div className="bg-white rounded-3xl border border-brand-text/10 shadow-sm p-8 md:p-10">
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
                {[
                  'Apply knowledge of mathematics, science, and engineering fundamentals to solve problems in Agricultural and Biosystems Engineering.',
                  'Design and conduct experiments, as well as analyze and interpret data to evaluate product or process systems.',
                  'Design and develop product or process systems, components, or processes that meet desired specifications and performance requirements, considering factors such as safety, reliability, and cost-effectiveness.',
                  'Use modern engineering tools, software, and equipment to model, simulate, and analyze process systems, and to design and produce engineering documentation.',
                  'Function effectively as a member or leader of a multidisciplinary team, understanding the importance of teamwork, collaboration, and effective communication.',
                  'Demonstrate an understanding of professional and ethical responsibilities in Agricultural and Biosystems Engineering practice, and the impact of engineering solutions in societal, environmental, and economic contexts.',
                  'Recognize the need for, and engage in, lifelong learning, keeping up with advancements and pursuing professional development opportunities.',
                  'Communicate effectively, both orally and in writing, using appropriate technical language and visual aids to convey technical information to different audiences.',
                  'Understand the impact of Agricultural and Biosystems engineering solutions on global issues, and the need for sustainable and ethical practices.',
                  'Demonstrate knowledge and understanding of contemporary issues, including emerging technologies, industry trends, and professional standards.',
                ].map((ability, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="h-6 w-6 mt-0.5 shrink-0 rounded-full bg-brand-blue/10 flex items-center justify-center font-bold text-brand-blue text-xs">
                      {idx + 1}
                    </div>
                    <p className="text-brand-text/80 text-sm leading-relaxed">
                      {ability}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.section>

          {/* Admission Requirements & Details Split */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-16">
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Admissions
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text mb-4">
                  Basic Admission Requirements for B.ENG
                </h2>
                <div className="space-y-6 text-brand-text/80 leading-relaxed text-sm">
                  <div className="p-6 rounded-2xl bg-brand-blue/5 border border-brand-blue/10">
                    <h3 className="font-bold text-brand-text text-base mb-2">
                      UME Admission
                    </h3>
                    <p>
                      The minimum admission requirement for Engineering and
                      Technology disciplines is passes at credit level in the
                      Senior Secondary School final year examination or GCE
                      &apos;O&apos; Level in five subjects including
                      Mathematics, English Language, Physics and Chemistry.
                      Candidates are also required to have an acceptable pass in
                      UME.
                    </p>
                    <p className="mt-2 text-brand-blue font-medium">
                      * It is also desirable for candidates to have Further
                      Mathematics and Technical Drawing at credit levels. Such
                      candidates shall have an added advantage.
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl bg-brand-text/5 border border-brand-text/10">
                    <h3 className="font-bold text-brand-text text-base mb-2">
                      Direct Entry
                    </h3>
                    <p>
                      For Direct Entry, candidates must have passes in
                      Mathematics, Physics and Chemistry at GCE &apos;A&apos;
                      level or equivalent. Holders of OND and HND at minimum of
                      upper credit level are eligible for consideration for
                      admission into 200 and 300 levels respectively.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            <div className="space-y-12">
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="space-y-6"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                    Programme Length
                  </p>
                  <h2 className="text-2xl font-black tracking-tight text-brand-text">
                    Minimum Duration
                  </h2>
                </div>
                <div className="prose prose-brand max-w-none text-brand-text/75 leading-relaxed bg-white rounded-3xl p-8 border border-brand-text/10 shadow-sm text-sm">
                  <p>
                    The minimum duration of Engineering and Technology
                    programmes is <strong>five (5) academic sessions</strong>{' '}
                    for candidates who enter with Senior Secondary School
                    Certificate or GCE &apos;O&apos; Level qualifications.
                  </p>
                  <p>
                    Candidates with relevant passes in Mathematics, Physics and
                    Chemistry at GCE &apos;A&apos; Level or equivalent will
                    spend a minimum of{' '}
                    <strong>four (4) academic sessions</strong> provided that
                    they satisfy all the other University requirements.
                  </p>
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="space-y-6"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                    Resources
                  </p>
                  <h2 className="text-2xl font-black tracking-tight text-brand-text">
                    Our Handbooks
                  </h2>
                </div>
                <div className="grid gap-4">
                  <DownloadPdf
                    href="https://uaes.edu.ng/img/announcement/Agricultural%20and%20Biosystem%20Engineering.pdf"
                    title="BMASS Handbook"
                  />
                  <DownloadPdf
                    href="https://uaes.edu.ng/img/announcement/Approved%20CCMAS%20B.Eng%20Agricultural%20and%20Biosystems%20Engineering.pdf"
                    title="CCMASS Handbook"
                  />
                </div>
              </motion.section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
