// ─── Timetable Viewer Hook ─────────────────────────────────────────────────────
// Separate from the admin timetable CRUD hook because it uses a different
// endpoint and is public (no auth). Single Responsibility.

import { useQuery } from '@tanstack/react-query';
import { apiGet } from '../lib/api';
import { DAYS } from '../lib/config';

export type DayKey = (typeof DAYS)[number];

export interface ViewEntry {
  id: number;
  course?: { code: string; title: string };
  venue?: { name: string };
  class_room?: { name: string };
  time_slot?: { start_time: string; end_time: string };
}

export type TimetableByDay = Partial<Record<DayKey, ViewEntry[]>>;

interface ViewFilterParams {
  facultyId: string;
  departmentId: string;
  level: string;
}

export function useViewTimetable(params: ViewFilterParams | null) {
  return useQuery<{ data: TimetableByDay }>({
    queryKey: ['view-timetable', params],
    queryFn: () => {
      if (!params) return Promise.resolve({ data: {} });
      const p = new URLSearchParams();
      if (params.facultyId) p.set('faculty', params.facultyId);
      if (params.departmentId) p.set('department_id', params.departmentId);
      if (params.level) p.set('level', params.level);
      return apiGet<{ data: TimetableByDay }>(
        `/view-timetable?${p.toString()}`,
        { skipAuth: true },
      );
    },
    enabled: !!params,
  });
}
