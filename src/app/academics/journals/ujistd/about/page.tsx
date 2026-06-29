'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

export default function UjistdAboutPage() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 300, damping: 24 },
    },
  };

  return (
    <div className="relative min-h-screen bg-brand-bg overflow-hidden selection:bg-[#11B67A]/30">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-[#11B67A]/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto py-24 px-4 md:px-8 max-w-4xl relative z-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="mb-12">
            <Link
              href="/academics/journals/ujistd"
              className="inline-flex items-center gap-2 text-zinc-600 hover:text-[#11B67A] transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to UJISTD Journal</span>
            </Link>
          </motion.div>

          <div className="space-y-12">
            <motion.div variants={item}>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-transparent bg-clip-text bg-linear-to-r from-zinc-900 to-zinc-600 mb-6 tracking-tight">
                About UJISTD Journal
              </h1>
              <p className="text-lg md:text-xl text-zinc-600 leading-relaxed font-light">
                UAES Journal of Innovative Sciences and Technology for
                Development (UJISTD) is a multidisciplinary scientific journal
                hosted by the University of Agriculture and Environmental
                Sciences (UAES), Umuagwo, Imo State, Nigeria.
              </p>
            </motion.div>

            <motion.div
              variants={item}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div className="bg-white/60 backdrop-blur-xl border border-zinc-200/80 rounded-2xl p-8 relative overflow-hidden group hover:border-[#11B67A]/30 transition-colors duration-500 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.1)]">
                <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-[#11B67A]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <h3 className="text-2xl font-serif font-semibold text-zinc-800 mb-4 tracking-wide">
                  Our Mission
                </h3>
                <p className="text-zinc-600 font-light leading-relaxed">
                  Established in 2023, UJISTD publishes two volumes and issues
                  annually. It is a double-blind peer-reviewed journal covering
                  Agricultural sciences, Environmental sciences, Biological
                  sciences, Physical sciences and Engineering among other
                  scientific disciplines. The journal publishes well researched
                  and original empirical studies in both online (open access)
                  and print versions.
                </p>
              </div>

              <div className="bg-white/60 backdrop-blur-xl border border-zinc-200/80 rounded-2xl p-8 relative overflow-hidden group hover:border-[#11B67A]/30 transition-colors duration-500 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.1)] flex flex-col justify-between">
                <div className="absolute top-0 left-0 w-1 h-full bg-linear-to-b from-transparent via-[#11B67A]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div>
                  <h3 className="text-2xl font-serif font-semibold text-zinc-800 mb-4 tracking-wide">
                    Editorial Board
                  </h3>
                  <p className="text-zinc-600 font-light leading-relaxed mb-4">
                    The editor-in-chief and deputy editor-in-chief are Professor
                    Emmanuel Uzoma Onweremadu (Federal University of Technology,
                    Owerri) and Dr. Nnawugwu Nwawuike (University of Agriculture
                    and Environmental Sciences, Umuagwo).
                  </p>
                  <p className="text-sm text-zinc-500 font-light italic">
                    The Editorial Board holds that the opinions expressed in the
                    various published articles in UJISTD are those of the
                    respective authors and not that of the UAES or UJISTD. As
                    such, the author(s) shall be accountable for any copyright
                    infringement.
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t border-zinc-200">
                  <p className="text-[#11B67A] font-medium text-sm">
                    Submit well researched manuscripts to:{' '}
                    <a
                      href="mailto:journals@uaes.edu.ng"
                      className="underline hover:text-[#0b8b5c] transition-colors"
                    >
                      journals@uaes.edu.ng
                    </a>
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={item} className="mt-16">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold font-serif text-zinc-900 tracking-wide">
                  From the Editor&apos;s Desk
                </h2>
                <div className="h-px flex-1 bg-linear-to-r from-zinc-300 to-transparent" />
              </div>

              <div className="bg-white/50 border border-[#11B67A]/20 rounded-3xl p-8 md:p-12 relative overflow-hidden backdrop-blur-md">
                <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#11B67A]/10 blur-[80px] rounded-full" />
                <p className="text-zinc-700 leading-relaxed font-light text-lg relative z-10">
                  Journal represents scholarly publications on issues relevant
                  to a society or societies. It showcases written records of
                  what the author or authors has or have done including how he
                  or they has or have done it and products of such inquiry. A
                  journal write up brings to fore occurrences, experiences and
                  observations in the course of the investigations. In most
                  cases, journals deal with specialties.
                  <br />
                  <br />
                  The maiden edition of UAES Journal of Innovative Sciences and
                  Technology for Development (UJISTD) has just been published
                  with joy and great delight. The journal has been established
                  to publish innovative research output in areas of agriculture,
                  environment, engineering and related knowledge to enhance the
                  well-being of mankind. Authors are urged to be insightful and
                  thoughtful in the choice of research focus especially one that
                  will add value to human existence.
                </p>
                <div className="mt-8 pt-8 border-t border-zinc-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
                  <div>
                    <h4 className="text-xl font-serif font-semibold text-zinc-900">
                      Prof. Emmanuel Uzoma Onweremadu
                    </h4>
                    <p className="text-[#11B67A] font-medium">
                      Editor-In-Chief
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={item} className="mt-16">
              <h2 className="text-3xl font-bold font-serif text-zinc-900 tracking-wide mb-8">
                Acknowledgement of some UJISTD Editors and Reviewers
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    name: 'Engr. Dr. M. M Chukwu',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                  {
                    name: 'Engr. Dr. M. O. Adeloye',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                  {
                    name: 'Dr. D. O. Nwaeze',
                    inst: 'Federal University, Wukari',
                  },
                  {
                    name: 'Dr. C. T. Amanze',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                  {
                    name: 'Dr. M. E. Ukabiala',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                  {
                    name: 'Dr. C. Nwogu',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                  {
                    name: 'Dr. E. Ahaotu',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                  {
                    name: 'Dr. L. O. Okafor',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                  {
                    name: 'Dr. F. U. Madu',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                  {
                    name: 'Dr. U. Ugueri',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                  {
                    name: 'Engr. Dr. J. C. Offurum',
                    inst: 'Imo State Polytechnic, Omuma',
                  },
                  {
                    name: 'Dr. P. O. Ohwofadjeke',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                  {
                    name: 'Dr. A. U. Ugenyi',
                    inst: 'University of Agriculture and Environmental Sciences, Umuagwo',
                  },
                ].map((reviewer, idx) => (
                  <div
                    key={idx}
                    className="bg-white/40 border border-zinc-200 rounded-xl p-5 hover:bg-white/60 transition-colors shadow-sm"
                  >
                    <h4 className="text-zinc-800 font-medium mb-1">
                      {reviewer.name}
                    </h4>
                    <p className="text-sm text-zinc-500 font-light">
                      {reviewer.inst}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={item}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16 pt-16 border-t border-zinc-200"
            >
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold font-serif text-transparent bg-clip-text bg-linear-to-r from-zinc-900 to-zinc-600 mb-6">
                    Call for Manuscript Submissions
                  </h2>
                  <p className="text-zinc-600 font-light leading-relaxed mb-6">
                    UAES Journal of Innovative Sciences and Technology for
                    Development (UJISTD), announces the call for submission of
                    manuscripts. UJISTD is an institution based open access
                    journal with double-blind peer review. Reviewed manuscripts
                    are published in two volumes and issues annually (June and
                    December) both online and hard copy.
                  </p>
                  <p className="text-zinc-600 font-light leading-relaxed">
                    Authors are by this notice invited to submit papers to the
                    forthcoming edition of UJISTD. Submissions must be original
                    research or review papers which have not been published
                    before or under consideration for possible publication
                    elsewhere. UJISTD accepts papers in Agricultural Sciences,
                    Environmental Sciences, Biological sciences, Physical
                    Sciences and Engineering.
                  </p>
                </div>

                <div className="bg-[#11B67A]/10 border border-[#11B67A]/20 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-zinc-900 mb-3">
                    Submission of Manuscripts
                  </h3>
                  <p className="text-zinc-700 font-light mb-2">
                    The full manuscripts are to be submitted electronically at:{' '}
                    <a
                      href="mailto:journals@uaes.edu.ng"
                      className="text-[#11B67A] hover:text-[#0b8b5c] underline transition-colors font-medium"
                    >
                      journals@uaes.edu.ng
                    </a>
                  </p>
                  <p className="text-zinc-600 text-sm italic">
                    Manuscript submissions are ongoing.
                  </p>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-xl border border-zinc-200/80 rounded-3xl p-8 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#11B67A]/5 blur-[50px] rounded-full" />
                <h3 className="text-2xl font-serif font-bold text-zinc-900 mb-6">
                  Author&apos;s Guidelines
                </h3>
                <p className="text-zinc-600 font-light mb-6">
                  The author(s) is/are requested to strictly follow the
                  guidelines below:
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'The title of the research or review manuscript shall not exceed twenty (20) words.',
                    'Corresponding author will be distinguished using asterisk and email, given.',
                    "The font shall be Times New Roman. Font 14 shall be used for the title while font 12 will be for the manuscript's body.",
                    'Abstract shall be a maximum of 250 words.',
                    'Maximum number of key words is five (5).',
                    'The manuscript shall be presented in two column page format.',
                    'Tables, graphs, plates etc shall be presented and discussed accordingly within the text.',
                    'The referencing format is APA 7.',
                    'Line spacing is 1.5.',
                    'Article page limit is fifteen (15).',
                  ].map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#11B67A] shrink-0" />
                      <span className="text-zinc-700 font-light text-sm leading-relaxed">
                        {rule}
                      </span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-lg font-semibold text-zinc-900 mb-4">
                  Manuscript Structure
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Abstract',
                    'Introduction',
                    'Materials and Methods',
                    'Results and Discussion',
                    'Conclusion/Recommendation',
                    'References',
                  ].map((section, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-zinc-100 text-zinc-600 text-xs rounded-lg border border-zinc-200"
                    >
                      {section}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
