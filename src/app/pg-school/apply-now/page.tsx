'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Clock,
  ClipboardList,
  CalendarOff,
  UserCheck,
  LogOut,
  CheckCircle,
  ArrowRight,
  Award,
  GraduationCap,
  Users,
  ScrollText,
  Star,
} from 'lucide-react';
import { Header } from '@/features/shared/components/header';
import { Footer } from '@/features/shared/components/footer';
import { PageBreadcrumb } from '@/features/shared/components/page-breadcrumb';

// ─── Types ────────────────────────────────────────────────────────────────────
type PolicySection = {
  icon: React.ElementType;
  title: string;
  content: string | string[];
  accent: string;
  iconBg: string;
  iconColor: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const qualifications = [
  "Bachelor's Degree in Agriculture, Environmental Sciences, Engineering and other Sciences, or any other related field, with minimum of Second Class Honours",
  'Third Class Honours Degree / Higher National Diploma in relevant area, plus a minimum of Upper Credit in Postgraduate Diploma',
];

const oLevelSubjects = [
  'English Language',
  'Mathematics',
  'Chemistry',
  'Biology / Agricultural Science',
  'Physics',
  'Economics',
  'Geography',
  'Food & Nutrition',
  'Computer Science',
];

const policySections: PolicySection[] = [
  {
    icon: ClipboardList,
    title: 'Registration',
    accent: 'border-brand-blue/20',
    iconBg: 'bg-brand-blue/10',
    iconColor: 'text-blue-600',
    content: [
      'Registration shall be online via the University Postgraduate Portal.',
      'Candidates must register for courses at the beginning of every session, no later than four weeks from commencement.',
      'Late registration beyond four weeks incurs a prescribed late registration fee.',
      'Failure to register six weeks after session commencement, without PG Studies approval, is deemed a withdrawal.',
      'A student who registers for a course and misses its examination is deemed to have failed the course.',
      'Withdrawal from a registered course after six weeks of lectures requires PG Studies approval.',
    ],
  },
  {
    icon: CalendarOff,
    title: 'Deferment of Admission',
    accent: 'border-brand-yellow/25',
    iconBg: 'bg-brand-yellow/15',
    iconColor: 'text-amber-600',
    content: [
      'Application for deferment must be made no later than four weeks from session commencement.',
      'The maximum deferment period is normally one year.',
    ],
  },
  {
    icon: UserCheck,
    title: 'Attendance',
    accent: 'border-brand-green/20',
    iconBg: 'bg-brand-green/10',
    iconColor: 'text-green-600',
    content:
      'A student must attend a minimum of 75% of total formal instruction periods for a course to be eligible to sit for its examination.',
  },
  {
    icon: LogOut,
    title: 'Voluntary Withdrawal',
    accent: 'border-brand-purple/20',
    iconBg: 'bg-brand-purple/10',
    iconColor: 'text-violet-600',
    content: [
      'Senate may grant Voluntary Withdrawal on recommendation of the Postgraduate Board of Studies.',
      'Approval is ordinarily given for a period not exceeding one academic session.',
      'During withdrawal, the student is exempted from fees but may not use University facilities.',
      'The withdrawal period does not count toward the programme duration.',
      'Students who withdraw voluntarily must apply to Senate for re-admission through the appropriate channel.',
    ],
  },
];

const gradingRows = [
  { range: '70 and above', grade: 'A', point: 5 },
  { range: '60 – 69', grade: 'B', point: 4 },
  { range: '50 – 59', grade: 'C', point: 3 },
  { range: '0 – 49', grade: 'F', point: 0 },
];

const examinerPanel = [
  'The External Examiner (Chairman)',
  'Dean, School of Postgraduate Studies or representative',
  'Dean, Faculty of Agriculture',
  'The Head of Department',
  'The Supervisors',
  'The Internal Examiner',
];

const graduationRequirements = [
  'Pass a minimum of 63 Credit Units: 60 units of Core Courses (including Dissertation, Seminar, Internship) + 3 Elective units.',
  'Present a Library Research Seminar on a relevant topic in the area of specialisation.',
  'Undergo a two-month internship in an Agricultural-related Company/Firm and submit a report.',
  'Carry out research relevant to the area of specialisation and submit a Thesis.',
];

// ─── Course Data ──────────────────────────────────────────────────────────────
type Course = { code: string; title: string; units: number };

const allCourses: Course[] = [
  { code: 'AEF 801', title: 'Agricultural Production Systems', units: 3 },
  {
    code: 'AEF 802',
    title: 'Plants and Animal Health Management in Agroecological Systems',
    units: 3,
  },
  {
    code: 'AEF 803',
    title: 'Statistics and Research Methodology in Agroecology',
    units: 4,
  },
  { code: 'AEF 804', title: 'Horticulture and Landscape Management', units: 3 },
  {
    code: 'AEF 805',
    title: 'Agroecology and Sustainable Environmental Management',
    units: 3,
  },
  { code: 'AEF 806', title: 'Circular Economy in Agroecology', units: 3 },
  {
    code: 'AEF 807',
    title: 'Agroecology Systems and Knowledge Transfer',
    units: 3,
  },
  { code: 'AEF 808', title: 'Agribusiness and Farm Management', units: 3 },
  {
    code: 'AEF 809',
    title: 'Postharvest Handling of Agroecological Produce',
    units: 3,
  },
  { code: 'AEF 810', title: 'Internship', units: 3 },
  {
    code: 'AEF 811',
    title:
      'Identification and Production of Neglected/Endangered Plant and Animal',
    units: 3,
  },
  {
    code: 'AEF 812',
    title:
      'Agroecology Policy, Planning and Development (Agric Econ / Extension)',
    units: 3,
  },
  { code: 'AEF 813', title: 'Land and Soil Resource Management', units: 3 },
  { code: 'AEF 814', title: 'Agroecology and Food Security', units: 3 },
  {
    code: 'AEF 815',
    title: 'Remote Sensing and Geographic Information System',
    units: 3,
  },
  {
    code: 'AEF 816',
    title: 'Advanced Irrigation Practices in Agroecology',
    units: 3,
  },
  { code: 'AEF 817', title: 'Agroforestry and Climatology', units: 3 },
  { code: 'AEF 818', title: 'Special Seminar', units: 1 },
  {
    code: 'AEF 819',
    title: 'Gender, Entrepreneurship and Innovation',
    units: 3,
  },
  { code: 'AEF 820', title: 'Research/Thesis', units: 10 },
  {
    code: 'AEF 821',
    title: 'Aquaculture and Sustainable Aquaculture Practices',
    units: 3,
  },
  { code: 'AEF 822', title: 'Animal Nutrition and Feed Management', units: 3 },
  {
    code: 'AEF 823',
    title: 'Biodiversity Conservation in Agroecosystems',
    units: 3,
  },
];

const coreCourses: Course[] = allCourses.filter((c) =>
  [
    'AEF 801',
    'AEF 802',
    'AEF 803',
    'AEF 804',
    'AEF 805',
    'AEF 806',
    'AEF 807',
    'AEF 808',
    'AEF 809',
    'AEF 810',
    'AEF 811',
    'AEF 813',
    'AEF 814',
    'AEF 815',
    'AEF 817',
    'AEF 818',
    'AEF 819',
    'AEF 820',
  ].includes(c.code),
);

const electiveCourses: Course[] = [
  {
    code: 'AEF 812',
    title:
      'Agroecology Policy, Planning and Development (Agric Econ / Extension)',
    units: 3,
  },
  {
    code: 'AEF 816',
    title: 'Advanced Irrigation Practices in Agroecology',
    units: 3,
  },
  {
    code: 'AEF 821',
    title: 'Aquaculture and Sustainable Aquaculture Practices',
    units: 3,
  },
  { code: 'AEF 822', title: 'Animal Nutrition and Feed Management', units: 3 },
  {
    code: 'AEF 823',
    title: 'Biodiversity Conservation in Agroecosystems',
    units: 3,
  },
];

type Semester = { name: string; courses: Course[]; total: number };

const semesters: Semester[] = [
  {
    name: 'Harmattan Semester (1st Semester)',
    total: 16,
    courses: [
      { code: 'AEF 801', title: 'Agricultural Production Systems', units: 3 },
      {
        code: 'AEF 803',
        title: 'Statistics and Research Methodology in Agroecology',
        units: 4,
      },
      {
        code: 'AEF 805',
        title: 'Agroecology and Sustainable Environmental Management',
        units: 3,
      },
      {
        code: 'AEF 807',
        title: 'Agroecology Systems and Knowledge Transfer',
        units: 3,
      },
      {
        code: 'AEF 809',
        title: 'Postharvest Handling of Agroecological Produce',
        units: 3,
      },
    ],
  },
  {
    name: 'Rain Semester (2nd Semester)',
    total: 15,
    courses: [
      {
        code: 'AEF 802',
        title: 'Plants and Animal Health Management in Agroecological Systems',
        units: 3,
      },
      {
        code: 'AEF 804',
        title: 'Horticulture and Landscape Management',
        units: 3,
      },
      { code: 'AEF 806', title: 'Circular Economy in Agroecology', units: 3 },
      { code: 'AEF 808', title: 'Agribusiness and Farm Management', units: 3 },
      { code: 'AEF 810', title: 'Internship', units: 3 },
    ],
  },
  {
    name: 'Harmattan Semester (3rd Semester)',
    total: 15,
    courses: [
      {
        code: 'AEF 811',
        title:
          'Identification and Production of Neglected/Endangered Plant and Animal',
        units: 3,
      },
      { code: 'AEF 813', title: 'Land and Soil Resource Management', units: 3 },
      {
        code: 'AEF 815',
        title: 'Remote Sensing and Geographic Information System',
        units: 3,
      },
      { code: 'AEF 817', title: 'Agroforestry and Climatology', units: 3 },
      {
        code: 'AEF 819',
        title: 'Gender, Entrepreneurship and Innovation',
        units: 3,
      },
    ],
  },
  {
    name: 'Rain Semester (4th Semester)',
    total: 17,
    courses: [
      { code: 'AEF 814', title: 'Agroecology and Food Security', units: 3 },
      { code: 'AEF 818', title: 'Special Seminar', units: 1 },
      { code: 'AEF 820', title: 'Research/Thesis', units: 10 },
      { code: 'Elective', title: 'Elective Course', units: 3 },
    ],
  },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

// \u2500\u2500\u2500 Course Descriptions Data \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
type CourseDescription = {
  code: string;
  title: string;
  credits: number;
  description: string;
};

const courseDescriptions: CourseDescription[] = [
  {
    code: 'AEF 801',
    credits: 3,
    title: 'Agricultural Production Systems',
    description:
      'The students will understand the concepts, principles and interactions within agricultural production systems. They will gain knowledge on how to evaluate different farming systems, develop skill sets in crop and animal management, and apply economic and policy principles in making salient decisions in agricultural production. Topics: advanced agricultural production systems, principles and practices in soil resource and fertility management, crop and animal production in relation to agroecology and environmental sustainability, agricultural economics.',
  },
  {
    code: 'AEF 802',
    credits: 3,
    title: 'Plants and Animal Health Management in Agroecological Systems',
    description:
      'The course explains the principles of plant and animal health management in agroecological systems using sustainable and comprehensive approaches to control pests and diseases. Topics include: agroecology and health management, pest and disease management in crops and animals, weed management, biological control, bio pesticides and comprehensive health management. Students will learn to develop health management strategies in agroecology systems.',
  },
  {
    code: 'AEF 803',
    credits: 4,
    title: 'Statistics and Research Methodology in Agroecology',
    description:
      'The course uses statistical and biometrical techniques to analyse and interpret data in agroecology systems. Emphases are laid on experimental design, data analysis, inference and writing of research proposals. Topics: advanced statistics, experimental designs, hypothesis testing and confidence intervals, regression models, biometrical techniques, statistical software applications, research development and writing of research proposals.',
  },
  {
    code: 'AEF 804',
    credits: 3,
    title: 'Horticulture and Landscape Management',
    description:
      'A course more based on empirical knowledge than theory. It explains advanced concepts and practices of horticulture and landscape management in relation to sustainable and environmentally friendly production strategies. Students will visit ornamental gardens, propagate ornamental plants and landscape environments. Topics: advanced horticulture, plant biology and identification, landscape design and management, plant propagation and production, lawn and ornamental management, urban agriculture and landscape maintenance.',
  },
  {
    code: 'AEF 805',
    credits: 3,
    title: 'Agroecology and Sustainable Environmental Management',
    description:
      'Covers agroecology systems, principles of soil and water management and conservation, biodiversity and ecosystems, sustainable agricultural practices, and climate change and agriculture. Students will learn to apply agroecological principles to sustainable environmental management, develop strategies for climate-resilient agriculture and discuss issues concerning agroecology.',
  },
  {
    code: 'AEF 806',
    credits: 3,
    title: 'Circular Economy in Agroecology',
    description:
      'Deals with the principles and practices of circular economy with reference to sustainable agroecology. Topics: circular economy, agroecological concepts and principles, circular agroecology systems, waste management strategies, circular business models in agroecology, policy and regulation. Students will learn to apply circular economy principles in agroecology and discuss related issues effectively.',
  },
  {
    code: 'AEF 807',
    credits: 3,
    title: 'Agroecology Systems and Knowledge Transfer',
    description:
      'Covers systems thinking in agroecology, knowledge transfer systems, community participation and outreach, innovation and scalability in agroecology, policy and governance in agroecology, communication outreach and advocacy, field trips and farm visits. Students will learn how to apply systems thinking to solve problems in agroecological systems, develop effective knowledge transfer strategies and mobilise communities.',
  },
  {
    code: 'AEF 808',
    credits: 3,
    title: 'Agribusiness and Farm Management',
    description:
      'Describes concepts and principles of agribusiness and farm management in relation to agroecology and sustainable agricultural enterprise. Topics: advanced agribusiness, farm management, agricultural marketing, agricultural finance, agricultural policy and regulation, entrepreneurship and leadership. Students will learn to apply principles of agribusiness to develop farm management strategies and demonstrate leadership qualities.',
  },
  {
    code: 'AEF 809',
    credits: 3,
    title: 'Postharvest Handling of Agroecological Produce',
    description:
      'Explains advanced principles and practices of post-harvest handling and management of agroecological produce. Topics: post-harvest handling, identification and control of post-harvest pests and diseases, handling and storage techniques, quality and safety standards, post-harvest management systems, sustainable post-harvest practices, value addition and processing, policy in post-harvest handling.',
  },
  {
    code: 'AEF 810',
    credits: 3,
    title: 'Internship',
    description:
      'At the beginning of the semester, students undertake internship in an identified agricultural company for two months, after which they return and present the knowledge acquired. Students will be externally assessed at the organisation as well as internally by the University.',
  },
  {
    code: 'AEF 811',
    credits: 3,
    title:
      'Identification and Production of Neglected/Endangered Plant and Animal',
    description:
      'Describes the identification, conservation and sustainable production of neglected and endangered plant and animal species, emphasising their importance in agroecology and food security. Topics: Neglected/endangered species, plant/animal identification and conservation, sustainable production strategies, market survey and economic viability, agroecological restoration, community participation and outreach.',
  },
  {
    code: 'AEF 812',
    credits: 3,
    title: 'Agroecology Policy, Planning and Development',
    description:
      'Explains the policy, planning and development aspects of agroecology, focusing on sustainable agriculture, food systems and rural development. Topics: agroecology policy, policy framework and governance, agroecological planning, development theories and practice, agroecological project development and communication.',
  },
  {
    code: 'AEF 813',
    credits: 3,
    title: 'Land and Soil Resource Management',
    description:
      'Explains principles and practices of sustainable land and soil resource management with emphasis on land/soil resource dynamics and soil degradation and conservation strategies. Topics: land and soil resources, fundamentals of soil science, soil degradation and conservation, land use planning and policy, watershed management, climate change and land/soil management.',
  },
  {
    code: 'AEF 814',
    credits: 3,
    title: 'Agroecology and Food Security',
    description:
      'Covers definition and scope of agroecology and food security, food security frameworks and indicators, sustainable agriculture practices, food system analysis, nutrition and public health, and policy and governance. Students will understand how to apply agroecological approaches to food security.',
  },
  {
    code: 'AEF 815',
    credits: 3,
    title: 'Remote Sensing and Geographic Information System',
    description:
      'A practical-oriented course explaining the application of remote sensing and GIS technologies in agroecology. Topics: remote sensing and GIS, fundamentals of remote sensing and GIS, satellite and aerial imagery, precision agriculture and monitoring, GIS data analysis and mapping. Students will acquire practical knowledge to apply remote sensing and GIS principles to solve problems in agroecology.',
  },
  {
    code: 'AEF 816',
    credits: 3,
    title: 'Advanced Irrigation Practices in Agroecology',
    description:
      'Explores principles and practices of advanced irrigation systems in agroecology, focusing on sustainable water management, crop water productivity and ecosystem services. Students will learn about innovative irrigation technologies, water-saving strategies and precision irrigation methods.',
  },
  {
    code: 'AEF 817',
    credits: 3,
    title: 'Agroforestry and Climatology',
    description:
      'Explains principles and concepts of agroforestry in relation to climatology and climate change, focusing on sustainable food production and mitigation of climate change with agroforestry practices. Topics: advanced agroforestry, fundamentals of climatology, agroforestry and climate change, carbon sequestration and mitigation, agro-climatology and weather patterns.',
  },
  {
    code: 'AEF 818',
    credits: 1,
    title: 'Special Seminar',
    description:
      'Each student is expected to submit a seminar paper that identifies one of the challenges in food production in Africa and proffers solutions using agroecological principles.',
  },
  {
    code: 'AEF 819',
    credits: 3,
    title: 'Gender, Entrepreneurship and Innovation',
    description:
      'Discusses interactions amongst gender, entrepreneurship and innovation in agroecological systems, emphasising equitable and sustainable development. Topics: gender and agroecology, entrepreneurship in agroecology, innovation in agroecology, gender and entrepreneurship, innovative business models, policy and regulatory frameworks. Students will develop gender-sensitive entrepreneurship skills and apply intersectional perspectives to agroecological innovation.',
  },
  {
    code: 'AEF 820',
    credits: 10,
    title: 'Research/Thesis',
    description:
      'Each student is expected to carry out a field and/or laboratory experiment on Agroecology in their core area of specialisation. A well-written thesis will be produced from the field experiment and examined by an external examiner from one of the partner universities in West Africa.',
  },
  {
    code: 'AEF 821',
    credits: 3,
    title: 'Animal Nutrition and Feed Management',
    description:
      'Explores principles and practices of animal nutrition and feed management, focusing on the nutritional needs of livestock and the management of feed resources. Students will learn to design and manage feeding systems that promote animal health, productivity, and sustainability. Topics: advanced animal nutrition, nutrient requirements and feedstuffs, feed formulation and rationing, feed management and conservation, feed additives and supplements, sustainable feed management.',
  },
  {
    code: 'AEF 822',
    credits: 3,
    title: 'Aquaculture and Sustainable Aquaculture Practices',
    description:
      'Explores principles and practices of aquaculture, focusing on sustainable and environmentally responsible methods. Students will learn to design and manage aquaculture systems that promote ecosystem health, animal welfare, and economic viability. Topics: advanced aquaculture, aquaculture systems and design, aquatic animal health and nutrition, sustainable aquaculture practices, aquaculture and the environment, social and economic aspects of aquaculture, best management practices and certification.',
  },
  {
    code: 'AEF 823',
    credits: 3,
    title: 'Biodiversity Conservation in Agroecosystems',
    description:
      'Explores principles and practices of biodiversity conservation in agricultural landscapes. Students will learn to design and manage agroecosystems that promote biodiversity, ecosystem services and sustainable agriculture. Topics: advanced biodiversity conservation in agroecosystems, principles of biodiversity conservation, agroecosystems design and management, conservation strategies and tools, policy and practice.',
  },
];

const CourseAccordion = ({
  course,
  index,
}: {
  course: CourseDescription;
  index: number;
}) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{
        duration: 0.4,
        ease: 'easeOut',
        delay: Math.min(index * 0.03, 0.3),
      }}
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${open ? 'border-brand-text/20 shadow-md' : 'border-brand-text/8 shadow-sm'} bg-white/70`}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-4 px-6 py-5 text-left group cursor-pointer"
      >
        <span className="font-mono text-xs font-black text-brand-text/40 shrink-0 w-16">
          {course.code}
        </span>
        <span className="flex-1 font-bold text-brand-text text-sm md:text-base leading-snug group-hover:text-brand-text/80 transition-colors">
          {course.title}
        </span>
        <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-bold bg-brand-text/5 border border-brand-text/10 text-brand-text/50">
          {course.credits} cr.
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 text-brand-text/40 group-hover:text-brand-text/70 transition-colors"
        >
          ▾
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-0 border-t border-brand-text/8">
              <p className="text-brand-text/70 leading-relaxed text-sm mt-4">
                {course.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const CourseTable = ({
  courses,
  total,
  accent = 'bg-brand-text',
}: {
  courses: Course[];
  total?: number;
  accent?: string;
}) => (
  <div className="overflow-x-auto rounded-2xl border border-brand-text/10 shadow-sm">
    <table className="w-full text-sm">
      <thead>
        <tr className={`${accent} text-white`}>
          <th className="text-left px-5 py-3.5 font-bold uppercase tracking-widest text-xs w-28">
            Code
          </th>
          <th className="text-left px-5 py-3.5 font-bold uppercase tracking-widest text-xs">
            Course Title
          </th>
          <th className="text-right px-5 py-3.5 font-bold uppercase tracking-widest text-xs w-20">
            Units
          </th>
        </tr>
      </thead>
      <tbody>
        {courses.map((c, i) => (
          <tr
            key={`${c.code}-${i}`}
            className={`border-t border-brand-text/8 ${i % 2 === 0 ? 'bg-white/60' : 'bg-brand-text/3'}`}
          >
            <td className="px-5 py-3 font-mono text-xs font-bold text-brand-text/60">
              {c.code}
            </td>
            <td className="px-5 py-3 text-brand-text/80 leading-snug">
              {c.title}
            </td>
            <td className="px-5 py-3 text-right font-black text-brand-text">
              {c.units}
            </td>
          </tr>
        ))}
        {total !== undefined && (
          <tr className="border-t-2 border-brand-text/15 bg-brand-text/5">
            <td className="px-5 py-3 font-black text-brand-text" colSpan={2}>
              Total
            </td>
            <td className="px-5 py-3 text-right font-black text-brand-text">
              {total}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

const SectionCard = ({
  section,
  index,
}: {
  section: PolicySection;
  index: number;
}) => {
  const Icon = section.icon;
  const items = Array.isArray(section.content)
    ? section.content
    : [section.content];
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.08 }}
      className={`rounded-2xl border ${section.accent} bg-white/70 backdrop-blur-sm shadow-sm p-7 md:p-9 space-y-5 hover:shadow-md transition-shadow duration-300`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`h-12 w-12 rounded-xl ${section.iconBg} border ${section.accent} flex items-center justify-center shrink-0`}
        >
          <Icon className={`h-5 w-5 ${section.iconColor}`} />
        </div>
        <h3 className="text-xl font-black tracking-tight text-brand-text">
          {section.title}
        </h3>
      </div>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-3 text-brand-text/70 leading-relaxed"
          >
            <CheckCircle
              className={`h-4 w-4 mt-0.5 shrink-0 ${section.iconColor}`}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function ApplyNowPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header />

      {/* Hero Banner */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-brand-text">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/3 blur-[100px] -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-green/10 blur-[80px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="container px-4 md:px-8 mx-auto relative z-10">
          <PageBreadcrumb
            variant="dark"
            items={[{ label: 'PG School' }, { label: 'Apply Now' }]}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 max-w-3xl space-y-4"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight">
              Admission{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-green to-brand-yellow">
                Requirements
              </span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed max-w-2xl">
              Everything you need to know before applying to the MSc Agroecology
              and Food Systems programme at UAES.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-20 md:py-28">
        <div className="container px-4 md:px-8 mx-auto max-w-5xl space-y-16">
          {/* O'Level Requirements */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-text/10 bg-white/70 backdrop-blur-sm shadow-lg p-8 md:p-12 space-y-7"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-text/5 border border-brand-text/10 flex items-center justify-center shrink-0">
                <BookOpen className="h-5 w-5 text-brand-text/60" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Entry Requirements
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  O&apos;Level Requirements
                </h2>
              </div>
            </div>
            <p className="text-brand-text/70 leading-relaxed">
              Candidates must possess a minimum of{' '}
              <span className="font-bold text-brand-text">
                five credit passes
              </span>{' '}
              at O&apos;Level, in not more than{' '}
              <span className="font-bold text-brand-text">two sittings</span>,
              including English Language, Mathematics, and three other relevant
              subjects:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {oLevelSubjects.map((subject) => (
                <span
                  key={subject}
                  className="px-3 py-1.5 rounded-full text-sm font-semibold bg-brand-text/5 border border-brand-text/10 text-brand-text/70"
                >
                  {subject}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Higher qualifications */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-green/20 bg-white/70 backdrop-blur-sm shadow-lg p-8 md:p-12 space-y-7"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center shrink-0">
                <ClipboardList className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Higher Qualifications
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  Degree Requirements
                </h2>
              </div>
            </div>
            <p className="text-brand-text/70">
              Candidates must also hold any of the following from institutions
              recognized by the Senate of the University:
            </p>
            <div className="space-y-4">
              {qualifications.map((q, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-brand-green/5 border border-brand-green/15"
                >
                  <span className="h-7 w-7 rounded-full bg-brand-green/10 border border-brand-green/20 flex items-center justify-center text-xs font-black text-green-700 shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-brand-text/75 leading-relaxed">{q}</p>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-brand-text/8">
              <p className="text-brand-text/60 text-sm italic">
                International candidates are required to provide evidence of
                proficiency in English language.
              </p>
            </div>
          </motion.div>

          {/* Mode of Study */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-blue/20 bg-white/70 backdrop-blur-sm shadow-lg p-8 md:p-12 space-y-7"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Programme Structure
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  Mode of Study &amp; Duration
                </h2>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  mode: 'Full Time',
                  min: '4 Semesters',
                  max: '6 Semesters',
                  color: 'border-brand-blue/20 bg-brand-blue/5',
                  label: 'text-blue-700',
                },
                {
                  mode: 'Part Time',
                  min: '6 Semesters',
                  max: '8 Semesters',
                  color: 'border-brand-purple/20 bg-brand-purple/5',
                  label: 'text-violet-700',
                },
              ].map(({ mode, min, max, color, label }) => (
                <div
                  key={mode}
                  className={`p-6 rounded-2xl border ${color} space-y-3`}
                >
                  <p
                    className={`text-sm font-black uppercase tracking-widest ${label}`}
                  >
                    {mode}
                  </p>
                  <div className="flex items-center gap-3 text-sm text-brand-text/70">
                    <span>
                      Min:{' '}
                      <span className="font-bold text-brand-text">{min}</span>
                    </span>
                    <span className="text-brand-text/20">|</span>
                    <span>
                      Max:{' '}
                      <span className="font-bold text-brand-text">{max}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-brand-text/70 leading-relaxed text-sm">
              To apply, visit{' '}
              <a
                href="https://www.uaes.edu.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-brand-text underline underline-offset-2 hover:text-brand-text/70 transition-colors"
              >
                www.uaes.edu.ng
              </a>{' '}
              and click the links for Application Procedure.
            </p>
          </motion.div>

          {/* Policy sections */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black tracking-tight text-brand-text">
              Policies &amp; Regulations
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {policySections.map((section, i) => (
                <SectionCard key={section.title} section={section} index={i} />
              ))}
            </div>
          </div>

          {/* Eligibility to Teach */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-yellow/25 bg-white/70 backdrop-blur-sm shadow-lg p-8 md:p-12 space-y-7"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-yellow/15 border border-brand-yellow/25 flex items-center justify-center shrink-0">
                <Star className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Faculty
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  Eligibility to Teach &amp; Examine
                </h2>
              </div>
            </div>
            <p className="text-brand-text/70">
              The following are eligible to teach and examine courses in the
              Agroecology and Food Systems Programme:
            </p>
            <div className="space-y-4">
              {[
                'Lecturers with a Doctorate Degree and a minimum of two years teaching and research experience in higher institutions.',
                'Lecturers with a Master of Science Degree and a minimum of five years teaching and research experience in higher institutions.',
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-brand-yellow/5 border border-brand-yellow/15"
                >
                  <span className="h-7 w-7 rounded-full bg-brand-yellow/15 border border-brand-yellow/25 flex items-center justify-center text-xs font-black text-amber-700 shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-brand-text/75 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Graduation Requirements */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-green/20 bg-white/70 backdrop-blur-sm shadow-lg p-8 md:p-12 space-y-7"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center shrink-0">
                <GraduationCap className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Graduation
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  Programme Requirements for Graduation
                </h2>
              </div>
            </div>
            <p className="text-brand-text/70">
              The programme consists of course work, research work, internship
              and seminar. To be awarded the MSc, a candidate must fulfil:
            </p>
            <div className="space-y-3">
              {graduationRequirements.map((req, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 text-brand-text/70 leading-relaxed"
                >
                  <CheckCircle className="h-4 w-4 mt-0.5 shrink-0 text-green-600" />
                  <span>{req}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Mode of Assessment / Grading */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-blue/20 bg-white/70 backdrop-blur-sm shadow-lg p-8 md:p-12 space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center shrink-0">
                <Award className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Assessment
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  Mode of Assessment &amp; Course Evaluation
                </h2>
              </div>
            </div>
            <p className="text-brand-text/70 leading-relaxed">
              Students will be assessed on a combination of:{' '}
              <span className="font-semibold text-brand-text">
                Examinations, Continuous Assessments/Assignments, Seminar,
                Internship, and Thesis.
              </span>{' '}
              Students will not be admitted into the examination hall 30 minutes
              after commencement.
            </p>

            {/* Grading table */}
            <div className="overflow-x-auto rounded-2xl border border-brand-text/10 shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-brand-text text-white">
                    <th className="text-left px-6 py-4 font-bold uppercase tracking-widest text-xs">
                      Mark (%)
                    </th>
                    <th className="text-left px-6 py-4 font-bold uppercase tracking-widest text-xs">
                      Letter Grade
                    </th>
                    <th className="text-left px-6 py-4 font-bold uppercase tracking-widest text-xs">
                      Grade Point
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {gradingRows.map((row, i) => (
                    <tr
                      key={row.grade}
                      className={`border-t border-brand-text/8 ${i % 2 === 0 ? 'bg-white/60' : 'bg-brand-text/3'}`}
                    >
                      <td className="px-6 py-4 font-semibold text-brand-text">
                        {row.range}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center justify-center h-7 w-7 rounded-lg font-black text-sm ${
                            row.grade === 'A'
                              ? 'bg-brand-green/15 text-green-700'
                              : row.grade === 'B'
                                ? 'bg-brand-blue/15 text-blue-700'
                                : row.grade === 'C'
                                  ? 'bg-brand-yellow/20 text-amber-700'
                                  : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {row.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-brand-text">
                        {row.point}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 text-brand-text/70 text-sm leading-relaxed">
              <p>
                <span className="font-bold text-brand-text">
                  Continuous Assessment
                </span>{' '}
                constitutes 30% of the total score. The minimum pass mark in any
                course is <span className="font-bold text-brand-text">50%</span>
                . A student who fails a course must repeat it by re-registering.
              </p>
              <p>
                A student must maintain a{' '}
                <span className="font-bold text-brand-text">
                  CGPA of not less than 3.00
                </span>{' '}
                on a 5-point grading system each session. Failure to attain 3.00
                for two consecutive sessions may result in an advised withdrawal
                by the Registrar.
              </p>
            </div>
          </motion.div>

          {/* Supervision Guidelines */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-purple/20 bg-white/70 backdrop-blur-sm shadow-lg p-8 md:p-12 space-y-7"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center shrink-0">
                <Users className="h-5 w-5 text-violet-600" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Guidelines
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  Supervision of Postgraduate Students
                </h2>
              </div>
            </div>
            <div className="space-y-4 text-brand-text/70 leading-relaxed">
              <div className="p-5 rounded-2xl bg-brand-purple/5 border border-brand-purple/15 space-y-2">
                <p className="font-bold text-brand-text text-sm">
                  Assignment of Supervisor
                </p>
                <p>
                  On successful registration, the School of Postgraduate Studies
                  assigns two supervisors — a{' '}
                  <span className="font-semibold text-brand-text">
                    Principal Supervisor
                  </span>{' '}
                  and a{' '}
                  <span className="font-semibold text-brand-text">
                    Co-Supervisor
                  </span>{' '}
                  — taking into account the student&apos;s research interests
                  and the Principal Supervisor&apos;s area of expertise. A
                  lecturer can supervise a maximum of{' '}
                  <span className="font-semibold text-brand-text">
                    five (5) students
                  </span>{' '}
                  as Principal Supervisor.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-brand-purple/5 border border-brand-purple/15 space-y-2">
                <p className="font-bold text-brand-text text-sm">
                  Responsibilities
                </p>
                <p>
                  Supervisors guide students on research topic, design,
                  methodology, and data analysis, submitting semester progress
                  reports. Students must present their proposed research title
                  and design for approval in the{' '}
                  <span className="font-semibold text-brand-text">
                    second semester of Year 1
                  </span>
                  . A supervisor may be changed subject to Senate approval on
                  the recommendation of the Departmental Postgraduate Committee.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Thesis Examination */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-3xl border border-brand-text/10 bg-white/70 backdrop-blur-sm shadow-lg p-8 md:p-12 space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-text/5 border border-brand-text/10 flex items-center justify-center shrink-0">
                <ScrollText className="h-5 w-5 text-brand-text/60" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                  Final Assessment
                </p>
                <h2 className="text-2xl font-black tracking-tight text-brand-text">
                  Thesis Examination
                </h2>
              </div>
            </div>

            {/* Panel of Examiners */}
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                Panel of Examiners
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                {examinerPanel.map((member, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 rounded-xl bg-brand-text/3 border border-brand-text/8"
                  >
                    <span className="h-6 w-6 rounded-full bg-brand-text/10 flex items-center justify-center text-xs font-black text-brand-text/60 shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-brand-text/75 font-medium">
                      {member}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 text-brand-text/70 leading-relaxed text-sm">
              <p>
                A candidate shall submit{' '}
                <span className="font-bold text-brand-text">six copies</span> of
                the Thesis in paper binding to the Dean, School of Postgraduate
                Studies, through the Departmental and Faculty Postgraduate
                Committees — not later than two months before the end of the
                last semester of study.
              </p>
              <p>
                There shall be an oral examination conducted by the Panel of
                Examiners, focusing on the subject of the Thesis and the general
                field of knowledge. The Examiners shall submit a joint report at
                the venue of examination, forwarded to Senate through the Board
                of Studies. Oral examinations may be conducted online at the
                Dean&apos;s discretion.
              </p>
            </div>

            {/* External Examiner */}
            <div className="p-6 rounded-2xl border border-brand-text/10 bg-brand-text/3 space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40">
                External Examiner
              </p>
              <p className="text-brand-text/70 text-sm leading-relaxed">
                Appointed by Senate on recommendation of the Departmental
                Postgraduate Committee. External Examiners are normally{' '}
                <span className="font-bold text-brand-text">Professors</span>,
                though Senior Lecturers and above may be appointed after
                curriculum vitae review by Senate. The External Examiner
                assesses the quality of the Thesis, chairs the oral examination,
                and co-submits a detailed report with other Examiners.
              </p>
            </div>
          </motion.div>

          {/* ── COURSES ── */}

          {/* All Courses */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="space-y-5"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Curriculum
              </p>
              <h2 className="text-2xl font-black tracking-tight text-brand-text">
                List of All Courses
              </h2>
            </div>
            <CourseTable courses={allCourses} total={75} />
          </motion.div>

          {/* Core Courses + Electives side by side on lg */}
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-4"
            >
              <h3 className="text-xl font-black tracking-tight text-brand-text">
                Core Courses
              </h3>
              <CourseTable courses={coreCourses} accent="bg-brand-text" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-black tracking-tight text-brand-text">
                Elective Courses
              </h3>
              <CourseTable
                courses={electiveCourses}
                accent="bg-brand-green/80"
                total={15}
              />
            </motion.div>
          </div>

          {/* Programme Structure by Semester */}
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Timetable
              </p>
              <h2 className="text-2xl font-black tracking-tight text-brand-text">
                Programme Structure
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {semesters.map((sem, i) => (
                <motion.div
                  key={sem.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.55,
                    ease: 'easeOut',
                    delay: i * 0.1,
                  }}
                  className={`rounded-2xl border overflow-hidden shadow-sm ${
                    i % 2 === 0
                      ? 'border-brand-blue/20'
                      : 'border-brand-yellow/25'
                  }`}
                >
                  <div
                    className={`px-6 py-4 ${
                      i % 2 === 0 ? 'bg-brand-blue/10' : 'bg-brand-yellow/10'
                    }`}
                  >
                    <p
                      className={`text-xs font-black uppercase tracking-widest ${
                        i % 2 === 0 ? 'text-blue-700' : 'text-amber-700'
                      }`}
                    >
                      {sem.name}
                    </p>
                  </div>
                  <CourseTable courses={sem.courses} total={sem.total} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── COURSE DESCRIPTIONS ── */}
          <div className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-1">
                Detailed Syllabus
              </p>
              <h2 className="text-2xl font-black tracking-tight text-brand-text">
                Course Descriptions
              </h2>
            </div>
            <div className="space-y-3">
              {courseDescriptions.map((c, i) => (
                <CourseAccordion key={c.code} course={c} index={i} />
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex justify-center"
          >
            <a
              href="https://portal.uaes.edu.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-brand-text px-8 py-4 text-base font-bold text-white shadow-xl hover:shadow-2xl hover:bg-brand-text/90 transition-all duration-300 group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2.5">
                Start Your Application
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
