'use client';

// ─── Timetable Layout ─────────────────────────────────────────────────────────
// Root layout for every page under /timetable.
// Composes: QueryClientProvider → AuthProvider → ToastProvider → header + footer.
// 'use client' is required here because we use useState to avoid singleton
// QueryClient issues during SSR.

import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './lib/auth-context';
import { ToastProvider } from './components/ui/Toast';
import { TimetableHeader } from './components/TimetableHeader';
import { TimetableFooter } from './components/TimetableFooter';

const defaultQueryOptions = {
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
    },
  },
};

function Providers({ children }: { children: React.ReactNode }) {
  // useState ensures one QC per component mount, not a shared global singleton
  const [queryClient] = useState(() => new QueryClient(defaultQueryOptions));
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ToastProvider>{children}</ToastProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default function TimetableLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      <div className="flex flex-col min-h-screen bg-slate-50">
        <TimetableHeader />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8">
          {children}
        </main>
        <TimetableFooter />
      </div>
    </Providers>
  );
}
