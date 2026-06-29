'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

const images = [
  {
    id: 1,
    image: '1.jpeg',
  },
  {
    id: 2,
    image: '2.jpeg',
  },
  {
    id: 3,
    image: '3.jpeg',
  },
  {
    id: 4,
    image: '4.jpeg',
  },
];

export const GallerySection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-brand-bg">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[10%] -right-[20%] w-[60%] h-[60%] rounded-full bg-brand-blue/10 blur-[120px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-purple/10 blur-[100px]" />
      </div>

      <div className="container px-4 md:px-6 relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-4 max-w-2xl"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-text/5 border border-brand-text/10 backdrop-blur-md">
              <ImageIcon className="h-4 w-4 text-brand-text opacity-70" />
              <span className="text-xs font-semibold tracking-wide text-brand-text uppercase">
                Campus Life
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-brand-text">
              Glimpse into our{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-text to-brand-text/50">
                Vibrant Life
              </span>
            </h2>
            <p className="text-lg text-brand-text/70">
              Explore the moments that make our university a thriving community
              of excellence and innovation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="shrink-0"
          >
            <Link href="/gallery">
              <Button
                size="lg"
                className="rounded-full px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group border border-brand-text/10 bg-white text-brand-text hover:bg-white/90"
              >
                <span className="relative z-10 flex items-center">
                  View Full Gallery
                  <ArrowRight className="ml-2.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Masonry-style Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:auto-rows-[300px]">
          {images.map((item, index) => {
            // Assign different spans to create a masonry feel
            let spanClass = 'md:col-span-6 md:row-span-1';
            if (index === 0)
              spanClass = 'md:col-span-8 md:row-span-2'; // Large featured image
            else if (index === 1)
              spanClass = 'md:col-span-4 md:row-span-1'; // Small top right
            else if (index === 2)
              spanClass = 'md:col-span-4 md:row-span-1'; // Small bottom right
            else if (index === 3) spanClass = 'md:col-span-12 md:row-span-1'; // Wide bottom

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.7,
                  ease: 'easeOut',
                  delay: index * 0.15,
                }}
                className={`relative rounded-3xl overflow-hidden group shadow-2xl ${spanClass} min-h-[300px]`}
              >
                <div className="absolute inset-0 bg-brand-text/20 group-hover:bg-transparent transition-colors duration-500 z-10" />

                <Image
                  src={`/${item.image}`}
                  alt={`Campus highlight ${item.id}`}
                  fill
                  className="object-cover object-center transition-transform duration-1000 ease-in-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Futuristic overlay borders */}
                <div className="absolute inset-0 border border-white/20 rounded-3xl z-20 pointer-events-none transition-all duration-500 group-hover:border-white/50" />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                {/* Hover Reveal Content */}
                <div className="absolute bottom-0 left-0 w-full p-8 z-30 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-bold text-lg tracking-wide uppercase mb-1">
                        Campus View
                      </p>
                      <div className="h-0.5 w-12 bg-white/50 rounded-full" />
                    </div>
                    <div className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                      <ArrowRight className="h-5 w-5 text-white transform -rotate-45" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
