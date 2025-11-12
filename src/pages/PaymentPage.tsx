import React from 'react';
import { useNavigate } from 'react-router-dom';
import PaymentSummary from '../components/payment/PaymentSummary';
import TossPayment from '../components/payment/TossPayment';
import { useBookingStore } from '../stores/bookingStore';

const PaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    startDateTime,
    endDateTime,
    selectedVehicle,
    reservationData,
    getTotalAmount,
  } = useBookingStore();

  // Redirect if incomplete booking data
  React.useEffect(() => {
    if (!startDateTime || !endDateTime || !selectedVehicle || !reservationData) {
      navigate('/checkout');
    }
  }, [startDateTime, endDateTime, selectedVehicle, reservationData, navigate]);

  if (!startDateTime || !endDateTime || !selectedVehicle || !reservationData) {
    return null;
  }

  const totalAmount = getTotalAmount();
  const vat = Math.floor(totalAmount * 0.1);
  const finalAmount = totalAmount + vat;

  const handlePaymentSuccess = (paymentKey: string, orderId: string, amount: number) => {
    console.log('Payment success:', { paymentKey, orderId, amount });
    // Toss Payments will redirect to /payment/success
  };

  const handlePaymentError = (error: Error) => {
    console.error('Payment error:', error);
    alert(`결제 중 오류가 발생했습니다: ${error.message}`);
  };

  const handleBack = () => {
    navigate('/checkout');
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

            <h1 className="text-2xl font-bold">결제</h1>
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
                <div className="w-16 h-1 bg-primary-600 mx-4"></div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                    ✓
                  </div>
                  <span className="ml-2 font-medium text-gray-900">예약 정보</span>
                </div>
                <div className="w-16 h-1 bg-primary-600 mx-4"></div>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                    4
                  </div>
                  <span className="ml-2 font-medium text-gray-900">결제</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left - Payment Summary */}
            <div>
              <PaymentSummary
                vehicle={selectedVehicle}
                startDateTime={startDateTime}
                endDateTime={endDateTime}
                totalAmount={totalAmount}
                userName={reservationData.user_name}
                userEmail={reservationData.user_email}
                userPhone={reservationData.user_phone}
              />
            </div>

            {/* Right - Toss Payment */}
            <div>
              <TossPayment
                amount={finalAmount}
                orderId={`ORDER_${Date.now()}`}
                orderName={`${selectedVehicle.model_name} 렌트 예약`}
                customerName={reservationData.user_name}
                customerEmail={reservationData.user_email}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
