'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const links = [
  { name: 'UJISTD Journal', href: '/academics/journals/ujistd' },
  { name: 'UJSMS Journal', href: '/academics/journals/ujsms' },
  { name: 'Contact', href: '/contact' },
];

export const JournalHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-lg border-b border-zinc-200/50 shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Failsafe to text if image fails to load, though standard is Image */}
        <div className="relative h-10 w-44">
          <Image
            src="/journal_logo.jpg"
            alt="UAES Journals Logo"
            fill
            unoptimized
            className="object-contain object-left"
          />
        </div>

        <nav className="hidden md:flex items-center gap-8 border border-zinc-200/50 bg-white/50 backdrop-blur-md px-6 py-2 rounded-full shadow-sm">
          {links.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(link.href + '/');
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  isActive
                    ? 'text-[#11B67A]'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="header-active-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#11B67A] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
