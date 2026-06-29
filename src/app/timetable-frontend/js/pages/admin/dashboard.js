const ICONS = {
  timetable: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>`,

  venue: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>`,

  clock: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>`,

  classroom: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>`,

  users: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>`,
};

export async function initDashboardPage() {
  // Remove any previously injected dashboard styles
  const existing = document.getElementById('dashboard-styles');
  if (existing) existing.remove();

  const container = document.getElementById('page-content');

  container.innerHTML = `
    <div class="dashboard-page">
      <div class="dashboard-header">
        <h1>Dashboard</h1>
        <p>Manage schedules, venues, time slots, and system users.</p>
      </div>

      <div class="dashboard-grid">
        <a href="#/timetable-manage" class="dashboard-card">
          <div class="card-icon">${ICONS.timetable}</div>
          <div class="card-content">
            <h3>Timetable</h3>
            <p>Create and manage class schedules by department and level.</p>
            <span class="btn btn-primary btn-sm">Open</span>
          </div>
        </a>

        <a href="#/venues" class="dashboard-card">
          <div class="card-icon">${ICONS.venue}</div>
          <div class="card-content">
            <h3>Venues</h3>
            <p>Add and configure lecture halls, labs, and study rooms.</p>
            <span class="btn btn-outline btn-sm">Manage</span>
          </div>
        </a>

        <a href="#/timeslots" class="dashboard-card">
          <div class="card-icon">${ICONS.clock}</div>
          <div class="card-content">
            <h3>Time Slots</h3>
            <p>Define the daily session periods used across all timetables.</p>
            <span class="btn btn-outline btn-sm">Manage</span>
          </div>
        </a>

        <a href="#/classrooms" class="dashboard-card">
          <div class="card-icon">${ICONS.classroom}</div>
          <div class="card-content">
            <h3>Classrooms</h3>
            <p>Register student groups and cohorts by department and level.</p>
            <span class="btn btn-outline btn-sm">Manage</span>
          </div>
        </a>

        <a href="#/users" class="dashboard-card">
          <div class="card-icon">${ICONS.users}</div>
          <div class="card-content">
            <h3>Users</h3>
            <p>Manage admin accounts and their access permissions.</p>
            <span class="btn btn-outline btn-sm">Manage</span>
          </div>
        </a>
      </div>
    </div>
  `;
}
