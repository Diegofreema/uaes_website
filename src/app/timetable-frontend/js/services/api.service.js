import { config } from '../config.js';
import { state } from '../state.js';
import { storage } from '../utils/storage.js';

// Base API Service
class ApiService {
  constructor(baseURL = config.API_BASE_URL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = storage.get(config.TOKEN_KEY);

    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...options.headers,
    };

    if (token && !options.skipAuth) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const fetchOptions = {
      ...options,
      headers,
    };

    try {
      state.set('isLoading', true);
      const response = await fetch(url, fetchOptions);

      if (!response.ok) {
        if (response.status === 401) {
          // Unauthorized - clear auth and redirect
          storage.remove(config.TOKEN_KEY);
          storage.remove(config.USER_KEY);
          state.update({ user: null, token: null });
          window.location.hash = '#/login';
        }

        const error = await response
          .json()
          .catch(() => ({ message: 'Request failed' }));

        // Extract specific validation error if available
        let errorMessage = error.message || `HTTP ${response.status}`;

        if (error.errors && typeof error.errors === 'object') {
          // Get the first error from the errors object
          const firstErrorKey = Object.keys(error.errors)[0];
          if (firstErrorKey && Array.isArray(error.errors[firstErrorKey])) {
            errorMessage = error.errors[firstErrorKey][0];
          }
        }

        throw new Error(errorMessage);
      }

      return await response.json();
    } catch (error) {
      console.log({ error });

      state.set('error', error.message);
      throw error;
    } finally {
      state.set('isLoading', false);
    }
  }

  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  patch(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }
}

export const apiService = new ApiService();
