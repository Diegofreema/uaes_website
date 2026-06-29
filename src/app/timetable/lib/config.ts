// ─── Timetable Configuration ──────────────────────────────────────────────────
// Single source of truth for timetable constants.
// Follows Open/Closed Principle: add new roles/permissions here without
// touching any other file.

export const API_BASE_URL = 'https://timetable.uisto.edu.ng/api';
export const TOKEN_KEY = 'timetable_token';
export const USER_KEY = 'timetable_user';

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

// Maps each permission to the roles that hold it.
// Extend here and derived components automatically respect it.
export const PERMISSIONS: Record<string, Role[]> = {
  MANAGE_FACULTIES: ['super_admin'],
  MANAGE_DEPARTMENTS: ['super_admin'],
  MANAGE_COURSES: ['super_admin'],
  MANAGE_VENUES: ['super_admin', 'admin'],
  MANAGE_TIMESLOTS: ['super_admin', 'admin'],
  MANAGE_CLASSROOMS: ['super_admin', 'admin'],
  MANAGE_TIMETABLE: ['super_admin', 'admin'],
  MANAGE_USERS: ['super_admin'],
};

export const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export const LEVELS = [100, 200, 300, 400, 500] as const;
export const SEMESTERS = [1, 2] as const;
