'use client';

import { useState } from 'react';
import { CrudPage } from '../components/CrudPage';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useToast } from '../components/ui/Toast';
import { timeslotHooks, type TimeSlot } from '../hooks/use-resources';
import { DAYS } from '../lib/config';

const columns = [
  { field: 'day', label: 'Day' },
  { field: 'start_time', label: 'Start Time' },
  { field: 'end_time', label: 'End Time' },
];

const fields = [
  {
    name: 'day',
    label: 'Day',
    type: 'select' as const,
    required: true,
    options: DAYS.map((d) => ({ value: d, label: d })),
  },
  {
    name: 'start_time',
    label: 'Start Time',
    type: 'time' as const,
    required: true,
  },
  {
    name: 'end_time',
    label: 'End Time',
    type: 'time' as const,
    required: true,
  },
];

function TimeslotsContent() {
  const [page, setPage] = useState(1);
  const { toast } = useToast();
  const { data, isLoading } = timeslotHooks.useList(page);
  const create = timeslotHooks.useCreate();
  const update = timeslotHooks.useUpdate();
  const remove = timeslotHooks.useRemove();
  const slots: TimeSlot[] = data?.data ?? [];

  return (
    <CrudPage
      title="Time Slot Management"
      columns={columns}
      data={slots}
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
        toast('Time slot created', 'success');
      }}
      onUpdate={async (id, d) => {
        await update.mutateAsync({ id, data: d });
        toast('Time slot updated', 'success');
      }}
      onDelete={async (id) => {
        await remove.mutateAsync(id);
        toast('Time slot deleted', 'success');
      }}
      onError={(err) =>
        toast(err instanceof Error ? err.message : 'Operation failed', 'error')
      }
    />
  );
}

export default function TimeslotsPage() {
  return (
    <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
      <TimeslotsContent />
    </ProtectedRoute>
  );
}
