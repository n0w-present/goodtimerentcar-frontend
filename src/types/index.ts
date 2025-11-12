// Vehicle types
export interface Vehicle {
  id: number;
  model_name: string;
  vehicle_type: string;
  image_url: string;
  price_per_hour: number;
  price_per_day: number;
  capacity: number;
  fuel_type: string;
  transmission: string;
  year: number;
  status: 'available' | 'unavailable' | 'maintenance';
  created_at: string;
  updated_at: string;
}

// Reservation types
export interface Reservation {
  id?: number;
  vehicle_id: number;
  user_name: string;
  user_phone: string;
  user_email: string;
  license_number: string;
  start_datetime: string;
  end_datetime: string;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  special_request?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ReservationFormData {
  user_name: string;
  user_phone: string;
  user_email: string;
  license_number: string;
  special_request?: string;
}

// Payment types
export interface Payment {
  id?: number;
  reservation_id: number;
  payment_key: string;
  order_id: string;
  amount: number;
  status: 'pending' | 'approved' | 'failed' | 'cancelled';
  payment_method?: string;
  approved_at?: string;
  receipt_url?: string;
  created_at?: string;
  updated_at?: string;
}

// Booking state types
export interface BookingState {
  startDateTime: Date | null;
  endDateTime: Date | null;
  selectedVehicle: Vehicle | null;
  reservationData: ReservationFormData | null;
  totalAmount: number;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}
