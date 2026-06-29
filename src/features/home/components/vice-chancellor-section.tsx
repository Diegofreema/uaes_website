'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const ViceChancellorSection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-brand-bg flex items-center justify-center">
      {/* Background glowing effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-brand-green/20 blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-brand-yellow/20 blur-[100px]" />
      </div>

      <div className="container px-4 md:px-6 relative z-10 mx-auto">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-[500px] lg:max-w-none group"
          >
            <div className="relative aspect-4/5 rounded-[2rem] overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent z-10" />
              <Image
                src="/vice-chanceller.jpg"
                alt="Prof. Christopher C. Eze, JP."
                fill
                className="object-cover object-top transition-transform duration-700 ease-in-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {/* Futuristic overlay border */}
              <div className="absolute inset-0 border border-white/20 rounded-[2rem] z-20 pointer-events-none" />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/40 transition-colors duration-500 rounded-[2rem] z-20 pointer-events-none shadow-[inset_0_0_20px_rgba(255,255,255,0.1)]" />

              {/* Info overlay */}
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
                    PROF. CHRISTOPHER C. EZE, JP.
                  </h3>
                  <div className="h-1 w-12 bg-brand-green rounded-full mb-4" />
                  <p className="text-sm md:text-base font-semibold text-brand-yellow uppercase tracking-widest mb-2">
                    Ag. VICE CHANCELLOR
                  </p>
                  <p className="text-xs md:text-sm text-white/80 leading-relaxed max-w-[90%]">
                    B.Agric. (Hons) MSc., PhD(Nig) L.L.B., B.L., Dip. in SMEs,
                    FNAAE, FFAMAN, FASN, EMF
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="flex flex-col space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-text/5 border border-brand-text/10 backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-brand-green animate-pulse" />
                <span className="text-xs font-semibold tracking-wide text-brand-text uppercase">
                  Leadership Message
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-text">
                <span className="block text-transparent bg-clip-text bg-linear-to-r from-brand-text to-brand-text/60 mb-2">
                  WELCOME TO
                </span>
                UAES, UMUAGWO
              </h2>
            </div>

            <div className="space-y-6 text-brand-text/80 text-lg md:text-xl leading-relaxed relative">
              {/* Decorator line */}
              <div className="absolute left-0 top-2 bottom-2 w-[3px] bg-linear-to-b from-brand-green via-brand-yellow to-transparent -ml-6 hidden md:block rounded-full" />

              <p>
                It is with great pleasure that I welcome you to the University
                of Agriculture and Environmental Sciences (UAES). Established in
                2019 with the vision of advancing learning and academic
                excellence, UAES has been steadfast in its mission to become a
                citadel of learning—a community distinguished by excellence in
                teaching, research, and service to humanity, as well as a
                catalyst and agent for development.
              </p>
              <p>
                Upon my resumption as the Acting Vice-Chancellor of this
                esteemed institution, I introduced a unique innovation aligned
                with the university&apos;s mandate. I have instructed every
                staff member and student to donate, plant, and nurture a
                fruit-bearing tree to green the university and create a
                sustainable environment.
              </p>
              <p>
                Our collective commitment to transforming our nation must be
                encouraged; therefore, I invite everyone interested in the
                transformation that UAES is championing to join us in fostering
                sustainability in knowledge, practice, and leadership.
              </p>
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="pt-4 origin-left inline-block"
            >
              <Link href="/about/vice-chancellor">
                <Button
                  size="lg"
                  className="rounded-full px-8 py-7 text-base md:text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group border-0 bg-brand-text text-brand-bg hover:bg-brand-text/90"
                >
                  <span className="relative z-10 flex items-center">
                    Read Full Profile
                    <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
