'use client';

// ─── Public Timetable Viewer ───────────────────────────────────────────────────

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiGet } from './lib/api';
import { useViewTimetable, type DayKey } from './hooks/use-view-timetable';
import { DAYS, LEVELS } from './lib/config';
import type { Faculty } from './hooks/use-resources';
import type { Department } from './hooks/use-resources';
import {
  Calendar,
  ChevronRight,
  BookOpen,
  MapPin,
  Clock,
  FileDown,
  Loader2,
} from 'lucide-react';

type FilterState = {
  facultyId: string;
  departmentId: string;
  level: string;
} | null;

function downloadPDF(
  timetableData: Record<string, unknown[]>,
  facultyName: string,
  deptName: string,
  level: string,
) {
  // jspdf-autotable v5 breaking change: doc.autoTable() was removed.
  // Use Promise.all to load both libs together, then call the standalone function.
  Promise.all([import('jspdf'), import('jspdf-autotable')]).then(
    ([{ jsPDF }, { default: autoTable }]) => {
      const doc = new jsPDF('landscape');
      doc.setFontSize(18);
      doc.text('Student Timetable', 14, 20);
      doc.setFontSize(12);
      doc.text(`Faculty: ${facultyName}`, 14, 28);
      doc.text(`Department: ${deptName}`, 14, 34);
      doc.text(`Level: ${level}`, 14, 40);

      const tableRows: (string | number)[][] = [];
      DAYS.forEach((day) => {
        const entries = (timetableData[day] ?? []) as Array<{
          time_slot?: { start_time: string; end_time: string };
          course?: { code: string; title: string };
          venue?: { name: string };
          class_room?: { name: string };
        }>;
        if (entries.length === 0) {
          tableRows.push([day, '-', 'No classes', '-', '-']);
        } else {
          entries.forEach((entry, i) => {
            tableRows.push([
              i === 0 ? day : '',
              entry.time_slot
                ? `${entry.time_slot.start_time} - ${entry.time_slot.end_time}`
                : 'N/A',
              entry.course
                ? `${entry.course.code} - ${entry.course.title}`
                : 'N/A',
              entry.venue?.name ?? 'N/A',
              entry.class_room?.name ?? 'N/A',
            ]);
          });
        }
      });

      // v5 standalone API: autoTable(doc, options) instead of doc.autoTable(options)
      autoTable(doc, {
        startY: 48,
        head: [['Day', 'Time', 'Course', 'Venue', 'Class']],
        body: tableRows,
        theme: 'grid',
        headStyles: {
          fillColor: [79, 70, 229],
          textColor: 255,
          fontStyle: 'bold',
        },
        styles: { fontSize: 9, cellPadding: 3 },
        columnStyles: {
          0: { cellWidth: 25 },
          1: { cellWidth: 40 },
          2: { cellWidth: 90 },
          3: { cellWidth: 50 },
          4: { cellWidth: 50 },
        },
      });

      doc.save(`Timetable_${facultyName}_${deptName}_L${level}.pdf`);
    },
  );
}

export default function TimetableViewerPage() {
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterState>(null);

  // Use the public /view/* endpoints (no auth required), same as the
  // original vanilla JS timetable-viewer.js which called /view/faculties
  // and /view/departments.
  const { data: facultiesRes, isLoading: loadingFaculties } = useQuery<{
    data: Faculty[];
  }>({
    queryKey: ['view-faculties'],
    queryFn: () =>
      apiGet<{ data: Faculty[] }>('/view/faculties', { skipAuth: true }),
    staleTime: 60_000,
  });
  const faculties = facultiesRes?.data ?? [];

  const { data: deptsRes } = useQuery<{ data: Department[] }>({
    queryKey: ['view-departments'],
    queryFn: () =>
      apiGet<{ data: Department[] }>('/view/departments', { skipAuth: true }),
    staleTime: 60_000,
  });
  const allDepts = deptsRes?.data ?? [];
  const filteredDepts = allDepts.filter(
    (d: Department) => String(d.faculty_id) === selectedFaculty,
  );

  const { data: timetableRes, isLoading: loadingTimetable } =
    useViewTimetable(activeFilter);
  const timetableData = timetableRes?.data ?? {};

  const handleFacultyChange = (id: string) => {
    setSelectedFaculty(id);
    setSelectedDept('');
  };

  const handleViewTimetable = () => {
    if (!selectedFaculty || !selectedDept || !selectedLevel) return;
    setActiveFilter({
      facultyId: selectedFaculty,
      departmentId: selectedDept,
      level: selectedLevel,
    });
  };

  const hasEntries = Object.values(timetableData).some(
    (entries) => Array.isArray(entries) && entries.length > 0,
  );

  const selectedFacultyName =
    faculties.find((f) => String(f.id) === selectedFaculty)?.name ?? '';
  const selectedDeptName =
    filteredDepts.find((d: Department) => String(d.id) === selectedDept)
      ?.name ?? '';

  const selectClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all';

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="text-center space-y-3 py-6">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-200 mx-auto">
          <Calendar className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">
          Student Timetable
        </h1>
        <p className="text-slate-500 max-w-md mx-auto">
          Select your faculty, department, and level to view your class
          schedule.
        </p>
      </div>

      {/* Filter Card */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          {/* Faculty */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">
              Faculty
            </label>
            <select
              value={selectedFaculty}
              onChange={(e) => handleFacultyChange(e.target.value)}
              disabled={loadingFaculties}
              className={selectClass}
            >
              <option value="">
                {loadingFaculties ? 'Loading…' : 'Select Faculty'}
              </option>
              {faculties.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>

          {/* Department */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">
              Department
            </label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              disabled={!selectedFaculty}
              className={selectClass}
            >
              <option value="">Select Department</option>
              {filteredDepts.map((d: Department) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          {/* Level */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Level</label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className={selectClass}
            >
              <option value="">Select Level</option>
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l} Level
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleViewTimetable}
          disabled={
            !selectedFaculty ||
            !selectedDept ||
            !selectedLevel ||
            loadingTimetable
          }
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200/50 transition-all"
        >
          {loadingTimetable ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
          {loadingTimetable ? 'Loading…' : 'View Timetable'}
        </button>
      </div>

      {/* Results */}
      {activeFilter && !loadingTimetable && (
        <div className="space-y-4">
          {/* Download button */}
          {hasEntries && (
            <div className="flex justify-end">
              <button
                onClick={() =>
                  downloadPDF(
                    timetableData as Record<string, unknown[]>,
                    selectedFacultyName,
                    selectedDeptName,
                    selectedLevel,
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition-colors"
              >
                <FileDown className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          )}

          {/* Day grid */}
          {hasEntries ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DAYS.map((day) => {
                const entries = ((timetableData as Record<DayKey, unknown[]>)[
                  day
                ] ?? []) as Array<{
                  id: number;
                  time_slot?: { start_time: string; end_time: string };
                  course?: { code: string; title: string };
                  venue?: { name: string };
                }>;
                return (
                  <div
                    key={day}
                    className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden"
                  >
                    <div className="px-4 py-3 bg-indigo-50 border-b border-indigo-100">
                      <h3 className="font-semibold text-indigo-800 text-sm">
                        {day}
                      </h3>
                    </div>
                    <div className="p-4 space-y-3">
                      {entries.length === 0 ? (
                        <p className="text-slate-400 text-sm italic">
                          No classes
                        </p>
                      ) : (
                        entries.map((entry) => (
                          <div
                            key={entry.id}
                            className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5"
                          >
                            <div className="flex items-start gap-2">
                              <BookOpen className="w-3.5 h-3.5 text-indigo-500 mt-0.5 shrink-0" />
                              <div>
                                <p className="text-sm font-semibold text-slate-800">
                                  {entry.course?.title ?? 'N/A'}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {entry.course?.code}
                                </p>
                              </div>
                            </div>
                            {entry.time_slot && (
                              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                <Clock className="w-3 h-3" />
                                {entry.time_slot.start_time} —{' '}
                                {entry.time_slot.end_time}
                              </div>
                            )}
                            {entry.venue && (
                              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                <MapPin className="w-3 h-3" />
                                {entry.venue.name}
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200/60">
              <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">
                No timetable entries found for the selected filters.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
