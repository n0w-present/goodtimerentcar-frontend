import { apiClient } from './client';
import { Payment } from '../types';

interface PreparePaymentRequest {
  reservation_id: number;
  amount: number;
}

interface PreparePaymentResponse {
  payment_key: string;
  order_id: string;
}

interface ConfirmPaymentRequest {
  payment_key: string;
  order_id: string;
  amount: number;
}

export const paymentApi = {
  // Prepare payment
  preparePayment: async (data: PreparePaymentRequest): Promise<PreparePaymentResponse> => {
    const response = await apiClient.post<PreparePaymentResponse>('/payments/prepare', data);
    return response.data;
  },

  // Confirm payment
  confirmPayment: async (data: ConfirmPaymentRequest): Promise<Payment> => {
    const response = await apiClient.post<Payment>('/payments/confirm', data);
    return response.data;
  },

  // Get payment by ID
  getPaymentById: async (id: number): Promise<Payment> => {
    const response = await apiClient.get<Payment>(`/payments/${id}`);
    return response.data;
  },
};
