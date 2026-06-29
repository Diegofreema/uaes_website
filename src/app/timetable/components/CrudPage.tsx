'use client';

// ─── CrudPage ──────────────────────────────────────────────────────────────────
// ** The main DRY & SOLID abstraction in this codebase **
//
// SINGLE PAGE PATTERN:
//   Venues, Timeslots, Classrooms, Users, Faculties, Departments, Courses,
//   and Timetable-Manage pages are all structurally identical:
//     1. List records in a paginated table
//     2. "Add" button → Modal with a data-entry form
//     3. "Edit" button → same Modal pre-populated
//     4. "Delete" button → ConfirmDialog → delete mutation
//
// Instead of duplicating this structure 8 times, pass config to CrudPage.
//
// DRY: eliminates ~500 lines of near-identical JSX.
// Single Responsibility: CrudPage handles ONLY the layout & orchestration.
// Open/Closed: add a new admin page by passing a new config — no code changes here.
// Dependency Inversion: depends on abstract QueryResult/MutationResult shapes,
//   not concrete TanStack Query hooks.

import React, { useCallback, useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { DataTable, type Column, type PaginationInfo } from './ui/DataTable';
import { Modal } from './ui/Modal';
import { ConfirmDialog } from './ui/ConfirmDialog';
import { FormField, type FieldConfig } from './ui/FormField';

// ── Types ─────────────────────────────────────────────────────────────────────

// Intentionally loose so all resource types (Faculty, Venue, etc.) are
// assignable without needing to add an index signature to every type.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RecordWithId = { id: number | string; [key: string]: any };
type FormData = Record<string, string | number>;

export interface CrudPageProps<T extends RecordWithId> {
  /** Page title shown in the header */
  title: string;
  /** Label for the create-new button */
  addLabel?: string;
  /** Column definitions passed to DataTable */
  columns: Column<T>[];
  /** The list of records to display */
  data: T[];
  /** Pagination info; undefined = no pagination */
  pagination?: PaginationInfo;
  onPageChange?: (page: number) => void;
  /** Field definitions for Add/Edit form */
  fields: FieldConfig[];
  /** Whether table data is loading */
  isLoading?: boolean;
  /** Called when user submits the create form */
  onCreate: (data: FormData) => Promise<void>;
  /** Called when user submits the edit form */
  onUpdate: (id: number | string, data: FormData) => Promise<void>;
  /** Called when user confirms deletion */
  onDelete: (id: number | string) => Promise<void>;
  /** Called when any operation throws — use this to show a toast */
  onError?: (error: unknown) => void;
  /** Derive initial form data from a record for edit */
  getInitialData?: (record: T) => FormData;
  /** Called when the edit modal opens — useful for swapping field sets */
  onEditStart?: (record: T) => void;
  /** Called when the modal is closed — useful for resetting field sets */
  onModalClose?: () => void;
  /** Modal size */
  modalSize?: 'sm' | 'md' | 'lg';
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function buildEmptyFormData(fields: FieldConfig[]): FormData {
  return Object.fromEntries(
    fields.map((f) => [f.name, f.type === 'number' ? 0 : '']),
  );
}

// ── Component ─────────────────────────────────────────────────────────────────

export function CrudPage<T extends RecordWithId>({
  title,
  addLabel = `Add ${title.replace(/ Management$/, '').replace(/s$/, '')}`,
  columns,
  data,
  pagination,
  onPageChange,
  fields,
  isLoading,
  onCreate,
  onUpdate,
  onDelete,
  onError,
  getInitialData,
  onEditStart,
  onModalClose,
  modalSize = 'md',
}: CrudPageProps<T>) {
  const [isModalOpen, setModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState<T | null>(null);
  const [deleteRecord, setDeleteRecord] = useState<T | null>(null);
  const [formData, setFormData] = useState<FormData>({});
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // ── Open modal ──────────────────────────────────────────────────────────────

  const openCreate = useCallback(() => {
    setEditRecord(null);
    setFormData(buildEmptyFormData(fields));
    setModalOpen(true);
  }, [fields]);

  const openEdit = useCallback(
    (record: T) => {
      setEditRecord(record);
      const initial = getInitialData
        ? getInitialData(record)
        : (record as FormData);
      setFormData(initial);
      onEditStart?.(record);
      setModalOpen(true);
    },
    [getInitialData, onEditStart],
  );

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditRecord(null);
    onModalClose?.();
  }, [onModalClose]);

  // ── Field change ────────────────────────────────────────────────────────────

  const handleFieldChange = useCallback(
    (name: string, value: string | number) => {
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    [],
  );

  // ── Submit ──────────────────────────────────────────────────────────────────

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editRecord) {
        await onUpdate(editRecord.id, formData);
      } else {
        await onCreate(formData);
      }
      closeModal();
    } catch (err) {
      // Surface the error via the onError callback (e.g. show a toast)
      onError?.(err);
    } finally {
      setIsSaving(false);
    }
  };

  // ── Delete ──────────────────────────────────────────────────────────────────

  const handleDeleteConfirm = async () => {
    if (!deleteRecord) return;
    setIsDeleting(true);
    try {
      await onDelete(deleteRecord.id);
      setDeleteRecord(null);
    } catch (err) {
      // Keep the dialog closed and surface the error (e.g. 409 conflict)
      setDeleteRecord(null);
      onError?.(err);
    } finally {
      setIsDeleting(false);
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────────

  const modalTitle = editRecord
    ? `Edit ${title.replace(/ Management$/, '')}`
    : addLabel;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {pagination
              ? `${pagination.total ?? 0} records`
              : `${data.length} records`}
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 shadow-sm shadow-indigo-200 transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          {addLabel}
        </button>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={data}
        pagination={pagination}
        onPageChange={onPageChange}
        onEdit={openEdit}
        onDelete={(row) => setDeleteRecord(row)}
        isLoading={isLoading}
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={modalTitle}
        size={modalSize}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <FormField
              key={field.name}
              field={field}
              value={(formData[field.name] as string | number) ?? ''}
              onChange={handleFieldChange}
            />
          ))}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-60 transition-colors"
            >
              {isSaving ? 'Saving…' : editRecord ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteRecord}
        onClose={() => setDeleteRecord(null)}
        onConfirm={handleDeleteConfirm}
        message={`Are you sure you want to delete this record? This action cannot be undone.`}
        isLoading={isDeleting}
      />
    </div>
  );
}
