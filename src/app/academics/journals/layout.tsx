import { JournalHeader } from '@/components/JournalHeader';
import { JournalFooter } from '@/components/JournalFooter';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'University of Agriculture and Environmental Sciences, Umuagwo',
  description: 'Information and details about Academics - Journals at the University of Agriculture and Environmental Sciences, Umuagwo.',
};


export default function JournalsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-brand-bg relative">
      <JournalHeader />
      <main className="flex-1 w-full flex flex-col pt-16">{children}</main>
      <JournalFooter />
    </div>
  );
}
