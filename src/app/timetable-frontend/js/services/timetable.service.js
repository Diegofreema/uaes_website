import { apiService } from './api.service.js';

// Timetable Service
class TimetableService {
  async getAll(page = 1, perPage = 10) {
    return await apiService.get(`/timetables?page=${page}&per_page=${perPage}`);
  }

  async getById(id) {
    return await apiService.get(`/timetables/${id}`);
  }

  async create(data) {
    return await apiService.post('/timetables', data);
  }

  async update(id, data) {
    return await apiService.patch(`/timetables/${id}`, data);
  }

  async delete(id) {
    return await apiService.delete(`/timetables/${id}`);
  }

  // Public endpoint for students - filter by faculty, department, level
  async getByFilter(facultyId, departmentId, level) {
    const params = new URLSearchParams();
    if (facultyId) params.append('faculty', facultyId);
    if (departmentId) params.append('department_id', departmentId);
    if (level) params.append('level', level);

    return await apiService.get(`/view-timetable?${params.toString()}`, {
      skipAuth: true,
    });
  }
}

export const timetableService = new TimetableService();
