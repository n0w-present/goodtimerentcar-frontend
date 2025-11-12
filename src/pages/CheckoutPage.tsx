import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReservationForm from '../components/reservation/ReservationForm';
import PaymentSummary from '../components/payment/PaymentSummary';
import { useBookingStore } from '../stores/bookingStore';
import { ReservationFormData } from '../types';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    startDateTime,
    endDateTime,
    selectedVehicle,
    setReservationData,
    reservationData,
    getTotalAmount,
  } = useBookingStore();

  const [isProcessing, setIsProcessing] = useState(false);

  // Redirect if incomplete booking data
  React.useEffect(() => {
    if (!startDateTime || !endDateTime || !selectedVehicle) {
      navigate('/');
    }
  }, [startDateTime, endDateTime, selectedVehicle, navigate]);

  if (!startDateTime || !endDateTime || !selectedVehicle) {
    return null;
  }

  const totalAmount = getTotalAmount();

  const handleFormSubmit = async (formData: ReservationFormData) => {
    setIsProcessing(true);

    try {
      // Save reservation data to store
      setReservationData(formData);

      // In a real app, create reservation via API first
      // const reservation = await reservationApi.createReservation({...});

      // Navigate to payment page
      navigate('/payment');
    } catch (error) {
      console.error('Checkout error:', error);
      alert('예약 처리 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBack = () => {
    navigate('/vehicles');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center">
            <button
              onClick={handleBack}
              className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              이전
            </button>

            <h1 className="text-2xl font-bold">예약 정보 입력</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-center">
              <div className="flex items-center">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                    ✓
                  </div>
                  <span className="ml-2 font-medium text-gray-900">날짜 선택</span>
                </div>
                <div className="w-16 h-1 bg-primary-600 mx-4"></div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                    ✓
                  </div>
                  <span className="ml-2 font-medium text-gray-900">차량 선택</span>
                </div>
                <div className="w-16 h-1 bg-gray-300 mx-4"></div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                    3
                  </div>
                  <span className="ml-2 font-medium text-gray-900">예약 정보</span>
                </div>
                <div className="w-16 h-1 bg-gray-300 mx-4"></div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center font-semibold">
                    4
                  </div>
                  <span className="ml-2 font-medium text-gray-500">결제</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column - Reservation Form */}
            <div>
              <ReservationForm onSubmit={handleFormSubmit} isLoading={isProcessing} />
            </div>

            {/* Right Column - Payment Summary */}
            <div className="md:sticky md:top-4 h-fit">
              <PaymentSummary
                vehicle={selectedVehicle}
                startDateTime={startDateTime}
                endDateTime={endDateTime}
                totalAmount={totalAmount}
                userName={reservationData?.user_name || "예약자 정보를 입력해주세요"}
                userEmail={reservationData?.user_email || "-"}
                userPhone={reservationData?.user_phone || "-"}
              />

              {/* Payment Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div className="text-sm text-blue-800">
                    <p className="font-semibold mb-1">결제 안내</p>
                    <p>예약자 정보 입력 후 다음 페이지에서 Toss Payments를 통해 안전하게 결제가 진행됩니다.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
