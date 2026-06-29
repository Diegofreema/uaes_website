'use client';

import { useState } from 'react';
import { CrudPage } from '../components/CrudPage';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useToast } from '../components/ui/Toast';
import { venueHooks, type Venue } from '../hooks/use-resources';

const columns = [
  { field: 'name', label: 'Name' },
  { field: 'code', label: 'Code' },
  { field: 'capacity', label: 'Capacity' },
  { field: 'type', label: 'Type' },
];

const fields = [
  {
    name: 'name',
    label: 'Venue Name',
    type: 'text' as const,
    required: true,
    placeholder: 'Main Lecture Hall',
  },
  {
    name: 'code',
    label: 'Code',
    type: 'text' as const,
    required: true,
    placeholder: 'LH101',
  },
  {
    name: 'capacity',
    label: 'Capacity',
    type: 'number' as const,
    required: true,
    min: 1,
  },
  {
    name: 'type',
    label: 'Type',
    type: 'select' as const,
    required: true,
    options: [
      { value: 'Classroom', label: 'Classroom' },
      { value: 'Lab', label: 'Lab' },
      { value: 'Lecture Hall', label: 'Lecture Hall' },
      { value: 'Auditorium', label: 'Auditorium' },
      { value: 'Workshop', label: 'Workshop' },
    ],
  },
];

function VenuesContent() {
  const [page, setPage] = useState(1);
  const { toast } = useToast();
  const { data, isLoading } = venueHooks.useList(page);
  const create = venueHooks.useCreate();
  const update = venueHooks.useUpdate();
  const remove = venueHooks.useRemove();

  const venues: Venue[] = data?.data ?? [];

  return (
    <CrudPage
      title="Venue Management"
      columns={columns}
      data={venues}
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
        toast('Venue created', 'success');
      }}
      onUpdate={async (id, d) => {
        await update.mutateAsync({ id, data: d });
        toast('Venue updated', 'success');
      }}
      onDelete={async (id) => {
        await remove.mutateAsync(id);
        toast('Venue deleted', 'success');
      }}
      onError={(err) =>
        toast(err instanceof Error ? err.message : 'Operation failed', 'error')
      }
    />
  );
}

export default function VenuesPage() {
  return (
    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
      <VenuesContent />
    </ProtectedRoute>
  );
}
