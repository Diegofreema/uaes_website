import { authService } from './services/auth.service.js';
import { state } from './state.js';

// Router class for SPA navigation
class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.defaultRoute = '/';

    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
  }

  register(path, handler, options = {}) {
    this.routes[path] = { handler, ...options };
  }

  navigate(path) {
    window.location.hash = path;
  }

  async handleRoute() {
    const hashWithoutHash = window.location.hash.slice(1) || this.defaultRoute;
    // Strip query parameters from the path for route matching
    const path = hashWithoutHash.split('?')[0];
    // Only fall back to default route when on the root, otherwise show 404
    const route =
      path === this.defaultRoute
        ? this.routes[path]
        : this.routes[path] || null;

    if (!route) {
      this.navigate('/404');
      return;
    }

    // Check authentication
    if (route.requiresAuth && !authService.isAuthenticated()) {
      this.navigate('/login');
      return;
    }

    // Check permissions
    if (
      route.requiredPermission &&
      !authService.hasPermission(route.requiredPermission)
    ) {
      this.navigate('/unauthorized');
      return;
    }

    // Check roles
    if (route.allowedRoles) {
      const user = authService.getCurrentUser();
      if (!user || !route.allowedRoles.includes(user.role)) {
        this.navigate('/unauthorized');
        return;
      }
    }

    this.currentRoute = path;
    state.set('currentRoute', path);

    try {
      await route.handler();
    } catch (error) {
      console.error('Route handler error:', error);
    }
  }
}

export const router = new Router();
