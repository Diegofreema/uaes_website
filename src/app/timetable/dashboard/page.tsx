'use client';

import Link from 'next/link';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useAuth } from '../lib/auth-context';
import {
  BookOpen,
  Clock,
  Home,
  Users,
  BookMarked,
  Building2,
  Layers,
  CalendarDays,
} from 'lucide-react';

interface DashboardCard {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  color: string;
  permission?: string;
}

const cards: DashboardCard[] = [
  {
    title: 'Timetable',
    description: 'Manage and organize academic schedules',
    href: '/timetable/timetable-manage',
    icon: CalendarDays,
    color: 'indigo',
    permission: 'MANAGE_TIMETABLE',
  },
  {
    title: 'Venues',
    description: 'Configure lecture halls and labs',
    href: '/timetable/venues',
    icon: Home,
    color: 'violet',
    permission: 'MANAGE_VENUES',
  },
  {
    title: 'Time Slots',
    description: 'Define session start and end times',
    href: '/timetable/timeslots',
    icon: Clock,
    color: 'sky',
    permission: 'MANAGE_TIMESLOTS',
  },
  {
    title: 'Classrooms',
    description: 'Manage student cohorts and groups',
    href: '/timetable/classrooms',
    icon: Layers,
    color: 'teal',
    permission: 'MANAGE_CLASSROOMS',
  },
  {
    title: 'Users',
    description: 'Administer system access and roles',
    href: '/timetable/users',
    icon: Users,
    color: 'orange',
    permission: 'MANAGE_USERS',
  },
  {
    title: 'Faculties',
    description: 'Manage university faculties',
    href: '/timetable/faculties',
    icon: Building2,
    color: 'rose',
    permission: 'MANAGE_FACULTIES',
  },
  {
    title: 'Departments',
    description: 'Organize departments per faculty',
    href: '/timetable/departments',
    icon: BookMarked,
    color: 'amber',
    permission: 'MANAGE_DEPARTMENTS',
  },
  {
    title: 'Courses',
    description: 'Create and manage course listings',
    href: '/timetable/courses',
    icon: BookOpen,
    color: 'emerald',
    permission: 'MANAGE_COURSES',
  },
];

const colorMap: Record<string, string> = {
  indigo: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100',
  violet: 'bg-violet-50 text-violet-600 group-hover:bg-violet-100',
  sky: 'bg-sky-50 text-sky-600 group-hover:bg-sky-100',
  teal: 'bg-teal-50 text-teal-600 group-hover:bg-teal-100',
  orange: 'bg-orange-50 text-orange-600 group-hover:bg-orange-100',
  rose: 'bg-rose-50 text-rose-600 group-hover:bg-rose-100',
  amber: 'bg-amber-50 text-amber-600 group-hover:bg-amber-100',
  emerald: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100',
};

function DashboardContent() {
  const { user, hasPermission } = useAuth();

  const visibleCards = cards.filter(
    (c) => !c.permission || hasPermission(c.permission),
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">
          Welcome back,{' '}
          <span className="font-medium text-slate-700">{user?.name}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {visibleCards.map(({ title, description, href, icon: Icon, color }) => (
          <Link
            key={href}
            href={href}
            className="group bg-white rounded-2xl border border-slate-200/60 shadow-sm p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors ${colorMap[color]}`}
            >
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-1">{title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              {description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
      <DashboardContent />
    </ProtectedRoute>
  );
}
