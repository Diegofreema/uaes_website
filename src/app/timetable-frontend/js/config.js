// Configuration
export const config = {
  API_BASE_URL: 'https://timetable.uisto.edu.ng/api',
  TOKEN_KEY: 'timetable_token',
  USER_KEY: 'timetable_user',

  ROLES: {
    SUPER_ADMIN: 'super_admin',
    ADMIN: 'admin',
    TEACHER: 'teacher',
    STUDENT: 'student',
  },

  PERMISSIONS: {
    MANAGE_FACULTIES: ['super_admin'],
    MANAGE_DEPARTMENTS: ['super_admin'],
    MANAGE_COURSES: ['super_admin'],
    MANAGE_VENUES: ['super_admin', 'admin'],
    MANAGE_TIMESLOTS: ['super_admin', 'admin'],
    MANAGE_CLASSROOMS: ['super_admin', 'admin'],
    MANAGE_TIMETABLE: ['super_admin', 'admin'],
    MANAGE_USERS: ['super_admin'],
  },

  DAYS: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ],
  LEVELS: [100, 200, 300, 400, 500],
  SEMESTERS: [1, 2],
};
