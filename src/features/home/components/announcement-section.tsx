'use client';

import { motion } from 'framer-motion';
import { Megaphone, ExternalLink } from 'lucide-react';

export const AnnouncementSection = () => {
  return (
    <section className="relative py-12 md:py-20 overflow-hidden bg-brand-bg flex items-center justify-center">
      {/* Background glowing effects */}
      <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-brand-yellow/10 blur-[120px]" />
      </div>

      <div className="container px-4 md:px-6 relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative rounded-[2rem] overflow-hidden bg-brand-text/5  shadow-2xl backdrop-blur-md group"
        >
          {/* Futuristic glowing border using pseudo-elements / borders */}
          <div className="absolute inset-0 rounded-[2rem] pointer-events-none border border-brand-text/10" />
          <div className="absolute inset-0 rounded-[2rem] pointer-events-none border-2 border-transparent group-hover:border-brand-yellow/30 transition-colors duration-700" />

          <div className="absolute inset-0 bg-linear-to-br from-brand-yellow/5 via-transparent to-brand-green/5 pointer-events-none z-0" />

          <div className="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center gap-8 md:gap-14">
            {/* Icon section */}
            <motion.div
              animate={{
                rotate: [0, -10, 10, -10, 10, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 4,
              }}
              className="shrink-0 relative"
            >
              <div className="absolute inset-0 bg-brand-yellow rounded-full blur-2xl opacity-50 animate-pulse" />
              <div className="h-24 w-24 md:h-32 md:w-32 rounded-full bg-linear-to-br from-brand-yellow to-brand-green flex items-center justify-center shadow-[0_0_40px_rgba(241,216,138,0.4)] relative z-10 border-4 border-brand-bg overflow-hidden">
                <Megaphone className="h-10 w-10 md:h-14 md:w-14 text-brand-text relative z-10 drop-shadow-md" />
                <div className="absolute inset-0 bg-linear-to-tr from-white/20 to-transparent pointer-events-none" />
              </div>
            </motion.div>

            {/* Text content */}
            <div className="flex-1 text-center md:text-left space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-text/5 border border-brand-text/10 shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-text opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-text"></span>
                </span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-brand-text">
                  Important Notice
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-brand-text via-brand-text to-brand-text/70">
                Admission! Admission!! Admission!!!
              </h2>

              <p className="text-lg md:text-xl text-brand-text/80 font-medium leading-relaxed max-w-2xl mx-auto md:mx-0">
                Let&apos;s build the future together. We are currently accepting
                applications from suitably qualified candidates into all our
                programmes for the{' '}
                <span className="font-bold text-brand-text">2025/2026</span>{' '}
                academic session.
              </p>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="pt-4 inline-block origin-center md:origin-left"
              >
                <a
                  href="https://portal.uaes.edu.ng/students/newapplicant"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-2 rounded-full bg-brand-text px-8 py-4 md:py-5 text-sm md:text-base font-bold text-brand-bg shadow-[0_10px_30px_rgba(29,26,23,0.3)] hover:shadow-[0_15px_40px_rgba(29,26,23,0.4)] transition-all duration-300 relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center tracking-wide">
                    Apply Now
                    <ExternalLink className="ml-2.5 h-4 w-4 group-hover:translate-x-1 -group-hover:translate-y-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
