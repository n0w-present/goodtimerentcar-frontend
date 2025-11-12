import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useBookingStore } from '../stores/bookingStore';

const PaymentSuccessPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { reset } = useBookingStore();
  const [isProcessing, setIsProcessing] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const processPayment = async () => {
      const paymentKey = searchParams.get('paymentKey');
      const orderId = searchParams.get('orderId');
      const amount = searchParams.get('amount');

      if (!paymentKey || !orderId || !amount) {
        setError('결제 정보가 올바르지 않습니다.');
        setIsProcessing(false);
        return;
      }

      try {
        // 예약 정보를 가져와서 확인
        const bookingState = useBookingStore.getState();

        // 필수 데이터가 없으면 에러 처리
        if (!bookingState.reservationData || !bookingState.selectedVehicle) {
          setError('예약 정보를 찾을 수 없습니다. 다시 예약해주세요.');
          setIsProcessing(false);
          return;
        }

        // 여기서 백엔드 API로 결제 승인 요청을 보내야 합니다
        // const response = await paymentApi.confirmPayment({
        //   paymentKey,
        //   orderId,
        //   amount: parseInt(amount),
        // });

        // 임시로 성공 처리
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsProcessing(false);

        // 성공 페이지로 리다이렉트
        navigate('/success', {
          state: {
            reservationData: bookingState.reservationData,
            vehicle: bookingState.selectedVehicle,
            startDateTime: bookingState.startDateTime,
            endDateTime: bookingState.endDateTime,
            totalAmount: parseInt(amount),
            paymentKey,
            orderId,
          },
          replace: true,
        });

        // 스토어 초기화
        reset();
      } catch (err) {
        console.error('Payment confirmation error:', err);
        setError('결제 승인 처리 중 오류가 발생했습니다.');
        setIsProcessing(false);
      }
    };

    processPayment();
  }, [searchParams, navigate, reset]);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">결제 처리 실패</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
          >
            처음으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">결제 처리 중...</h1>
        <p className="text-gray-600">잠시만 기다려주세요.</p>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;
