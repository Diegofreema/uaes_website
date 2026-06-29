'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, ExternalLink, ArrowUpRight } from 'lucide-react';

const quickLinks = [
  { name: 'About Us', href: '/about/mission-vision' },
  { name: 'Our History', href: '/about/history' },
  { name: 'Vice Chancellor', href: '/about/vice-chancellor' },
  { name: 'Events & News', href: '/events/news' },
  { name: 'Contact Us', href: '/contact' },
];

const academicsLinks = [
  { name: 'Undergraduate', href: '/admissions/undergraduate' },
  { name: 'PG Programs', href: '/pg-school/pg-programs' },
  { name: 'Faculties', href: '/academics/faculties/agriculture' },

  { name: 'Journals', href: '/academics/journals/ujistd' },
  { name: 'Admission List', href: '/admissions/admission-list' },
];

const portalLinks = [
  {
    name: 'Student Portal',
    href: 'https://portal.uaes.edu.ng/',
    external: true,
  },
  {
    name: 'Apply Now',
    href: 'https://portal.uaes.edu.ng/students/newapplicant',
    external: true,
  },
  { name: 'E-library', href: 'https://ajls.ng/', external: true },
  { name: 'Webmail', href: 'https://uaes.edu.ng/webmail', external: true },
  {
    name: 'Mobile App',
    href: 'https://uaes.edu.ng/appsfolder/uaes-app.apk',
    external: true,
  },
];

const openingHours = [
  { day: 'Mon – Fri', time: '8:00 am – 5:00 pm', open: true },
  { day: 'Saturday', time: 'No Admission / Enquiry', open: false },
  { day: 'Sunday', time: 'No Admission / Enquiry', open: false },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

type FooterLinkProps = { name: string; href: string; external?: boolean };

const FooterLink = ({ name, href, external }: FooterLinkProps) => (
  <li>
    {external ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-1.5 text-white/60 hover:text-white transition-colors duration-200 text-sm"
      >
        {name}
        <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
      </a>
    ) : (
      <Link
        href={href}
        className="group flex items-center gap-1.5 text-white/60 hover:text-white transition-colors duration-200 text-sm"
      >
        {name}
        <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>
    )}
  </li>
);

const FooterColumnHeader = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-3">
    <span className="inline-block h-px w-6 bg-white/20 rounded-full" />
    {children}
  </h3>
);

export const Footer = () => {
  return (
    <footer className="relative bg-[#111D30] text-white overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-white/2 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-white/2 blur-[80px]" />
      </div>

      <div className="relative z-10">
        {/* Main footer grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="container mx-auto px-6 md:px-8 pt-16 pb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Branding + Contact */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-4 space-y-8"
            >
              <Link href="/" aria-label="UAES Home">
                <Image
                  src="/logo-footer.png"
                  alt="University of Agriculture and Environmental Sciences"
                  width={200}
                  height={50}
                  className="object-contain "
                />
              </Link>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                The University of Agriculture and Environmental Sciences (UAES)
                Umuagwo, is a public University established by the act of Imo
                State Parliament Law No. 4 of 2019. The establishment of this
                University was a direct response of the Government of Imo State
                to the burning need for more credible tertiary Institutions
                needed to address the yearnings of the teeming youths of Imo
                State and the broader South-Eastern Nigeria desiring for
                qualitative third level education.
              </p>

              {/* Contact Info */}
              <div className="space-y-5">
                <a
                  href="mailto:info@uaes.edu.ng"
                  className="flex items-start gap-3 group"
                >
                  <div className="h-8 w-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                    <Mail className="h-4 w-4 text-white/70" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-white/40 mb-0.5">
                      Email
                    </p>
                    <p className="text-sm text-white/80 group-hover:text-white transition-colors">
                      info@uaes.edu.ng
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4 text-white/70" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-white/40 mb-0.5">
                      Address
                    </p>
                    <p className="text-sm text-white/80 leading-relaxed">
                      Km 26, Owerri–Port Harcourt Road, Umuagwo Ohaji. PMB 1038
                      Owerri, Imo State, Nigeria.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <FooterColumnHeader>Site</FooterColumnHeader>
              <ul className="space-y-3.5">
                {quickLinks.map((link) => (
                  <FooterLink
                    key={link.name}
                    name={link.name}
                    href={link.href}
                  />
                ))}
              </ul>
            </motion.div>

            {/* Academics */}
            <motion.div variants={itemVariants} className="lg:col-span-3">
              <FooterColumnHeader>Academics</FooterColumnHeader>
              <ul className="space-y-3.5">
                {academicsLinks.map((link) => (
                  <FooterLink
                    key={link.name}
                    name={link.name}
                    href={link.href}
                  />
                ))}
              </ul>
            </motion.div>

            {/* Portal Links + Opening Hours */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-3 space-y-10"
            >
              <div>
                <FooterColumnHeader>Portal</FooterColumnHeader>
                <ul className="space-y-3.5">
                  {portalLinks.map((link) => (
                    <FooterLink
                      key={link.name}
                      name={link.name}
                      href={link.href}
                      external={link.external}
                    />
                  ))}
                </ul>
              </div>

              <div>
                <FooterColumnHeader>
                  <Clock className="h-3 w-3 inline mr-1" />
                  Hours
                </FooterColumnHeader>
                <ul className="space-y-3">
                  {openingHours.map(({ day, time, open }) => (
                    <li
                      key={day}
                      className="flex items-start justify-between gap-4"
                    >
                      <span className="text-sm text-white/60 shrink-0">
                        {day}
                      </span>
                      <span
                        className={`text-sm text-right ${open ? 'text-white/90' : 'text-white/35 italic'}`}
                      >
                        {time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="relative border-t border-white/8">
          <div className="container mx-auto px-6 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/30">
            <p>
              &copy; Copyright 2023. All Rights Reserved by{' '}
              <span className="text-white/50 font-medium">UAES</span>
            </p>
            <p>
              Powered by{' '}
              <a
                href="https://netpro.com.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white/80 transition-colors font-medium"
              >
                Netpro Africa
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
