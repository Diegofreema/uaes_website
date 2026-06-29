import { apiService } from './api.service.js';

// Faculty Service
class FacultyService {
  async getAll() {
    return await apiService.get('/view/faculties');
  }

  async getById(id) {
    return await apiService.get(`/faculties/${id}`);
  }

  async create(data) {
    return await apiService.post('/faculties', data);
  }

  async update(id, data) {
    return await apiService.patch(`/faculties/${id}`, data);
  }

  async delete(id) {
    return await apiService.delete(`/faculties/${id}`);
  }
}

export const facultyService = new FacultyService();
