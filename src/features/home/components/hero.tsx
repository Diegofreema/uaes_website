'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const data = [
  {
    title: 'Welcome To',
    description: 'UAES Umuagwo, Imo State.',
    subTitle: 'Knowledge, Innovation & Excellence',
    cta_1: 'Virtual Tour',
    cta_2: 'About Us',
    cta_1_link: '/about/tour',
    cta_2_link: '/about/history',
    image: '/slider_0.jpg',
  },
  {
    title: '2025/2026',
    description: 'ADMISSIONS',
    subTitle:
      'Admission into the University of Agriculture and Environmental Sciences (UAES) Umuagwo, Imo State for 2025/2026 academic session has commenced.',
    cta_1: 'Virtual Tour',
    cta_2: 'Apply Now',
    cta_1_link: '/about/tour',
    cta_2_link: '/admissions/undergraduate',
    image: '/slider_3.jpg',
  },
  {
    title: 'UAES Mandate',
    description: 'Donate, Plant & Nurture.',
    subTitle:
      'The University Community are encouraged to donate, plant and nurture a fruit bearing tree with a view to greening the university and creating a sustainable environment.',
    cta_1: 'Virtual Tour',
    cta_2: 'Read More',
    cta_1_link: '/about/tour',
    cta_2_link: '/about/vice-chancellor',
    image: '/slider_4.jpg',
  },
  {
    title: '2025/2026',
    description: 'MATRICULATION',
    subTitle:
      'Cross-Section of registrar, vice Chancellor and the delegates at the 2nd Matriculation Ceremony',
    cta_1: 'Virtual Tour',
    cta_1_link: '/about/tour',
    image: '/slider_6.jpg',
  },
];

const AUTOPLAY_INTERVAL = 6000;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
  }),
};

export const Hero = () => {
  const [[activeIndex, direction], setSlide] = useState([0, 0]);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback((newIndex: number, dir: number) => {
    setSlide([(newIndex + data.length) % data.length, dir]);
  }, []);

  const next = useCallback(() => goTo(activeIndex + 1, 1), [activeIndex, goTo]);
  const prev = useCallback(
    () => goTo(activeIndex - 1, -1),
    [activeIndex, goTo],
  );

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  const slide = data[activeIndex];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: 'calc(100vh - 80px)', minHeight: 500 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={activeIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-0"
        >
          {/* Background image */}
          <Image
            src={slide.image}
            alt={slide.description}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Gradient overlay — dark left, lighter right */}
          <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-black/20" />
          {/* Coloured line accent */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-green-500 via-yellow-400 to-green-600" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div key={activeIndex} className="flex flex-col gap-4">
              {/* Title pill */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0, duration: 0.6 }}
                className="inline-flex items-center gap-2 self-start"
              >
                <span className="block w-8 h-[2px] bg-yellow-400" />
                <span className="text-yellow-400 text-sm md:text-base font-semibold uppercase tracking-[0.2em]">
                  {slide.title}
                </span>
              </motion.div>

              {/* Main heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="font-serif text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-[1.05] tracking-tight"
              >
                {slide.description}
              </motion.h1>

              {/* Sub-text */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-white/70 text-base md:text-lg max-w-xl leading-relaxed"
              >
                {slide.subTitle}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="flex flex-wrap gap-3 mt-2"
              >
                <Link
                  href={slide.cta_1_link}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-none bg-transparent border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/10"
                >
                  <span className="relative z-10">{slide.cta_1}</span>
                  <svg
                    className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
                {slide.cta_2 && slide.cta_2_link && (
                  <Link
                    href={slide.cta_2_link}
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-none bg-yellow-400 px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-yellow-300"
                  >
                    <span className="relative z-10">{slide.cta_2}</span>
                    <svg
                      className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                )}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide counter + progress */}
      <div className="absolute bottom-8 right-8 z-10 flex flex-col items-end gap-4">
        <span className="font-mono text-xs text-white/50 tracking-widest">
          {String(activeIndex + 1).padStart(2, '0')} /{' '}
          {String(data.length).padStart(2, '0')}
        </span>
        {/* Vertical progress bars */}
        <div className="flex gap-1.5">
          {data.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > activeIndex ? 1 : -1)}
              aria-label={`Go to slide ${i + 1}`}
              className="relative h-12 w-[3px] overflow-hidden rounded-full bg-white/25"
            >
              {i === activeIndex && (
                <motion.span
                  key={activeIndex}
                  className="absolute top-0 left-0 w-full bg-yellow-400 origin-top"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: AUTOPLAY_INTERVAL / 1000,
                    ease: 'linear',
                  }}
                  style={{ height: '100%' }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-sm transition-all hover:bg-black/40 hover:border-white/60"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 md:right-24 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-sm transition-all hover:bg-black/40 hover:border-white/60"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Thumbnail strip at the bottom left */}
      <div className="absolute bottom-8 left-6 md:left-12 z-10 hidden md:flex items-end gap-2">
        {data.map((item, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > activeIndex ? 1 : -1)}
            aria-label={`Go to slide ${i + 1}`}
            className={`relative overflow-hidden transition-all duration-300 ${
              i === activeIndex
                ? 'w-24 h-14 ring-2 ring-yellow-400 opacity-100'
                : 'w-16 h-10 opacity-50 hover:opacity-80'
            }`}
          >
            <Image
              src={item.image}
              alt={item.description}
              fill
              className="object-cover"
              sizes="96px"
            />
          </button>
        ))}
      </div>
    </section>
  );
};
