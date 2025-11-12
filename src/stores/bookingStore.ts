import { create } from 'zustand';
import { Vehicle, ReservationFormData } from '../types';

interface BookingStore {
  // State
  startDateTime: Date | null;
  endDateTime: Date | null;
  selectedVehicle: Vehicle | null;
  reservationData: ReservationFormData | null;

  // Actions
  setStartDateTime: (date: Date | null) => void;
  setEndDateTime: (date: Date | null) => void;
  setSelectedVehicle: (vehicle: Vehicle | null) => void;
  setReservationData: (data: ReservationFormData | null) => void;
  reset: () => void;

  // Computed values
  getTotalAmount: () => number;
  getTotalHours: () => number;
}

export const useBookingStore = create<BookingStore>((set, get) => ({
  // Initial state
  startDateTime: null,
  endDateTime: null,
  selectedVehicle: null,
  reservationData: null,

  // Actions
  setStartDateTime: (date) => set({ startDateTime: date }),
  setEndDateTime: (date) => set({ endDateTime: date }),
  setSelectedVehicle: (vehicle) => set({ selectedVehicle: vehicle }),
  setReservationData: (data) => set({ reservationData: data }),

  reset: () => set({
    startDateTime: null,
    endDateTime: null,
    selectedVehicle: null,
    reservationData: null,
  }),

  // Computed values
  getTotalHours: () => {
    const { startDateTime, endDateTime } = get();
    if (!startDateTime || !endDateTime) return 0;

    const diff = endDateTime.getTime() - startDateTime.getTime();
    return Math.ceil(diff / (1000 * 60 * 60)); // Convert to hours
  },

  getTotalAmount: () => {
    const { selectedVehicle } = get();
    const totalHours = get().getTotalHours();

    if (!selectedVehicle || totalHours === 0) return 0;

    // Calculate amount (use daily rate if >= 24 hours)
    const days = Math.floor(totalHours / 24);
    const remainingHours = totalHours % 24;

    return (days * selectedVehicle.price_per_day) +
           (remainingHours * selectedVehicle.price_per_hour);
  },
}));
