'use client';

import Link from 'next/link';
import { ShieldX } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center gap-5">
      <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center">
        <ShieldX className="w-8 h-8 text-red-600" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Access Denied</h1>
        <p className="text-slate-500 mt-1.5">
          You don&apos;t have permission to view this page.
        </p>
      </div>
      <Link
        href="/timetable"
        className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors"
      >
        Go Home
      </Link>
    </div>
  );
}
