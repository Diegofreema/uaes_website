import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export const SectionContainer = ({
  children,
  className,
  containerClassName,
}: SectionContainerProps) => {
  return (
    <section className={cn('py-16 md:py-24', className)}>
      <div className={cn('container mx-auto px-4 md:px-8', containerClassName)}>
        {children}
      </div>
    </section>
  );
};
