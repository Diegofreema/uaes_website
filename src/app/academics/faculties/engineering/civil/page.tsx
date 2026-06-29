'use client';

import { motion } from 'framer-motion';
import { Cog, Users } from 'lucide-react';
import Image from 'next/image';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';
import { DownloadPdf } from '@/features/shared/components/download-pdf';

export default function CivilEngineeringPage() {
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
              { label: 'Civil' },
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
                Civil Engineering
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
                Engr. Prof. Joachim Chinonyerem Osuagwu
              </h3>
              <div className="space-y-1.5 text-sm font-medium text-brand-text/70">
                <p>B.Eng, M.Eng, Ph.D</p>
                <p className="text-brand-text/50 pt-1">
                  COREN Registration Number: R.7,930
                </p>
              </div>
            </div>
          </motion.section>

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
                  To be a global leader in Civil Engineering education,
                  research, and innovation, driving technological advancements
                  and shaping the future of students, the host community, and
                  society through the discovery, dissemination, and application
                  of cutting-edge engineering solutions.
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
              <div className="prose prose-brand max-w-none text-brand-text/75 leading-relaxed bg-brand-text rounded-3xl p-8 shadow-xl relative overflow-hidden group h-full">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:bg-brand-blue/30 transition-colors duration-500 pointer-events-none" />
                <p className="relative z-10 text-white/80 m-0">
                  The Civil Engineering Department is committed to providing a
                  conducive environment for teaching, research, and innovation,
                  equipping graduates with technical expertise, leadership
                  skills, and entrepreneurial mindset to drive technological
                  advancements, industrial growth, and societal development.
                  Through industry collaboration, technology transfer, and
                  community service, the department aims to produce engineers
                  who contribute to national and global progress.
                </p>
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
                  src="/civil.png"
                  alt="Departmental Organogram"
                  width={1200}
                  height={800}
                  className="w-full h-auto object-contain"
                />
              </div>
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
                Our Approach
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                Philosophy of the Department
              </h2>
            </div>
            <div className="prose prose-brand max-w-none text-brand-text/75 bg-white rounded-3xl p-8 md:p-10 border border-brand-text/10 shadow-sm leading-relaxed">
              <p>
                To achieve the national goals and objectives of
                industrialization and self-reliance, the Civil Engineering
                education should be geared towards:
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 my-6 font-medium text-brand-text/80">
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  The development of a thorough practice in training
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  Early broad-based training in general Engineering
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  Practical application of Civil Engineering, and Development
                  Processes.
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  Adequate training in human and organizational behaviour
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  Introduction to entrepreneurial education and training
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  Close association of the Civil Engineering with developments
                  in the country.
                </li>
              </ul>
              <p>
                The general philosophy therefore is to produce graduates with
                high academic standard and adequate practical background in
                Civil Engineering for self-employment as well as being of
                immediate value to Communities and the Country in general.
              </p>
              <p className="mt-4">
                Civil Engineers are involved in harnessing natural resources for
                various end-uses such as shelter, water supply, sanitation,
                transportation, environmental protection, and infrastructure
                development. They contribute to the planning, design,
                construction, and maintenance of systems and structures for
                housing, water management, waste treatment, transportation
                networks, and public safety. They are primarily concerned with
                the processes of development, management, transformation, and
                sustainable utilization of natural and built environments.
              </p>

              <div className="mt-8 pt-8 border-t border-brand-text/10">
                <h3 className="text-xl font-bold text-brand-text mb-4">
                  Aims and Objectives
                </h3>
                <p className="mb-6">
                  The general aims and objectives of Civil Engineering training
                  should align with the realization of national needs and
                  aspirations, particularly in relation to infrastructural
                  development and sustainable environmental management. The
                  benchmark statements provide the minimum academic standards
                  required to meet these goals and to produce graduates in Civil
                  Engineering with a solid academic foundation and practical
                  skills, capable of meeting the demands of a developing
                  economy. Such graduates must therefore be resourceful,
                  innovative, knowledgeable, and able to perform the following
                  functions:
                </p>
                <div className="grid gap-3">
                  {[
                    'To design Civil Engineering projects and supervise their construction, ensuring safety, durability, and environmental compatibility.',
                    'To plan, design, and construct infrastructure such as buildings, roads, bridges, dams, water supply and wastewater systems.',
                    'To develop new construction materials, structural systems, and sustainable building techniques for improved performance and efficiency.',
                    'To manage and maintain civil infrastructure so that it operates effectively and safely within the local environment.',
                    'To adapt and apply global engineering practices and technologies to address local infrastructure challenges.',
                    'To demonstrate independent thinking, sound professional judgment, and the ability to lead and take responsibility for complex engineering tasks.',
                    'To efficiently manage human resources, finances, materials, and construction equipment in engineering projects.',
                    'To enhance indigenous construction techniques and technologies to improve local problem-solving capabilities.',
                  ].map((aim, idx) => (
                    <div
                      key={idx}
                      className="flex gap-3 items-start p-4 rounded-xl bg-brand-text/5"
                    >
                      <div className="font-bold text-brand-blue/70 text-sm mt-0.5 shrink-0">
                        (
                        {
                          ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'][
                            idx
                          ]
                        }
                        )
                      </div>
                      <p className="text-sm m-0 text-brand-text/80">{aim}</p>
                    </div>
                  ))}
                </div>
              </div>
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
              <div className="mt-4 prose prose-brand max-w-none text-brand-text/75 leading-relaxed bg-brand-blue/5 rounded-3xl p-8 border border-brand-blue/10">
                <p className="m-0">
                  The Bachelor of Engineering (B.Eng) degree in Civil
                  Engineering aligns with the vision and mission of University
                  of Agriculture and Environmental Sciences. The program is
                  designed to produce graduates who contribute to national
                  development, foster an environment that promotes scientific
                  and engineering knowledge, and address real-world challenges
                  in both the developing economy and globally. Graduates are
                  expected to be able to attain the following objectives within
                  the first five (5) years of graduation from the University.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  id: 'PEO1',
                  title: 'Engineering Design and Innovation',
                  desc: 'Graduates will be proficient in designing and supervising Civil Engineering projects—such as buildings, roads, bridges, water supply and waste management systems—ensuring safety, sustainability, and alignment with national development goals.',
                },
                {
                  id: 'PEO2',
                  title: 'Infrastructure Development and System Implementation',
                  desc: 'Graduates will excel in the planning, development, and maintenance of civil infrastructure systems, supporting industrial growth, urban development, and environmental resilience.',
                },
                {
                  id: 'PEO3',
                  title:
                    'Technological Advancement and Construction Techniques',
                  desc: 'Graduates will lead innovation by developing and applying advanced construction techniques, sustainable materials, and smart infrastructure systems, promoting entrepreneurship and local construction industry growth.',
                },
                {
                  id: 'PEO4',
                  title: 'Operation, Maintenance, and Performance Optimization',
                  desc: 'Graduates will acquire expertise in operating, maintaining, and optimizing civil infrastructure systems to enhance serviceability, durability, and adaptability in various environmental contexts.',
                },
                {
                  id: 'PEO5',
                  title: 'Adaptation and Localization of Engineering Solutions',
                  desc: 'Graduates will develop the ability to tailor global civil engineering practices and technologies to suit local needs and environmental conditions, promoting self-reliance and national development.',
                },
                {
                  id: 'PEO6',
                  title:
                    'Critical Thinking, Professional Judgment, and Leadership',
                  desc: 'Graduates will demonstrate critical thinking, ethical decision-making, and leadership capabilities, enabling them to take responsibility for planning and executing complex engineering projects.',
                },
                {
                  id: 'PEO7',
                  title: 'Project Management and Resource Optimization',
                  desc: 'Graduates will be equipped with managerial and entrepreneurial skills to effectively manage human resources, finances, construction materials, and equipment for efficient and sustainable project delivery.',
                },
                {
                  id: 'PEO8',
                  title:
                    'Enhancing Indigenous Technology and Problem-Solving Capacity',
                  desc: 'Graduates will contribute to the advancement and application of indigenous engineering knowledge and technologies, strengthening the nation’s capacity to solve infrastructure and environmental challenges.',
                },
              ].map((peo, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white border border-brand-text/10 shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-8 w-12 shrink-0 rounded-lg bg-brand-blue text-white flex items-center justify-center font-black text-xs">
                      {peo.id}
                    </div>
                    <h3 className="font-bold text-brand-text text-base leading-tight group-hover:text-brand-blue transition-colors">
                      {peo.title}
                    </h3>
                  </div>
                  <p className="text-brand-text/70 text-sm leading-relaxed">
                    {peo.desc}
                  </p>
                </div>
              ))}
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
                Expectations
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                Programme Outcomes (POs)
              </h2>
              <p className="mt-2 text-brand-text/70 max-w-4xl text-sm leading-relaxed">
                The Programme Outcomes (POs) represent the goals that students
                are expected to achieve upon graduating from the Civil
                Engineering Programme at University of Agriculture and
                Environmental Sciences. Upon completion of the programme,
                graduates are expected to demonstrate the following POs as an
                engineering programme accredited by COREN:
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Apply Engineering Knowledge',
                  desc: 'Utilize mathematics, science, engineering fundamentals, and specialization knowledge to solve complex engineering and developmental challenges;',
                },
                {
                  title: 'Problem Identification and Analysis',
                  desc: 'Identify, research, and analyze complex engineering problems using principles of mathematics, natural sciences, and engineering sciences;',
                },
                {
                  title: 'Engineering Design and Solutions',
                  desc: 'Develop and implement engineering solutions, designing systems, components, or processes that meet societal, environmental, and safety requirements;',
                },
                {
                  title: 'Investigative and Research Skills',
                  desc: 'Conduct investigations using research-based knowledge, experimental design, data analysis, and information synthesis to reach valid conclusions;',
                },
                {
                  title: 'Modern Tools and ICT Application',
                  desc: 'Use appropriate techniques, resources, and modern engineering/ICT tools, including modeling, prediction, and optimization, while understanding their limitations;',
                },
                {
                  title: 'Societal and Human Context Awareness',
                  desc: 'Assess societal, health, safety, legal, and cultural factors relevant to engineering practice using knowledge from Humanities and Social Sciences;',
                },
                {
                  title: 'Sustainability and Environmental Impact',
                  desc: 'Understand the role of engineering solutions in environmental and societal contexts and apply principles of sustainable development;',
                },
                {
                  title: 'Professional Ethics and Responsibility',
                  desc: 'Uphold professional ethics, responsibilities, and the COREN Engineers Code of Conduct in all engineering practices;',
                },
                {
                  title: 'Teamwork and Leadership',
                  desc: 'Function effectively as an individual, team member, or leader in diverse and multi-disciplinary environments;',
                },
                {
                  title: 'Effective Communication',
                  desc: 'Communicate technical information clearly through reports, documentation, presentations, and instructions to both engineers and the general public;',
                },
                {
                  title: 'Engineering and Project Management',
                  desc: 'Apply engineering, management, and financial principles to projects as a member or leader in a multidisciplinary setting;',
                },
                {
                  title: 'Lifelong Learning and Adaptability',
                  desc: 'Recognize the need for independent, continuous learning and adaptation to technological and social advancements.',
                },
              ].map((po, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-brand-text/10 shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all flex flex-col h-full"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-black text-brand-blue text-lg">
                      PO {idx + 1}
                    </span>
                    <div className="h-8 w-8 rounded-full bg-brand-blue/10 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-brand-blue" />
                    </div>
                  </div>
                  <h3 className="font-bold text-brand-text text-base mb-2">
                    {po.title}
                  </h3>
                  <p className="text-brand-text/70 text-sm leading-relaxed mt-auto">
                    {po.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* List of Programmes */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Offerings
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                List of Programme(s)
              </h2>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-brand-text/10 shadow-sm max-w-3xl">
              <ul className="space-y-3">
                {[
                  'B.Eng. Chemical and Petroleum Engineering',
                  'B.Eng. Water and Irrigation Engineering',
                  'B.Eng. Mechanical Engineering',
                  'B.Eng. Civil Engineering',
                  'B.Eng. Electrical/Electronic Engineering',
                ].map((prog, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-brand-blue shrink-0" />
                    <span className="font-bold text-brand-text/80">{prog}</span>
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
                    title="BMASS Handbook"
                    href="https://uaes.edu.ng/img/announcement/Civil%20Engineering.pdf"
                  />
                  <DownloadPdf
                    title="CCMASS Handbook"
                    href="https://uaes.edu.ng/img/announcement/CCMAS_Civil%20Engineering_UAES.pdf"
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
