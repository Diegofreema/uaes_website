import { apiService } from './api.service.js';
import { config } from '../config.js';
import { state } from '../state.js';
import { storage } from '../utils/storage.js';

// Authentication Service
class AuthService {
  async login(email, password) {
    try {
      const response = await apiService.post(
        '/login',
        { email, password },
        { skipAuth: true },
      );

      if (response.access_token && response.user) {
        storage.set(config.TOKEN_KEY, response.access_token);

        const user = response.user;

        storage.set(config.USER_KEY, user);
        state.update({ user, token: response.access_token });

        return { success: true, user };
      }

      throw new Error('No token received');
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  }

  async register(userData) {
    try {
      const response = await apiService.post('/register', userData, {
        skipAuth: true,
      });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Registration failed');
    }
  }

  async forgotPassword(email) {
    try {
      const response = await apiService.post(
        '/forgot-password',
        { email },
        { skipAuth: true },
      );
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to send reset link');
    }
  }

  async resetPassword(token, email, password, passwordConfirmation) {
    try {
      const response = await apiService.post(
        '/reset-password',
        {
          token,
          email,
          password,
          password_confirmation: passwordConfirmation,
        },
        { skipAuth: true },
      );
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to reset password');
    }
  }

  async logout() {
    try {
      await apiService.post('/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      storage.remove(config.TOKEN_KEY);
      storage.remove(config.USER_KEY);
      state.reset();
      window.location.hash = '#/login';
    }
  }

  isAuthenticated() {
    return !!storage.get(config.TOKEN_KEY);
  }

  getCurrentUser() {
    return storage.get(config.USER_KEY);
  }

  hasRole(role) {
    const user = this.getCurrentUser();
    return user && user.role === role;
  }

  hasPermission(permission) {
    const user = this.getCurrentUser();
    if (!user) return false;

    const allowedRoles = config.PERMISSIONS[permission];
    return allowedRoles && allowedRoles.includes(user.role);
  }

  // Initialize auth state on app load
  init() {
    const token = storage.get(config.TOKEN_KEY);
    const user = storage.get(config.USER_KEY);

    if (token && user) {
      console.log('User is authenticated:', user);
      state.update({ user, token });
    }
  }
}

export const authService = new AuthService();
