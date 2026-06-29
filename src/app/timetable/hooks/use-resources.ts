// Resource hooks — each line generates a full set of CRUD hooks (DRY pattern).
// All eight resources are configured in one place.

import { makeResourceHooks } from './use-resource';

// ─── Data types ────────────────────────────────────────────────────────────────

export interface Faculty {
  id: number;
  name: string;
  code: string;
}

export interface Department {
  id: number;
  name: string;
  code: string;
  faculty_id: number;
  faculty?: Faculty;
}

export interface Course {
  id: number;
  code: string;
  title: string;
  department_id: number;
  department?: Department;
  credit_unit: number;
  level: number;
  semester: number;
  description?: string;
}

export interface Venue {
  id: number;
  name: string;
  code: string;
  capacity: number;
  type: string;
}

export interface TimeSlot {
  id: number;
  day: string;
  start_time: string;
  end_time: string;
}

export interface Classroom {
  id: number;
  name: string;
  code?: string;
  department_id?: number;
  department?: Department;
  level?: number;
  semester?: number;
}

export interface TimetableUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
}

export interface TimetableEntry {
  id: number;
  course_id: number;
  course?: Course;
  venue_id: number;
  venue?: Venue;
  class_id: number;
  class_room?: Classroom;
  timeslot_id: number;
  time_slot?: TimeSlot;
}

// ─── Generated hooks (one line per resource) ────────────────────────────────────

export const facultyHooks = makeResourceHooks<Faculty>(
  'faculties',
  'faculties',
);
export const departmentHooks = makeResourceHooks<Department>(
  'departments',
  'departments',
);
export const courseHooks = makeResourceHooks<Course>('courses', 'courses');
export const venueHooks = makeResourceHooks<Venue>('venues', 'venues');
export const timeslotHooks = makeResourceHooks<TimeSlot>(
  'time-slots',
  'timeslots',
);
export const classroomHooks = makeResourceHooks<Classroom>(
  'class-rooms',
  'classrooms',
);
export const userHooks = makeResourceHooks<TimetableUser>('users', 'users');
export const timetableHooks = makeResourceHooks<TimetableEntry>(
  'timetables',
  'timetables',
);
