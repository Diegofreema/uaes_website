// ─── Types ────────────────────────────────────────────────────────────────────
export type NewsCategory =
  | 'All'
  | 'Research'
  | 'Campus'
  | 'Events'
  | 'Admissions'
  | 'Academics';

export type NewsArticle = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string; // Full article HTML-safe body (paragraphs separated by \n\n)
  category: Exclude<NewsCategory, 'All'>;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
  image: string;
};

// ─── Category Config ──────────────────────────────────────────────────────────
export const CATEGORIES: NewsCategory[] = [
  'All',
  'Research',
  'Campus',
  'Events',
  'Admissions',
  'Academics',
];

export const CATEGORY_COLORS: Record<Exclude<NewsCategory, 'All'>, string> = {
  Research: 'bg-brand-green/10 text-green-700 border-brand-green/20',
  Campus: 'bg-brand-blue/10 text-blue-700 border-brand-blue/20',
  Events: 'bg-brand-yellow/15 text-amber-700 border-brand-yellow/25',
  Admissions: 'bg-brand-purple/10 text-violet-700 border-brand-purple/20',
  Academics: 'bg-orange-400/10 text-orange-700 border-orange-400/20',
};

// ─── News Data ────────────────────────────────────────────────────────────────
export const NEWS: NewsArticle[] = [
  {
    id: 1,
    slug: 'uaes-agricultural-research-initiative',
    title: 'UAES Launches Groundbreaking Agricultural Research Initiative',
    excerpt:
      'The University of Agriculture and Environmental Sciences has launched a new research programme in partnership with national bodies to develop sustainable farming practices.',
    body: `The University of Agriculture and Environmental Sciences (UAES), Umuagwo, has officially launched a landmark agricultural research initiative aimed at addressing food insecurity across South-Eastern Nigeria. The initiative, developed in partnership with the Federal Ministry of Agriculture and Rural Development, will run for a period of three years with an initial funding of ₦450 million.

The research programme focuses on developing climate-resilient crop varieties, improving soil management techniques, and promoting sustainable farming practices among smallholder farmers in Imo State and its environs.

Speaking at the launch ceremony, the Acting Vice Chancellor, Prof. Christopher C. Eze, JP., described the initiative as a major milestone for the university and for agricultural development in Nigeria. "This programme reflects our unwavering commitment to translating academic knowledge into real-world solutions that benefit our communities," he said.

The research teams drawn from the Faculty of Agriculture and the Faculty of Environmental Sciences will work alongside extension service workers to ensure the findings are effectively disseminated to farming communities across the state.

UAES invites interested industry partners and development organisations to collaborate and contribute to this national effort in building a food-secure Nigeria.`,
    category: 'Research',
    date: 'Feb 20, 2024',
    readTime: '5 min read',
    author: 'UAES Media Office',
    featured: true,
    image: '/gallery-1.jpg',
  },
  {
    id: 2,
    slug: 'new-science-laboratory-commissioned',
    title: 'New State-of-the-Art Science Laboratory Commissioned',
    excerpt:
      'The Vice Chancellor officially commissioned a modern multi-disciplinary science laboratory equipped with the latest instruments.',
    body: `In a ceremony attended by senior academic staff, students, and distinguished guests, the Acting Vice Chancellor of UAES officially commissioned the university's new multi-disciplinary science laboratory at the Umuagwo campus.

The facility, which was funded through a TETFUND Physical Infrastructure Development grant, features modern analytical instruments including spectrophotometers, gas chromatographs, atomic absorption spectrometers, and digital microscopy workstations.

The laboratory is designed to accommodate both undergraduate practicals and advanced postgraduate research, significantly expanding the university's research capacity and reducing the time students previously spent travelling to external facilities.

"This laboratory represents our commitment to providing world-class infrastructure for learning and discovery," said the Vice Chancellor during the commissioning address. "We are building a university that will be renowned nationally and internationally."

The facility will be managed by the Faculty of Environmental Sciences and will be open to students and researchers from all faculties on a scheduled basis.`,
    category: 'Campus',
    date: 'Feb 14, 2024',
    readTime: '3 min read',
    author: 'UAES Communications',
    image: '/gallery-2.jpg',
  },
  {
    id: 3,
    slug: '2024-2025-undergraduate-admissions-open',
    title: '2024/2025 Undergraduate Admissions Now Open',
    excerpt:
      'UAES is pleased to announce the commencement of its 2024/2025 undergraduate admissions exercise.',
    body: `The University of Agriculture and Environmental Sciences (UAES), Umuagwo, is pleased to announce the official commencement of its 2024/2025 academic session undergraduate admissions exercise.

Prospective students who participated in the Unified Tertiary Matriculation Examination (UTME) and scored the minimum required cut-off mark of 180 are encouraged to visit the UAES student portal at https://portal.uaes.edu.ng to begin their application process.

The university offers programmes across its Faculties of Agriculture, Environmental Sciences, Natural Sciences, and Social Sciences, among others. Qualified candidates will be required to sit for the Post-UTME screening exercise, the date of which will be announced shortly.

Direct Entry candidates who hold at least two A-Level passes or an equivalent qualification are also invited to apply. All applications must be submitted online. No manual applications will be entertained.

The Registrar's Office encourages all prospective applicants to ensure their credentials are authentic and to adhere to all published deadlines. For enquiries, contact the Admissions Office via admission@uaes.edu.ng.`,
    category: 'Admissions',
    date: 'Feb 10, 2024',
    readTime: '2 min read',
    author: 'UAES Admissions Office',
    image: '/gallery-3.jpg',
  },
  {
    id: 4,
    slug: 'annual-agricultural-summit-2024',
    title: 'Annual Agricultural Summit Draws Experts from Across Nigeria',
    excerpt:
      'Leading agricultural scientists, policy makers, and private sector players gathered at UAES for the annual summit.',
    body: `The University of Agriculture and Environmental Sciences hosted its Annual Agricultural Summit with the theme: "Technology-Driven Agriculture for a Sustainable Future." The two-day event attracted over 500 participants including researchers, government officials, NGO representatives, and private agribusiness leaders from across Nigeria.

Keynote speakers explored topics ranging from precision agriculture and digital farming tools, to policy frameworks for achieving food sovereignty in Nigeria. The summit also featured panel discussions on climate change adaptation, rural extension delivery systems, and youth engagement in agriculture.

A highlight of the event was the inaugural UAES Agro-Innovation Exhibition, where research teams and student groups showcased cutting-edge agricultural solutions developed on campus. Products on display included bio-organic fertiliser formulations, mobile crop disease detection applications, and low-cost drip irrigation prototypes.

The summit concluded with the adoption of the "Umuagwo Declaration" — a communiqué calling on government at all levels to increase funding for agricultural research and to mainstream technology adoption in the nation's agricultural value chains.

The next edition of the summit is slated for early 2025.`,
    category: 'Events',
    date: 'Feb 5, 2024',
    readTime: '4 min read',
    author: 'UAES Media Office',
    image: '/gallery-4.jpg',
  },
  {
    id: 5,
    slug: 'new-postgraduate-programmes-environmental-sciences',
    title:
      'Faculty of Environmental Sciences Introduces New Postgraduate Programmes',
    excerpt:
      'Following NUC approval, the Faculty of Environmental Sciences has introduced three new postgraduate programmes.',
    body: `The Faculty of Environmental Sciences at the University of Agriculture and Environmental Sciences has received the formal approval of the National Universities Commission (NUC) to introduce three new postgraduate programmes for the 2024/2025 academic session.

The new programmes are: MSc. Environmental Management and Sustainability, MSc. Geographic Information Systems and Remote Sensing, and Ph.D. Environmental Policy and Governance. These additions bring the total number of approved postgraduate programmes at the faculty to nine.

The Dean of the Faculty of Environmental Sciences, in a statement, expressed delight at the NUC's approval and described the new programmes as timely and relevant to Nigeria's developmental challenges. "These programmes will train a new generation of environmental professionals equipped to address the issues of climate change, land use, and natural resource depletion," the statement read.

Candidates interested in the new programmes are encouraged to apply through the UAES student portal. Scholarships and research assistantships will be available to outstanding applicants. Further details will be published on the university's official website.`,
    category: 'Academics',
    date: 'Jan 28, 2024',
    readTime: '3 min read',
    author: 'Faculty of Environmental Sciences',
    image: '/gallery-1.jpg',
  },
  {
    id: 6,
    slug: 'students-win-national-agro-innovation-challenge',
    title: 'UAES Students Win National Agro-Innovation Challenge',
    excerpt:
      'A team of five UAES students clinched first place at the National Agro-Innovation Challenge held in Abuja.',
    body: `A five-member team from UAES has emerged as the overall winner of the 2024 National Agro-Innovation Challenge (NAIC) held in Abuja, competing against 42 other university teams from across the country.

The UAES team, drawn from the Department of Agricultural Engineering and the Department of Computer Science, presented a solar-powered automated irrigation system designed specifically for smallholder farmers in semi-arid and sub-humid regions. The system uses soil moisture sensors and a mobile application to automate water delivery, reducing water usage by up to 60% compared to conventional irrigation.

The panel of judges praised the team's solution for its affordability, local materials sourcing, and ease of maintenance — attributes that make it particularly applicable to the realities of Nigerian agriculture.

The team received a cash prize of ₦5 million and a six-month mentorship placement with a leading agribusiness firm. The Vice Chancellor congratulated the students and their supervisors, describing their achievement as a proud moment for the entire UAES community.

The university has committed to supporting the commercialisation of the irrigation system through its Technology Transfer and Innovation office.`,
    category: 'Campus',
    date: 'Jan 20, 2024',
    readTime: '4 min read',
    author: 'UAES Communications',
    image: '/gallery-2.jpg',
  },
  {
    id: 7,
    slug: 'uaes-signs-mou-international-research-centres',
    title: 'UAES Signs MoU with International Agricultural Research Centres',
    excerpt:
      'UAES has formalised its partnership with two international research centres, enabling exchange programmes and joint research.',
    body: `The University of Agriculture and Environmental Sciences has formalised partnerships with two internationally recognised agricultural research bodies through the signing of Memoranda of Understanding (MoU): the International Institute of Tropical Agriculture (IITA), and the African Centre for Biodiversity (ACB).

The agreements, signed during a ceremony at the UAES Umuagwo campus, pave the way for academic staff and postgraduate student exchange programmes, joint grant applications, co-authored research publications, and shared laboratory access.

The Vice Chancellor, in his remarks, highlighted the strategic importance of international collaborations in elevating the academic profile of UAES. "These partnerships will expose our faculty and students to world-class research environments and help us attract international funding and recognition," he noted.

Under the IITA partnership, UAES will serve as a satellite research station for a multi-country study on cassava brown streak disease management. The ACB partnership will focus on biodiversity conservation research in the lower Niger Delta ecosystem.

Both institutions commended UAES for its dynamic leadership and its growing research output, expressing confidence that the partnerships would be mutually beneficial.`,
    category: 'Research',
    date: 'Jan 15, 2024',
    readTime: '3 min read',
    author: 'UAES Research Office',
    image: '/gallery-3.jpg',
  },
  {
    id: 8,
    slug: 'convocation-ceremony-march-2024',
    title: 'Convocation Ceremony Set for March 2024',
    excerpt:
      'The University has announced its upcoming convocation ceremony scheduled for March 2024.',
    body: `The University of Agriculture and Environmental Sciences, Umuagwo, has announced that its convocation ceremony for graduating students of the 2022/2023 academic session will hold in March 2024. The exact date and detailed programme of events will be communicated shortly via official university channels.

Graduating students are urged to complete all academic and financial clearance requirements through the student portal as a matter of urgency. Students who have outstanding library dues, departmental levies, or examination debts are advised to settle them immediately to avoid being excluded from the ceremony.

The Academic Registrar's circular also notes that convocation gowns will be distributed at designated points on campus from two weeks before the ceremony. Students are to bring a printout of their clearance completion certificate when collecting their gowns.

The ceremony is expected to attract dignitaries including the Imo State Governor, members of the Governing Council, and distinguished alumni. Families of graduating students are welcome and will be accommodated in a specially designated seating area.

For enquiries regarding the convocation, please contact the Examinations and Records Division via registrar@uaes.edu.ng.`,
    category: 'Events',
    date: 'Jan 10, 2024',
    readTime: '2 min read',
    author: "UAES Registrar's Office",
    image: '/gallery-4.jpg',
  },
];
