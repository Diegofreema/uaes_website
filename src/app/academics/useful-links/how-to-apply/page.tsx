'use client';

import { Footer } from '@/features/shared/components/footer';
import { Header } from '@/features/shared/components/header';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  GraduationCap,
  Mail,
  Phone,
} from 'lucide-react';

// ─── Data ─────────────────────────────────────────────────────────────────────
type Faculty = {
  name: string;
  degrees: { label: string; courses: string[] }[];
};

const FACULTIES: Faculty[] = [
  {
    name: 'Faculty of Agriculture',
    degrees: [
      {
        label: 'B.Agric. in',
        courses: [
          'Agricultural Extension',
          'Agricultural Economics',
          'Animal Production',
          'Crop Production',
          'Soil Science',
        ],
      },
      { label: 'B.Aqua./Fisheries', courses: ['Fisheries & Aquaculture'] },
      { label: 'B.Sc. in', courses: ['Food Science and Technology'] },
    ],
  },
  {
    name: 'Faculty of Science and Computing (FSC)',
    degrees: [
      {
        label: 'B.Sc. in',
        courses: [
          'Biology',
          'Microbiology',
          'Biotechnology',
          'Biochemistry',
          'Mathematics',
          'Computer Science',
          'Information Technology',
          'Physics',
          'Chemistry',
        ],
      },
    ],
  },
  {
    name: 'Faculty of Environmental Sciences (FES)',
    degrees: [
      {
        label: 'B.Sc. in',
        courses: [
          'Estate Management and Valuation',
          'Environmental Management & Toxicology',
          'Horticulture & Landscape Architecture',
        ],
      },
    ],
  },
  {
    name: 'Faculty of Arts, Social and Management Sciences (FASM)',
    degrees: [
      {
        label: 'B.Sc. in',
        courses: [
          'Accounting',
          'Taxation',
          'Peace Studies and Conflict Resolution',
          'Criminology and Security Studies',
          'Psychology',
          'Business Administration',
          'Marketing',
          'Entrepreneurship',
          'Cooperative and Rural Development',
        ],
      },
    ],
  },
  {
    name: 'Faculty of Engineering',
    degrees: [
      {
        label: 'B.Eng. in',
        courses: [
          'Civil Engineering',
          'Water & Irrigation Engineering',
          'Mechanical Engineering',
          'Electrical & Electronics Engineering',
          'Chemical and Petroleum Engineering',
        ],
      },
    ],
  },
];

const APPLY_STEPS = [
  'Login to Remita and click on "Search for Biller" (University of Agriculture and Environmental Sciences).',
  'Click on POST UTME (Name of service/purpose) and proceed with your personal details to pay for the application form.',
  'After successful payment, login to the University website and click the link to fill the application form.',
  'Fill the form completely and correctly, then click the submit button.',
  'You will be contacted by the Admissions office for further directives.',
];

const CONTACTS = {
  emails: ['registrar@uaes.edu.ng', 'admission@uaes.edu.ng', 'ict@uaes.edu.ng'],
  phones: ['0706 734 0518', '0806 909 6226', '08038367600'],
};

// ─── Sub-components ────────────────────────────────────────────────────────────
const FacultyCard = ({
  faculty,
  index,
}: {
  faculty: Faculty;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.08 }}
    className="rounded-2xl border border-brand-text/8 bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-md hover:border-brand-text/20 transition-all duration-300 overflow-hidden"
  >
    <div className="px-6 py-4 bg-brand-text/4 border-b border-brand-text/8">
      <h3 className="text-sm font-black tracking-tight text-brand-text">
        {faculty.name}
      </h3>
    </div>
    <div className="p-6 space-y-5">
      {faculty.degrees.map((deg) => (
        <div key={deg.label}>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-2">
            {deg.label}
          </p>
          <ul className="space-y-1.5">
            {deg.courses.map((course) => (
              <li
                key={course}
                className="flex items-start gap-2 text-sm text-brand-text/75"
              >
                <CheckCircle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-brand-green" />
                {course}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </motion.div>
);

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function HowToApplyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-yellow/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[
              { label: 'Academics' },
              { label: 'Useful Links' },
              { label: 'How to Apply' },
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-4xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20">
              <GraduationCap className="h-3.5 w-3.5 text-brand-yellow" />
              <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                2025/2026 Session
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Admission Into{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-yellow to-brand-green">
                Degree Programmes
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
              University of Agriculture and Environmental Sciences, Umuagwo, Imo
              State, Nigeria — inviting applications for full-time programmes.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-6xl space-y-20">
          {/* Faculties & Programmes */}
          <section className="space-y-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Available Programmes
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                Faculties &amp; Courses
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FACULTIES.map((faculty, i) => (
                <FacultyCard key={faculty.name} faculty={faculty} index={i} />
              ))}
            </div>
          </section>

          {/* Entry Requirements */}
          <motion.section
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-blue/20 bg-white/70 backdrop-blur-sm shadow-lg p-8 md:p-12 space-y-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Eligibility
              </p>
              <h2 className="text-2xl font-black tracking-tight text-brand-text">
                General Entry Requirements
              </h2>
            </div>
            <div className="space-y-4 text-brand-text/70 leading-relaxed">
              {[
                'This admission is open to candidates who sat for the UTME in the 2025/2026 session and scored a minimum of 140.',
                'Candidates who did not choose UAES as their first-choice University but scored the required cut-off mark can also apply — they must visit the JAMB website to change their Institution.',
                "All candidates must have five (5) O'Level credits in relevant subjects at not more than two (2) sittings.",
                "Candidates awaiting O'Level results can apply, but will not be considered for admission until results are available.",
              ].map((req, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-blue-500" />
                  <p>{req}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* How to Apply Steps */}
          <motion.section
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Application Process
              </p>
              <h2 className="text-3xl font-black tracking-tight text-brand-text">
                How to Apply
              </h2>
            </div>
            <div className="space-y-4">
              {APPLY_STEPS.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{
                    duration: 0.5,
                    ease: 'easeOut',
                    delay: i * 0.1,
                  }}
                  className="flex items-start gap-5 p-5 rounded-2xl border border-brand-text/8 bg-white/70 hover:border-brand-text/20 hover:shadow-md transition-all duration-300"
                >
                  <span className="h-9 w-9 rounded-xl bg-brand-text flex items-center justify-center text-sm font-black text-white shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-brand-text/75 leading-relaxed pt-1">
                    {step}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Contact + CTA */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Contact card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="rounded-2xl border border-brand-text/10 bg-white/70 p-8 space-y-6"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Enquiries
                </p>
                <h3 className="text-xl font-black tracking-tight text-brand-text">
                  Contact Admissions
                </h3>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                  Email
                </p>
                {CONTACTS.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="flex items-center gap-2.5 text-sm text-brand-text/70 hover:text-brand-text transition-colors group"
                  >
                    <div className="h-8 w-8 rounded-lg bg-brand-text/5 flex items-center justify-center shrink-0 group-hover:bg-brand-text/10 transition-colors">
                      <Mail className="h-3.5 w-3.5" />
                    </div>
                    {email}
                  </a>
                ))}
              </div>
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                  Phone (SMS/Text)
                </p>
                {CONTACTS.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2.5 text-sm text-brand-text/70 hover:text-brand-text transition-colors group"
                  >
                    <div className="h-8 w-8 rounded-lg bg-brand-text/5 flex items-center justify-center shrink-0 group-hover:bg-brand-text/10 transition-colors">
                      <Phone className="h-3.5 w-3.5" />
                    </div>
                    {phone}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* CTA card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="relative rounded-2xl bg-brand-text text-white p-8 overflow-hidden flex flex-col justify-between gap-8"
            >
              <div className="absolute -top-16 -right-16 w-52 h-52 rounded-full bg-white/5 blur-2xl pointer-events-none" />
              <div className="relative z-10 space-y-3">
                <GraduationCap className="h-10 w-10 text-brand-yellow" />
                <h3 className="text-2xl font-black leading-snug">
                  Ready to Begin Your Journey?
                </h3>
                <p className="text-white/60 leading-relaxed">
                  Start your application online via the UAES student portal
                  today.
                </p>
              </div>
              <a
                href="https://portal.uaes.education/students/newapplicant"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-2 rounded-full bg-brand-yellow text-brand-text px-7 py-3.5 text-sm font-black hover:bg-brand-yellow/90 transition-colors duration-200 shadow-xl w-fit group"
              >
                Apply Now
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
