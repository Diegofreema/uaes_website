import { apiService } from './api.service.js';

// Department Service
class DepartmentService {
  async getAll() {
    return await apiService.get('/view/departments');
  }

  async getById(id) {
    return await apiService.get(`/departments/${id}`);
  }

  async create(data) {
    return await apiService.post('/departments', data);
  }

  async update(id, data) {
    return await apiService.patch(`/departments/${id}`, data);
  }

  async delete(id) {
    return await apiService.delete(`/departments/${id}`);
  }
}

export const departmentService = new DepartmentService();
