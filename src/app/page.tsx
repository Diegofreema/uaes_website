import { AnnouncementSection } from '@/features/home/components/announcement-section';
import { ContactSection } from '@/features/home/components/contact-section';
import { FacultiesSection } from '@/features/home/components/faculties-section';
import { GallerySection } from '@/features/home/components/gallery-section';
import { Hero } from '@/features/home/components/hero';
import { NewsGrid } from '@/features/home/components/news-grid';
import { ViceChancellorSection } from '@/features/home/components/vice-chancellor-section';
import { Footer } from '@/features/shared/components/footer';
import { Header } from '@/features/shared/components/header';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'University of Agriculture and Environmental Sciences, Umuagwo',
  description: 'Welcome to the University of Agriculture and Environmental Sciences (UAES), Umuagwo. Discover our programs, admissions, and campus life.',
};


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg relative">
      <Header />
      <main className="flex-1">
        <Hero />

        <ViceChancellorSection />

        <AnnouncementSection />

        <GallerySection />

        <FacultiesSection />

        <NewsGrid />

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
