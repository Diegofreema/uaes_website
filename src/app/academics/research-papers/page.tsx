
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'University of Agriculture and Environmental Sciences, Umuagwo',
  description: 'Information and details about Academics - Research Papers at the University of Agriculture and Environmental Sciences, Umuagwo.',
};
export default function ResearchPapersPage() {
  return (
    <div className="container mx-auto py-20 px-4 md:px-8">
      <h1 className="text-4xl font-serif font-bold text-brand-text mb-6">
        Research Papers
      </h1>
      <p className="text-lg text-muted-foreground">
        This is the research papers page.
      </p>
    </div>
  );
}
