import type { Metadata } from 'next';
import { HeroSection } from '@/features/about/components/hero-section';
import { DiscoverSection } from '@/features/about/components/discover-section';
import { NeedsSection } from '@/features/about/components/needs-section';
import { ServicesSection } from '@/features/about/components/services-section';
import { LeadershipSection } from '@/features/shared/components/leadership-section';

export const metadata: Metadata = {
  title: 'University of Agriculture and Environmental Sciences, Umuagwo',
  description: 'Information and details about About at the University of Agriculture and Environmental Sciences, Umuagwo.',
};

export default function AboutPage() {
  return (
    <main>
      <HeroSection />
      <DiscoverSection />
      <NeedsSection />
      <ServicesSection />
      <LeadershipSection />
    </main>
  );
}
