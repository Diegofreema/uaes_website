import { apiService } from './api.service.js';

// Venue Service
class VenueService {
  async getAll(page = 1, perPage = 10) {
    return await apiService.get(`/venues?page=${page}&per_page=${perPage}`);
  }

  async getById(id) {
    return await apiService.get(`/venues/${id}`);
  }

  async create(data) {
    console.log({ data });

    return await apiService.post('/venues', data);
  }

  async update(id, data) {
    return await apiService.patch(`/venues/${id}`, data);
  }

  async delete(id) {
    return await apiService.delete(`/venues/${id}`);
  }
}

export const venueService = new VenueService();
