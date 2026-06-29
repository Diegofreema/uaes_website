'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import {
  ChevronDown,
  ExternalLink,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Menu,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Nav Data ─────────────────────────────────────────────────────────────────
const aboutLinks = [
  {
    name: 'Our Mission & Vision',
    href: '/about/mission-vision',
    description:
      'Learn about our guiding principles and vision for the future.',
  },
  {
    name: 'Our History',
    href: '/about/history',
    description: 'Discover the roots of our school and our journey.',
  },
  {
    name: 'Our Slogan',
    href: '/about/slogan',
    description: 'What we stand for every day.',
  },
  {
    name: 'Vice Chancellor',
    href: '/about/vice-chancellor',
    description: 'Meet the Vice Chancellor of UAES.',
  },
  {
    name: 'Take a Tour',
    href: '/about/tour',
    description: 'Explore our campus visually.',
  },
  {
    name: 'EU Projects',
    href: 'http://www.eup-uaes.ng',
    description: 'See our international collaborations.',
    external: true,
  },
  {
    name: 'UAES TETFUND Intervention',
    href: '/about/uaes-tetfund-intervention',
    description: 'Learn about our TETFUND intervention projects.',
  },
];

const eventsLinks = [
  {
    name: 'News',
    href: '/events/news',
    description: 'Latest news and announcements.',
  },
];

const pgSchoolLinks = [
  {
    name: 'PG Programs',
    href: '/pg-school/pg-programs',
    description: 'Explore our postgraduate programs.',
  },
  {
    name: 'Apply Now',
    href: '/pg-school/apply-now',
    description: 'Start your application process today.',
  },
  {
    name: 'Admission List',
    href: '/pg-school/pg-admission-list',
    description: 'Check the latest admission list.',
  },
];

const adminLinks = [
  {
    name: 'Council Members',
    href: '/admin-roles/council-members',
    description: 'Meet our governing council members.',
  },
  {
    name: 'UAES Administrators',
    href: '/admin-roles/uaes-administrators',
    description: 'Leadership and administrators.',
  },
  {
    name: 'Dean & Director',
    href: '/admin-roles/dean-director',
    description: 'Academic deans and directors.',
  },
];

const admissionsLinks = [
  {
    name: 'Undergraduate',
    href: '/academics/useful-links/how-to-apply',
    description: 'Information for prospective undergraduates.',
  },
  {
    name: 'Apply Now',
    href: 'https://portal.uaes.edu.ng/students/newapplicant',
    description: 'Start your application journey.',
    external: true,
  },
  {
    name: 'Admission List',
    href: '/admissions/admission-list',
    description: 'Check the current admission list.',
  },
];

const portalLinks = [
  {
    name: 'E-library',
    href: 'https://ajls.ng/',
    description: 'Access our digital library resources.',
    external: true,
  },
  {
    name: 'Login',
    href: 'https://portal.uaes.edu.ng/',
    description: 'Access the student and staff portal.',
    external: true,
  },
  {
    name: 'Download mobile app',
    href: 'https://uaes.edu.ng/appsfolder/uaes-app.apk',
    description: 'Get our official mobile application.',
    external: true,
  },
  {
    name: 'Webmail',
    href: 'https://uaes.edu.ng/webmail',
    description: 'Access institutional email.',
    external: true,
  },
];

// Academics uses a grouped format
const academicsGroups = [
  {
    title: 'Useful Links',
    links: [
      { name: 'How to Apply', href: '/academics/useful-links/how-to-apply' },
      {
        name: 'How to Check Status',
        href: '/academics/useful-links/how-to-check-status',
      },
      {
        name: 'How to Pay Fees',
        href: '/academics/useful-links/how-to-pay-fees',
      },
      {
        name: 'Course Registration',
        href: '/academics/useful-links/course-registration',
      },

      // {
      //   name: 'Timetable',
      //   href: '/timetable',
      // },
    ],
  },
  {
    title: 'Journals',
    links: [
      { name: 'UJISTD', href: '/academics/journals/ujistd' },
      { name: 'UJSMS', href: '/academics/journals/ujsms' },
    ],
  },
  {
    title: 'Faculties',
    links: [
      {
        name: 'Faculty of Agriculture',
        href: '/academics/faculties/agriculture',
      },
      {
        name: 'Faculty of Arts, Management & Social Sciences',
        href: '/academics/faculties/arts-management-social-sciences',
      },
      {
        name: 'Faculty of Engineering',
        href: '/academics/faculties/engineering',
      },
      {
        name: 'Faculty of Environmental Science',
        href: '/academics/faculties/environmental-science',
      },
      {
        name: 'Faculty of Science and Computing',
        href: '/academics/faculties/science-computing',
      },
    ],
  },
  // {
  //   title: 'Research Papers',
  //   links: [{ name: 'Research Papers', href: '/academics/research-papers' }],
  // },
];

// ─── Types ────────────────────────────────────────────────────────────────────
type SimpleLink = {
  name: string;
  href: string;
  description?: string;
  external?: boolean;
};
type GroupedLink = { title: string; links: SimpleLink[] };

// ─── Sub-components ───────────────────────────────────────────────────────────
const ExternalIcon = () => (
  <ExternalLink className="h-3 w-3 inline-block ml-1 opacity-60" />
);

const SimpleDropdown = ({
  links,
  cols = 1,
}: {
  links: SimpleLink[];
  cols?: number;
}) => (
  <ul className={cn('grid gap-1', cols === 2 && 'grid-cols-2')}>
    {links.map((link) => (
      <li key={link.name}>
        <Link
          href={link.href}
          target={link.external ? '_blank' : undefined}
          rel={link.external ? 'noopener noreferrer' : undefined}
          className="block  rounded-lg px-3 py-2.5 hover:bg-brand-text/5 transition-colors duration-150 group"
        >
          <div className="text-sm font-semibold text-brand-text/85 group-hover:text-brand-text leading-none">
            {link.name}
            {link.external && <ExternalIcon />}
          </div>
          {link.description && (
            <p className="text-xs text-brand-text/45 mt-1 leading-snug line-clamp-1">
              {link.description}
            </p>
          )}
        </Link>
      </li>
    ))}
  </ul>
);

const GroupedDropdown = ({ groups }: { groups: GroupedLink[] }) => (
  <div className="grid grid-cols-3 gap-6">
    {groups.map((group) => (
      <div key={group.title}>
        <p className="text-[10px] font-black uppercase tracking-widest text-brand-text/40 mb-2 px-3">
          {group.title}
        </p>
        <ul className="space-y-0.5">
          {group.links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-brand-text/70 hover:text-brand-text hover:bg-brand-text/5 transition-colors duration-150"
              >
                {link.name}
                {link.external && <ExternalIcon />}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

// ─── NavItem — anchors its own dropdown via position:relative ────────────────
type NavItemProps = {
  label: string;
  children: React.ReactNode;
  dropdownWidth?: string;
};

const NavItem = ({ label, children, dropdownWidth = 'w-72' }: NavItemProps) => {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };
  const hide = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        className={cn(
          'flex items-center gap-1 text-sm font-medium text-brand-text/80 hover:text-brand-text transition-colors px-2 py-1.5 rounded-md hover:bg-brand-text/5',
          open && 'text-brand-text',
        )}
      >
        {label}
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        <div
          className={cn(
            'absolute left-0 top-full mt-2 z-50 rounded-2xl border border-brand-text/10 bg-brand-bg/98 backdrop-blur-xl  shadow-2xl shadow-brand-text/10 p-3',
            dropdownWidth,
          )}
          onMouseEnter={show}
          onMouseLeave={hide}
        >
          {/* tiny top arrow */}
          <div className="absolute -top-2 left-5 h-4 w-4 rotate-45 rounded-sm border-t border-l border-brand-text/10 bg-brand-bg" />
          {children}
        </div>
      )}
    </div>
  );
};

// ─── Top Banner ───────────────────────────────────────────────────────────────
const TopBanner = () => {
  return (
    <div className="bg-[#111D30] text-white/80 text-[11px] md:text-xs py-2 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          className="flex items-center gap-4 md:gap-6"
        >
          <a
            href="tel:08173273467"
            className="flex items-center gap-1.5 hover:text-white transition-colors duration-200"
          >
            <Phone className="h-3 w-3 text-white/60" />
            <span>08173273467, 08085586781</span>
          </a>
          <div className="hidden sm:block w-px h-3 bg-white/20" />
          <a
            href="mailto:info@uaes.edu.ng"
            className="flex items-center gap-1.5 hover:text-white transition-colors duration-200"
          >
            <Mail className="h-3 w-3 text-white/60" />
            <span>info@uaes.edu.ng</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
          className="flex items-center gap-3 md:gap-4"
        >
          <a
            href="https://mobile.facebook.com/groups/611216129942000?view=group"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 hover:text-white transition-colors duration-200"
          >
            <div className="bg-white/5 p-1.5 rounded-full group-hover:bg-[#1877F2] group-hover:scale-110 transition-all duration-300 ease-out">
              <Facebook className="h-3 w-3" />
            </div>
            <span className="hidden md:inline font-medium">Facebook</span>
          </a>
          <a
            href="https://twitter.com/uaesOfficial"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 hover:text-white transition-colors duration-200"
          >
            <div className="bg-white/5 p-1.5 rounded-full group-hover:bg-[#1DA1F2] group-hover:scale-110 transition-all duration-300 ease-out">
              <Twitter className="h-3 w-3" />
            </div>
            <span className="hidden md:inline font-medium">Twitter</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

// ─── Mobile Accordion Item ────────────────────────────────────────────────────
type MobileAccordionProps = {
  label: string;
  children: React.ReactNode;
};

const MobileAccordion = ({ label, children }: MobileAccordionProps) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-brand-text/10">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-3.5 text-sm font-semibold text-brand-text/85 hover:text-brand-text transition-colors"
      >
        {label}
        <ChevronDown
          className={cn(
            'h-4 w-4 text-brand-text/50 transition-transform duration-300',
            open && 'rotate-180',
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-3 pl-2 space-y-0.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

type MobileLinkProps = {
  name: string;
  href: string;
  external?: boolean;
  onClick: () => void;
};
const MobileLink = ({ name, href, external, onClick }: MobileLinkProps) => (
  <Link
    href={href}
    target={external ? '_blank' : undefined}
    rel={external ? 'noopener noreferrer' : undefined}
    onClick={onClick}
    className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm text-brand-text/70 hover:text-brand-text hover:bg-brand-text/5 transition-colors"
  >
    {name}
    {external && <ExternalLink className="h-3 w-3 opacity-50" />}
  </Link>
);

// ─── Header ───────────────────────────────────────────────────────────────────
export const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const close = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col border-b bg-brand-bg/95 backdrop-blur supports-backdrop-filter:bg-brand-bg/60">
      <TopBanner />
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2" onClick={close}>
          <Image
            src="/uaes.jpg"
            alt="University of Agriculture and Environmental Sciences Logo"
            width={240}
            height={60}
            className="object-contain"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          <NavItem label="Academics" dropdownWidth="w-[680px]">
            <GroupedDropdown groups={academicsGroups} />
          </NavItem>
          <NavItem label="About" dropdownWidth="w-[560px]">
            <SimpleDropdown links={aboutLinks} cols={2} />
          </NavItem>
          <NavItem label="Admissions" dropdownWidth="w-80">
            <SimpleDropdown links={admissionsLinks} />
          </NavItem>
          <NavItem label="Events" dropdownWidth="w-56">
            <SimpleDropdown links={eventsLinks} />
          </NavItem>
          <NavItem label="PG School" dropdownWidth="w-80">
            <SimpleDropdown links={pgSchoolLinks} />
          </NavItem>
          <NavItem label="Admin" dropdownWidth="w-80">
            <SimpleDropdown links={adminLinks} />
          </NavItem>
          <NavItem label="Portal" dropdownWidth="w-[250px]">
            <SimpleDropdown links={portalLinks} />
          </NavItem>
          <Link
            href="/contact"
            className="text-sm font-medium text-brand-text/80 hover:text-brand-text transition-colors px-2 py-1.5 rounded-md hover:bg-brand-text/5"
          >
            Contact Us
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex items-center justify-center h-10 w-10 rounded-lg hover:bg-brand-text/5 transition-colors"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.span
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <X className="h-5 w-5 text-brand-text" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Menu className="h-5 w-5 text-brand-text" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-brand-text/10 bg-brand-bg"
          >
            <div className="container mx-auto px-4 py-4">
              <MobileAccordion label="Academics">
                {academicsGroups.map((group) => (
                  <div key={group.title} className="mb-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-brand-text/40 px-3 mb-1">
                      {group.title}
                    </p>
                    {group.links.map((link) => (
                      <MobileLink key={link.name} {...link} onClick={close} />
                    ))}
                  </div>
                ))}
              </MobileAccordion>

              <MobileAccordion label="About">
                {aboutLinks.map((link) => (
                  <MobileLink key={link.name} {...link} onClick={close} />
                ))}
              </MobileAccordion>

              <MobileAccordion label="Admissions">
                {admissionsLinks.map((link) => (
                  <MobileLink key={link.name} {...link} onClick={close} />
                ))}
              </MobileAccordion>

              <MobileAccordion label="Events">
                {eventsLinks.map((link) => (
                  <MobileLink key={link.name} {...link} onClick={close} />
                ))}
              </MobileAccordion>

              <MobileAccordion label="PG School">
                {pgSchoolLinks.map((link) => (
                  <MobileLink key={link.name} {...link} onClick={close} />
                ))}
              </MobileAccordion>

              <MobileAccordion label="Admin">
                {adminLinks.map((link) => (
                  <MobileLink key={link.name} {...link} onClick={close} />
                ))}
              </MobileAccordion>

              <MobileAccordion label="Portal">
                {portalLinks.map((link) => (
                  <MobileLink key={link.name} {...link} onClick={close} />
                ))}
              </MobileAccordion>

              {/* Contact Us — standalone */}
              <div className="pt-3">
                <Link
                  href="/contact"
                  onClick={close}
                  className="flex w-full items-center py-3.5 text-sm font-semibold text-brand-text/85 hover:text-brand-text transition-colors border-b border-brand-text/10"
                >
                  Contact Us
                </Link>
              </div>

              {/* Bottom social links */}
              <div className="pt-5 pb-2 flex items-center gap-4">
                <a
                  href="https://mobile.facebook.com/groups/611216129942000?view=group"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-brand-text/60 hover:text-brand-text transition-colors"
                >
                  <div className="bg-brand-text/5 p-1.5 rounded-full group-hover:bg-[#1877F2]/20 transition-colors">
                    <Facebook className="h-3.5 w-3.5" />
                  </div>
                  Facebook
                </a>
                <a
                  href="https://twitter.com/uaesOfficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-brand-text/60 hover:text-brand-text transition-colors"
                >
                  <div className="bg-brand-text/5 p-1.5 rounded-full group-hover:bg-[#1DA1F2]/20 transition-colors">
                    <Twitter className="h-3.5 w-3.5" />
                  </div>
                  Twitter
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
