'use client';

import { CrudPage } from '../components/CrudPage';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useToast } from '../components/ui/Toast';
import {
  courseHooks,
  departmentHooks,
  type Course,
  type Department,
} from '../hooks/use-resources';
import { LEVELS, SEMESTERS } from '../lib/config';

const columns = [
  { field: 'code', label: 'Code' },
  { field: 'title', label: 'Title' },
  {
    field: 'department',
    label: 'Department',
    format: (val: Department | undefined) => val?.name ?? '—',
  },
  { field: 'credit_unit', label: 'Credits' },
  { field: 'level', label: 'Level' },
  { field: 'semester', label: 'Semester' },
];

function CoursesContent() {
  const { toast } = useToast();
  const { data, isLoading } = courseHooks.useAll();
  const { data: deptsRes } = departmentHooks.useAll();
  const create = courseHooks.useCreate();
  const update = courseHooks.useUpdate();
  const remove = courseHooks.useRemove();

  const courses: Course[] = data?.data ?? [];
  const depts: Department[] = deptsRes?.data ?? [];

  const fields = [
    {
      name: 'department_id',
      label: 'Department',
      type: 'select' as const,
      required: true,
      options: depts.map((d) => ({ value: d.id, label: d.name })),
    },
    {
      name: 'code',
      label: 'Course Code',
      type: 'text' as const,
      required: true,
      placeholder: 'CSC101',
    },
    {
      name: 'title',
      label: 'Course Title',
      type: 'text' as const,
      required: true,
      placeholder: 'Intro to Programming',
    },
    {
      name: 'credit_unit',
      label: 'Credit Units',
      type: 'number' as const,
      required: true,
      min: 1,
      max: 10,
    },
    {
      name: 'level',
      label: 'Level',
      type: 'select' as const,
      required: true,
      options: LEVELS.map((l) => ({ value: l, label: String(l) })),
    },
    {
      name: 'semester',
      label: 'Semester',
      type: 'select' as const,
      required: true,
      options: SEMESTERS.map((s) => ({ value: s, label: `Semester ${s}` })),
    },
    {
      name: 'description',
      label: 'Description',
      type: 'textarea' as const,
      rows: 3,
    },
  ];

  return (
    <CrudPage
      title="Course Management"
      columns={columns}
      data={courses}
      fields={fields}
      isLoading={isLoading}
      modalSize="lg"
      onCreate={async (d) => {
        await create.mutateAsync(d);
        toast('Course created', 'success');
      }}
      onUpdate={async (id, d) => {
        await update.mutateAsync({ id, data: d });
        toast('Course updated', 'success');
      }}
      onDelete={async (id) => {
        await remove.mutateAsync(id);
        toast('Course deleted', 'success');
      }}
      getInitialData={(r) => ({
        department_id: r.department_id,
        code: r.code,
        title: r.title,
        credit_unit: r.credit_unit,
        level: r.level,
        semester: r.semester,
        description: r.description ?? '',
      })}
      onError={(err) =>
        toast(err instanceof Error ? err.message : 'Operation failed', 'error')
      }
    />
  );
}

export default function CoursesPage() {
  return (
    <ProtectedRoute allowedRoles={['super_admin']}>
      <CoursesContent />
    </ProtectedRoute>
  );
}
