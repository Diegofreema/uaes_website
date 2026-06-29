'use client';

import { motion } from 'framer-motion';

export const HeroSection = () => {
  return (
    <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center bg-brand-text overflow-hidden">
      {/* Background Image Placeholder */}
      <div
        className="absolute inset-0 opacity-40 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop)',
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.h1
          className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          Revealing Our Dedication to Excellence
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          As an esteemed institution with a rich legacy, we are dedicated to
          providing an exceptional educational experience. The love of Christ
          has gathered us together into one.
        </motion.p>
      </div>
    </section>
  );
};
