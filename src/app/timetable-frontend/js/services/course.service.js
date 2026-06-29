import { apiService } from './api.service.js';

// Course Service
class CourseService {
  async getAll() {
    return await apiService.get('/courses');
  }

  async getById(id) {
    return await apiService.get(`/courses/${id}`);
  }

  async create(data) {
    return await apiService.post('/courses', data);
  }

  async update(id, data) {
    return await apiService.patch(`/courses/${id}`, data);
  }

  async delete(id) {
    return await apiService.delete(`/courses/${id}`);
  }
}

export const courseService = new CourseService();
