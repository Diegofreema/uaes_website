import { apiService } from './api.service.js';

// Time Slot Service
class TimeSlotService {
  async getAll(page = 1, perPage = 10) {
    return await apiService.get(`/time-slots?page=${page}&per_page=${perPage}`);
  }

  async getById(id) {
    return await apiService.get(`/time-slots/${id}`);
  }

  async create(data) {
    return await apiService.post('/time-slots', data);
  }

  async update(id, data) {
    return await apiService.patch(`/time-slots/${id}`, data);
  }

  async delete(id) {
    return await apiService.delete(`/time-slots/${id}`);
  }
}

export const timeSlotService = new TimeSlotService();
