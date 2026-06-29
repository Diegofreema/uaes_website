'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CrudPage } from '../components/CrudPage';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useToast } from '../components/ui/Toast';
import {
  classroomHooks,
  type Classroom,
  type Department,
} from '../hooks/use-resources';
import { apiGet } from '../lib/api';
import { LEVELS, SEMESTERS } from '../lib/config';

// ── Columns ──────────────────────────────────────────────────────────────────
// Matches the original classrooms.js table: name, code, department, level, semester

const columns = [
  { field: 'name', label: 'Name' },
  { field: 'code', label: 'Code' },
  {
    field: 'department',
    label: 'Department',
    format: (val: Department | undefined) => val?.name ?? '—',
  },
  { field: 'level', label: 'Level' },
  { field: 'semester', label: 'Semester' },
];

// ── Page ─────────────────────────────────────────────────────────────────────

function ClassroomsContent() {
  const [page, setPage] = useState(1);
  const { toast } = useToast();
  const { data, isLoading } = classroomHooks.useList(page);
  // Fetch departments from /view/departments — same public endpoint
  // the original classrooms.js uses via departmentService.getAll()
  const { data: deptsRes } = useQuery<{ data: Department[] }>({
    queryKey: ['view-departments'],
    queryFn: () =>
      apiGet<{ data: Department[] }>('/view/departments', { skipAuth: true }),
    staleTime: 60_000,
  });
  const create = classroomHooks.useCreate();
  const update = classroomHooks.useUpdate();
  const remove = classroomHooks.useRemove();

  const classrooms: Classroom[] = data?.data ?? [];
  const depts: Department[] = deptsRes?.data ?? [];

  // Fields match the original classrooms.js form exactly:
  // department_id, name, code, level (required), semester (required)
  const fields = [
    {
      name: 'department_id',
      label: 'Department',
      type: 'select' as const,
      required: true,
      options: depts.map((d) => ({ value: d.id, label: d.name })),
    },
    {
      name: 'name',
      label: 'Class Name',
      type: 'text' as const,
      required: true,
      placeholder: 'Year 1 Computer Science',
    },
    {
      name: 'code',
      label: 'Code',
      type: 'text' as const,
      required: true,
      placeholder: 'CS-Y1',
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
  ];

  return (
    <CrudPage
      title="Classroom Management"
      columns={columns}
      data={classrooms}
      fields={fields}
      isLoading={isLoading}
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
        toast('Classroom created', 'success');
      }}
      onUpdate={async (id, d) => {
        await update.mutateAsync({ id, data: d });
        toast('Classroom updated', 'success');
      }}
      onDelete={async (id) => {
        await remove.mutateAsync(id);
        toast('Classroom deleted', 'success');
      }}
      getInitialData={(r) => ({
        department_id: r.department_id ?? '',
        name: r.name,
        code: r.code ?? '',
        level: r.level ?? '',
        semester: r.semester ?? '',
      })}
      onError={(err) =>
        toast(err instanceof Error ? err.message : 'Operation failed', 'error')
      }
    />
  );
}

export default function ClassroomsPage() {
  return (
    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
      <ClassroomsContent />
    </ProtectedRoute>
  );
}
