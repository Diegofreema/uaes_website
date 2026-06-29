import { BaseComponent } from './base-component.js';
import { authService } from '../services/auth.service.js';
import { router } from '../router.js';
import { config } from '../config.js';

// Navbar Component
export class Navbar extends BaseComponent {
  constructor(container) {
    super(container);
    this.user = authService.getCurrentUser();
  }

  render() {
    const isAuthenticated = authService.isAuthenticated();

    const html = `
            <nav class="navbar">
                <div class="navbar-container">
                    <a href="#/" class="navbar-brand">
                        <div class="navbar-mark">TS</div>
                        <h1>Timetable</h1>
                    </a>
                    <div class="navbar-menu">
                        ${this.renderMenu(isAuthenticated)}
                    </div>
                </div>
            </nav>
        `;

    this.setHTML(html);
    this.attachEventListeners();
  }

  renderMenu(isAuthenticated) {
    if (!isAuthenticated) {
      return `
                <a href="#/" class="nav-link">View Timetable</a>
            `;
    }

    const user = this.user;
    const isSuperAdmin = user?.role === config.ROLES.SUPER_ADMIN;
    const isAdmin = user?.role === config.ROLES.ADMIN || isSuperAdmin;

    let menuItems = `<a href="#/dashboard" class="nav-link">Dashboard</a>`;

    if (isSuperAdmin) {
      menuItems += `
                <div class="nav-dropdown">
                    <button class="nav-link dropdown-toggle">Academics</button>
                    <div class="dropdown-menu">
                        <a href="#/faculties" class="dropdown-item">Faculties</a>
                        <a href="#/departments" class="dropdown-item">Departments</a>
                        <a href="#/courses" class="dropdown-item">Courses</a>
                        <a href="#/users" class="dropdown-item">Users</a>
                    </div>
                </div>
            `;
    }

    if (isAdmin) {
      menuItems += `
                <div class="nav-dropdown">
                    <button class="nav-link dropdown-toggle">Management</button>
                    <div class="dropdown-menu">
                        <a href="#/venues" class="dropdown-item">Venues</a>
                        <a href="#/timeslots" class="dropdown-item">Time Slots</a>
                        <a href="#/classrooms" class="dropdown-item">Classrooms</a>
                        <a href="#/timetable-manage" class="dropdown-item">Timetable</a>
                    </div>
                </div>
            `;
    }

    menuItems += `
            <button class="btn btn-sm btn-outline" id="logout-btn">Logout</button>
        `;

    return menuItems;
  }

  attachEventListeners() {
    const logoutBtn = this.container.querySelector('#logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        authService.logout();
      });
    }

    // Handle dropdowns
    const dropdowns = this.container.querySelectorAll('.nav-dropdown');
    dropdowns.forEach((dropdown) => {
      const toggle = dropdown.querySelector('.dropdown-toggle');
      const menu = dropdown.querySelector('.dropdown-menu');

      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('show');
      });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
      this.container.querySelectorAll('.dropdown-menu').forEach((menu) => {
        menu.classList.remove('show');
      });
    });
  }
}
