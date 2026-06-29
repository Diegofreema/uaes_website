'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export const JournalFooter = () => {
  return (
    <footer className="relative bg-[#111D30] text-white overflow-hidden mt-12">
      {/* Ambient glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-white/2 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-white/2 blur-[80px]" />
      </div>

      <div className="relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="container mx-auto px-6 md:px-8 pt-16 pb-12 grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {/* Branding */}
          <motion.div variants={itemVariants} className="space-y-6">
            <Link href="/" aria-label="UAES Home">
              <div className="relative h-12 w-52">
                <Image
                  src="/journal_logo_black.jpg"
                  alt="UAES Journals"
                  fill
                  unoptimized
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Publishing multidisciplinary scientific research, original
              empirical studies, and innovative reviews.
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-5 md:ml-auto">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-3">
              <span className="inline-block h-px w-6 bg-white/20 rounded-full" />
              Journal Contact Info
            </h3>

            <a
              href="mailto:journals@uaes.edu.ng"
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
                  journals@uaes.edu.ng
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
                <p className="text-sm text-white/80 leading-relaxed max-w-xs">
                  Kilometer 26, Owerri-PortHarcourt Road,Umuagwo Ohaji. PMB 1038
                  Owerri, Imo State, Nigeria
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="relative border-t border-white/8">
          <div className="container mx-auto px-6 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/30">
            <p>
              &copy; Copyright 2026. All Rights Reserved by{' '}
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
