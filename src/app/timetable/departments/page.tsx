'use client';

import { CrudPage } from '../components/CrudPage';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useToast } from '../components/ui/Toast';
import {
  departmentHooks,
  facultyHooks,
  type Department,
  type Faculty,
} from '../hooks/use-resources';

const columns = [
  { field: 'name', label: 'Department Name' },
  { field: 'code', label: 'Code' },
  {
    field: 'faculty',
    label: 'Faculty',
    format: (val: Faculty | undefined) => val?.name ?? '—',
  },
];

function DepartmentsContent() {
  const { toast } = useToast();
  const { data, isLoading } = departmentHooks.useAll();
  const { data: facultiesRes } = facultyHooks.useAll();
  const create = departmentHooks.useCreate();
  const update = departmentHooks.useUpdate();
  const remove = departmentHooks.useRemove();

  const departments: Department[] = data?.data ?? [];
  const faculties: Faculty[] = facultiesRes?.data ?? [];

  const fields = [
    {
      name: 'faculty_id',
      label: 'Faculty',
      type: 'select' as const,
      required: true,
      options: faculties.map((f) => ({ value: f.id, label: f.name })),
    },
    {
      name: 'name',
      label: 'Department Name',
      type: 'text' as const,
      required: true,
      placeholder: 'Dept. of Computer Science',
    },
    {
      name: 'code',
      label: 'Code',
      type: 'text' as const,
      required: true,
      placeholder: 'CSC',
    },
  ];

  return (
    <CrudPage
      title="Department Management"
      columns={columns}
      data={departments}
      fields={fields}
      isLoading={isLoading}
      onCreate={async (d) => {
        await create.mutateAsync(d);
        toast('Department created', 'success');
      }}
      onUpdate={async (id, d) => {
        await update.mutateAsync({ id, data: d });
        toast('Department updated', 'success');
      }}
      onDelete={async (id) => {
        await remove.mutateAsync(id);
        toast('Department deleted', 'success');
      }}
      getInitialData={(r) => ({
        faculty_id: r.faculty_id,
        name: r.name,
        code: r.code,
      })}
      onError={(err) =>
        toast(err instanceof Error ? err.message : 'Operation failed', 'error')
      }
    />
  );
}

export default function DepartmentsPage() {
  return (
    <ProtectedRoute allowedRoles={['super_admin']}>
      <DepartmentsContent />
    </ProtectedRoute>
  );
}
