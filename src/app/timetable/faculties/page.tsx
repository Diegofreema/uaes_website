'use client';

import { CrudPage } from '../components/CrudPage';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useToast } from '../components/ui/Toast';
import { facultyHooks, type Faculty } from '../hooks/use-resources';

const columns = [
  { field: 'name', label: 'Faculty Name' },
  { field: 'code', label: 'Code' },
];

const fields = [
  {
    name: 'name',
    label: 'Faculty Name',
    type: 'text' as const,
    required: true,
    placeholder: 'Faculty of Science',
  },
  {
    name: 'code',
    label: 'Code',
    type: 'text' as const,
    required: true,
    placeholder: 'SCI',
  },
];

function FacultiesContent() {
  const { toast } = useToast();
  const { data, isLoading } = facultyHooks.useAll();
  const create = facultyHooks.useCreate();
  const update = facultyHooks.useUpdate();
  const remove = facultyHooks.useRemove();
  const faculties: Faculty[] = data?.data ?? [];

  return (
    <CrudPage
      title="Faculty Management"
      columns={columns}
      data={faculties}
      fields={fields}
      isLoading={isLoading}
      onCreate={async (d) => {
        await create.mutateAsync(d);
        toast('Faculty created', 'success');
      }}
      onUpdate={async (id, d) => {
        await update.mutateAsync({ id, data: d });
        toast('Faculty updated', 'success');
      }}
      onDelete={async (id) => {
        await remove.mutateAsync(id);
        toast('Faculty deleted', 'success');
      }}
      onError={(err) =>
        toast(err instanceof Error ? err.message : 'Operation failed', 'error')
      }
    />
  );
}

export default function FacultiesPage() {
  return (
    <ProtectedRoute allowedRoles={['super_admin']}>
      <FacultiesContent />
    </ProtectedRoute>
  );
}
