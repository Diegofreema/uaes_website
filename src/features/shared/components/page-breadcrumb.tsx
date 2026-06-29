'use client';

import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageBreadcrumbProps = {
  items: BreadcrumbItem[];
  /** Use 'dark' when breadcrumb sits on a dark/coloured background */
  variant?: 'light' | 'dark';
};

export const PageBreadcrumb = ({
  items,
  variant = 'light',
}: PageBreadcrumbProps) => {
  const isDark = variant === 'dark';

  const baseClass = isDark ? 'text-white/50' : 'text-brand-text/50';
  const homeHover = isDark ? 'hover:text-white' : 'hover:text-brand-text';
  const linkHover = isDark ? 'hover:text-white' : 'hover:text-brand-text';
  const activeClass = isDark
    ? 'text-white font-semibold'
    : 'text-brand-text font-semibold';

  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      aria-label="breadcrumb"
      className={`flex items-center gap-1.5 text-sm ${baseClass} flex-wrap`}
    >
      <Link
        href="/"
        className={`flex items-center gap-1 ${homeHover} transition-colors duration-200 shrink-0`}
      >
        <Home className="h-3.5 w-3.5" />
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-40 shrink-0" />
            {isLast || !item.href ? (
              <span className={isLast ? activeClass : ''}>{item.label}</span>
            ) : (
              <Link
                href={item.href}
                className={`${linkHover} transition-colors duration-200`}
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </motion.nav>
  );
};
