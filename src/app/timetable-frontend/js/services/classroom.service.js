import { apiService } from './api.service.js';

// Classroom Service
class ClassroomService {
  async getAll(page = 1, perPage = 10) {
    return await apiService.get(
      `/class-rooms?page=${page}&per_page=${perPage}`,
    );
  }

  async getById(id) {
    return await apiService.get(`/class-rooms/${id}`);
  }

  async create(data) {
    return await apiService.post('/class-rooms', data);
  }

  async update(id, data) {
    return await apiService.patch(`/class-rooms/${id}`, data);
  }

  async delete(id) {
    return await apiService.delete(`/class-rooms/${id}`);
  }
}

export const classroomService = new ClassroomService();
