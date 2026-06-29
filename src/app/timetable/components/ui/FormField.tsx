'use client';

// ─── FormField ─────────────────────────────────────────────────────────────────
// DRY: single component renders all form field types (text, select, textarea,
// number, email, password). CrudPage passes field config and gets the right
// input rendered automatically. No field-type branching needed in each page.

import React from 'react';

export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'time'
  | 'select'
  | 'textarea';

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  min?: number;
  max?: number;
  rows?: number;
  options?: SelectOption[]; // for select fields
}

interface FormFieldProps {
  field: FieldConfig;
  value: string | number;
  onChange: (name: string, value: string | number) => void;
  error?: string;
}

const inputBase =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all';

export function FormField({ field, value, onChange, error }: FormFieldProps) {
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const raw = e.target.value;
    onChange(field.name, field.type === 'number' ? Number(raw) : raw);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-700">
        {field.label}
        {field.required && <span className="text-red-500 ml-0.5">*</span>}
      </label>

      {field.type === 'select' ? (
        <select
          value={value ?? ''}
          onChange={handleChange}
          required={field.required}
          className={inputBase}
        >
          <option value="">Select {field.label}</option>
          {field.options?.map((opt) => (
            <option key={String(opt.value)} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea
          value={value ?? ''}
          onChange={handleChange}
          rows={field.rows ?? 3}
          placeholder={field.placeholder}
          required={field.required}
          className={`${inputBase} resize-none`}
        />
      ) : (
        <input
          type={field.type}
          value={value ?? ''}
          onChange={handleChange}
          placeholder={field.placeholder}
          required={field.required}
          min={field.min}
          max={field.max}
          className={inputBase}
        />
      )}

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
