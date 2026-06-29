import { apiService } from './api.service.js';

// User Service
class UserService {
  async getAll() {
    return await apiService.get('/users');
  }

  async getById(id) {
    return await apiService.get(`/users/${id}`);
  }

  async create(data) {
    return await apiService.post('/register', data);
  }

  async update(id, data) {
    return await apiService.patch(`/users/${id}`, data);
  }

  async delete(id) {
    return await apiService.delete(`/users/${id}`);
  }
}

export const userService = new UserService();
