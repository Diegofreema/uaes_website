'use client';

// ─── Timetable Management Page ─────────────────────────────────────────────────
// More complex than other CRUD pages because the form has 4 dependent selects
// that are populated from parallel API queries. Still uses CrudPage for the
// list/table/delete — only the form rendering is custom.

import { useState } from 'react';
import { CrudPage } from '../components/CrudPage';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useToast } from '../components/ui/Toast';
import {
  timetableHooks,
  courseHooks,
  venueHooks,
  timeslotHooks,
  classroomHooks,
  type TimetableEntry,
  type Course,
  type Venue,
  type TimeSlot,
  type Classroom,
} from '../hooks/use-resources';

const columns = [
  {
    field: 'course',
    label: 'Course',
    format: (val: Course | undefined) =>
      val ? `${val.code} – ${val.title}` : '—',
  },
  {
    field: 'class_room',
    label: 'Class',
    format: (val: Classroom | undefined) => val?.name ?? '—',
  },
  {
    field: 'venue',
    label: 'Venue',
    format: (val: Venue | undefined) => val?.name ?? '—',
  },
  {
    field: 'time_slot',
    label: 'Time',
    format: (val: TimeSlot | undefined) =>
      val ? `${val.day} ${val.start_time}–${val.end_time}` : '—',
  },
];

function TimetableManageContent() {
  const [page, setPage] = useState(1);
  const { toast } = useToast();

  // Main data
  const { data, isLoading } = timetableHooks.useList(page);
  const create = timetableHooks.useCreate();
  const update = timetableHooks.useUpdate();
  const remove = timetableHooks.useRemove();

  // Dropdown data (loaded all at once for form selects)
  const { data: coursesRes } = courseHooks.useAll();
  const { data: venuesRes } = venueHooks.useAll();
  const { data: slotsRes } = timeslotHooks.useAll();
  const { data: classroomsRes } = classroomHooks.useAll();

  const entries: TimetableEntry[] = data?.data ?? [];
  const courses: Course[] = coursesRes?.data ?? [];
  const venues: Venue[] = venuesRes?.data ?? [];
  const slots: TimeSlot[] = slotsRes?.data ?? [];
  const classrooms: Classroom[] = classroomsRes?.data ?? [];

  const fields = [
    {
      name: 'course_id',
      label: 'Course',
      type: 'select' as const,
      required: true,
      options: courses.map((c) => ({
        value: c.id,
        label: `${c.code} – ${c.title}`,
      })),
    },
    {
      name: 'class_id',
      label: 'Classroom',
      type: 'select' as const,
      required: true,
      options: classrooms.map((c) => ({ value: c.id, label: c.name })),
    },
    {
      name: 'venue_id',
      label: 'Venue',
      type: 'select' as const,
      required: true,
      options: venues.map((v) => ({ value: v.id, label: v.name })),
    },
    {
      name: 'timeslot_id',
      label: 'Time Slot',
      type: 'select' as const,
      required: true,
      options: slots.map((t) => ({
        value: t.id,
        label: `${t.day} ${t.start_time}–${t.end_time}`,
      })),
    },
  ];

  return (
    <CrudPage
      title="Timetable Management"
      addLabel="Add Timetable Entry"
      columns={columns}
      data={entries}
      fields={fields}
      isLoading={isLoading}
      modalSize="lg"
      pagination={
        data
          ? {
              page,
              totalPages: data.totalPages,
              total: data.total,
              perPage: data.perPage,
            }
          : undefined
      }
      onPageChange={setPage}
      onCreate={async (d) => {
        await create.mutateAsync(d);
        toast('Entry created', 'success');
      }}
      onUpdate={async (id, d) => {
        await update.mutateAsync({ id, data: d });
        toast('Entry updated', 'success');
      }}
      onDelete={async (id) => {
        await remove.mutateAsync(id);
        toast('Entry deleted', 'success');
      }}
      getInitialData={(r) => ({
        course_id: r.course_id,
        class_id: r.class_id,
        venue_id: r.venue_id,
        timeslot_id: r.timeslot_id,
      })}
      onError={(err) =>
        toast(err instanceof Error ? err.message : 'Operation failed', 'error')
      }
    />
  );
}

export default function TimetableManagePage() {
  return (
    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
      <TimetableManageContent />
    </ProtectedRoute>
  );
}
