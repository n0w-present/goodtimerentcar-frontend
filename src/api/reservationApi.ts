import { apiClient } from './client';
import { Reservation } from '../types';

export const reservationApi = {
  // Create a new reservation
  createReservation: async (
    reservationData: Omit<Reservation, 'id' | 'status' | 'created_at' | 'updated_at'>
  ): Promise<Reservation> => {
    const response = await apiClient.post<Reservation>('/reservations', reservationData);
    return response.data;
  },

  // Get reservation by ID
  getReservationById: async (id: number): Promise<Reservation> => {
    const response = await apiClient.get<Reservation>(`/reservations/${id}`);
    return response.data;
  },

  // Update reservation
  updateReservation: async (
    id: number,
    data: Partial<Reservation>
  ): Promise<Reservation> => {
    const response = await apiClient.patch<Reservation>(`/reservations/${id}`, data);
    return response.data;
  },
};
