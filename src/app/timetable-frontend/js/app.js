import { router } from './router.js';
import { authService } from './services/auth.service.js';
import { Navbar } from './components/navbar.js';
import { config } from './config.js';

// Import page modules
import { initLoginPage } from './pages/auth/login.js';
import { initTimetableViewerPage } from './pages/public/timetable-viewer.js';
import { initDashboardPage } from './pages/admin/dashboard.js';
import { initVenuesPage } from './pages/admin/venues.js';
import { initTimeslotsPage } from './pages/admin/timeslots.js';
import { initClassroomsPage } from './pages/admin/classrooms.js';
import { initUsersPage } from './pages/admin/users.js';
import { initTimetableManagePage } from './pages/admin/timetable.js';
import { initFacultiesPage } from './pages/super-admin/faculties.js';
import { initDepartmentsPage } from './pages/super-admin/departments.js';
import { initCoursesPage } from './pages/super-admin/courses.js';

// Global navbar instance
let navbarInstance = null;

// Initialize app
async function initApp() {
  // Initialize auth state
  authService.init();

  // Log current user role for debugging
  const currentUser = authService.getCurrentUser();
  if (currentUser) {
    console.log('=== CURRENT USER INFO ===');
    console.log('User:', currentUser);
    console.log('Role:', currentUser.role);
    console.log('========================');
  } else {
    console.log('=== NO USER LOGGED IN ===');
  }

  // Register routes
  registerRoutes();

  // Create navbar placeholder
  const navbarContainer = document.createElement('div');
  navbarContainer.id = 'navbar-container';
  document.body.insertBefore(navbarContainer, document.getElementById('app'));

  // Initial navigation
  router.handleRoute();
}

function registerRoutes() {
  // Public routes
  router.register('/', async () => {
    renderNavbar();
    await initTimetableViewerPage();
  });

  // Auth routes
  router.register('/login', async () => {
    clearNavbar();
    await initLoginPage();
  });

  router.register('/forgot-password', async () => {
    clearNavbar();
    const { initForgotPasswordPage } =
      await import('./pages/auth/forgot-password.js');
    await initForgotPasswordPage();
  });

  router.register('/reset-password', async () => {
    clearNavbar();
    const { initResetPasswordPage } =
      await import('./pages/auth/reset-password.js');
    await initResetPasswordPage();
  });

  // Admin routes
  router.register(
    '/dashboard',
    async () => {
      renderNavbar();
      await initDashboardPage();
    },
    {
      requiresAuth: true,
      allowedRoles: [config.ROLES.ADMIN, config.ROLES.SUPER_ADMIN],
    },
  );

  router.register(
    '/venues',
    async () => {
      renderNavbar();
      await initVenuesPage();
    },
    {
      requiresAuth: true,
      requiredPermission: 'MANAGE_VENUES',
    },
  );

  router.register(
    '/timeslots',
    async () => {
      renderNavbar();
      await initTimeslotsPage();
    },
    {
      requiresAuth: true,
      requiredPermission: 'MANAGE_TIMESLOTS',
    },
  );

  router.register(
    '/classrooms',
    async () => {
      renderNavbar();
      await initClassroomsPage();
    },
    {
      requiresAuth: true,
      requiredPermission: 'MANAGE_CLASSROOMS',
    },
  );

  router.register(
    '/users',
    async () => {
      renderNavbar();
      await initUsersPage();
    },
    {
      requiresAuth: true,
      requiredPermission: 'MANAGE_USERS',
    },
  );

  router.register(
    '/timetable-manage',
    async () => {
      renderNavbar();
      await initTimetableManagePage();
    },
    {
      requiresAuth: true,
      requiredPermission: 'MANAGE_TIMETABLE',
    },
  );

  // Super Admin routes
  router.register(
    '/faculties',
    async () => {
      renderNavbar();
      await initFacultiesPage();
    },
    {
      requiresAuth: true,
      requiredPermission: 'MANAGE_FACULTIES',
    },
  );

  router.register(
    '/departments',
    async () => {
      renderNavbar();
      await initDepartmentsPage();
    },
    {
      requiresAuth: true,
      requiredPermission: 'MANAGE_DEPARTMENTS',
    },
  );

  router.register(
    '/courses',
    async () => {
      renderNavbar();
      await initCoursesPage();
    },
    {
      requiresAuth: true,
      requiredPermission: 'MANAGE_COURSES',
    },
  );

  // 404 Page
  router.register('/404', async () => {
    // Render navbar to allow navigation away
    renderNavbar();
    const { init404Page } = await import('./pages/util/404.js');
    await init404Page();
  });

  // Unauthorized page
  router.register('/unauthorized', () => {
    renderNavbar();
    const container = document.getElementById('page-content');
    container.innerHTML = `
            <div class="error-page">
                <h1>Access Denied</h1>
                <p>You don't have permission to access this page.</p>
                <a href="#/" class="btn btn-primary">Go Home</a>
            </div>
        `;
  });
}

function renderNavbar() {
  const container = document.getElementById('navbar-container');
  if (navbarInstance) {
    navbarInstance.unmount();
  }
  navbarInstance = new Navbar(container);
  navbarInstance.mount();
}

function clearNavbar() {
  if (navbarInstance) {
    navbarInstance.unmount();
    navbarInstance = null;
  }
}

// Start the app
initApp();
