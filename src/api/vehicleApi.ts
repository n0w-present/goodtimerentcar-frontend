import { apiClient } from './client';
import { Vehicle } from '../types';

export const vehicleApi = {
  // Get available vehicles for a date range
  getAvailableVehicles: async (
    startDateTime: string,
    endDateTime: string
  ): Promise<Vehicle[]> => {
    const response = await apiClient.get<Vehicle[]>('/vehicles', {
      params: {
        start_datetime: startDateTime,
        end_datetime: endDateTime,
      },
    });
    return response.data;
  },

  // Get vehicle details by ID
  getVehicleById: async (id: number): Promise<Vehicle> => {
    const response = await apiClient.get<Vehicle>(`/vehicles/${id}`);
    return response.data;
  },

  // Get all vehicles (for mock purposes)
  getAllVehicles: async (): Promise<Vehicle[]> => {
    const response = await apiClient.get<Vehicle[]>('/vehicles');
    return response.data;
  },
};
