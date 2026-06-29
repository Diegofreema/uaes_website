'use client';

// ─── User Management Page ──────────────────────────────────────────────────────
// Matches the original users.js behaviour:
//   - Columns: first_name, last_name, email, role (badge)
//   - Create form: first_name, last_name, email, password, password_confirmation
//                  role is hard-coded to 'admin' on create (not shown in form)
//   - Edit form:   first_name, last_name only (email disabled, no password fields)
// Because the create/edit form field sets differ, we render the form manually
// inside CrudPage's children prop rather than using the generic fields config.

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { CrudPage } from '../components/CrudPage';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useToast } from '../components/ui/Toast';
import { userHooks, type TimetableUser } from '../hooks/use-resources';
import { apiPost } from '../lib/api';
import { removeUnderScore } from '@/lib/utils';

// ── Columns ───────────────────────────────────────────────────────────────────

const columns = [
  { field: 'first_name', label: 'First Name' },
  { field: 'last_name', label: 'Last Name' },
  { field: 'email', label: 'Email' },
  {
    field: 'role',
    label: 'Role',
    format: (val: string) => (
      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-indigo-100 text-indigo-700">
        {removeUnderScore(val ?? '')}
      </span>
    ),
  },
];

// ── Create fields (includes password + confirmation) ─────────────────────────
const createFields = [
  {
    name: 'first_name',
    label: 'First Name',
    type: 'text' as const,
    required: true,
  },
  {
    name: 'last_name',
    label: 'Last Name',
    type: 'text' as const,
    required: true,
  },
  { name: 'email', label: 'Email', type: 'email' as const, required: true },
  {
    name: 'password',
    label: 'Password',
    type: 'password' as const,
    required: true,
    placeholder: 'Minimum 8 characters',
  },
  {
    name: 'password_confirmation',
    label: 'Confirm Password',
    type: 'password' as const,
    required: true,
    placeholder: 'Re-enter password',
  },
];

// ── Edit fields (name only — email disabled, no password) ────────────────────
const editFields = [
  {
    name: 'first_name',
    label: 'First Name',
    type: 'text' as const,
    required: true,
  },
  {
    name: 'last_name',
    label: 'Last Name',
    type: 'text' as const,
    required: true,
  },
];

// ── Page ─────────────────────────────────────────────────────────────────────

function UsersContent() {
  const { toast } = useToast();
  const { data, isLoading } = userHooks.useAll();
  const update = userHooks.useUpdate();
  const remove = userHooks.useRemove();
  const qc = useQueryClient();

  const users: TimetableUser[] = data?.data ?? [];

  // editingId drives which field set CrudPage shows
  const [editingId, setEditingId] = useState<number | string | null>(null);
  const activeFields = editingId ? editFields : createFields;

  const handleCreate = async (d: Record<string, string | number>) => {
    if (d.password !== d.password_confirmation) {
      toast('Passwords do not match', 'error');
      throw new Error('Passwords do not match');
    }
    // role is hard-coded to 'admin' on create — matches original users.js
    await apiPost('/register', { ...d, role: 'admin' });
    qc.invalidateQueries({ queryKey: ['users'] });
    toast('User created', 'success');
  };

  const handleUpdate = async (
    id: number | string,
    d: Record<string, string | number>,
  ) => {
    // Strip password / role fields on edit — matches original users.js
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, password_confirmation, role, ...payload } = d as Record<
      string,
      unknown
    >;
    await update.mutateAsync({
      id,
      data: payload as Record<string, string | number>,
    });
    toast('User updated', 'success');
  };

  return (
    <CrudPage
      title="User Management"
      columns={columns}
      data={users}
      fields={activeFields}
      isLoading={isLoading}
      onCreate={handleCreate}
      onUpdate={handleUpdate}
      onDelete={async (id) => {
        await remove.mutateAsync(id);
        toast('User deleted', 'success');
      }}
      getInitialData={(r) => ({
        first_name: r.first_name,
        last_name: r.last_name,
        email: r.email,
      })}
      // Track which record is being edited so we can swap field sets
      onEditStart={(r) => setEditingId(r.id)}
      onModalClose={() => setEditingId(null)}
      onError={(err) =>
        toast(err instanceof Error ? err.message : 'Operation failed', 'error')
      }
    />
  );
}

export default function UsersPage() {
  return (
    <ProtectedRoute allowedRoles={['super_admin']}>
      <UsersContent />
    </ProtectedRoute>
  );
}
