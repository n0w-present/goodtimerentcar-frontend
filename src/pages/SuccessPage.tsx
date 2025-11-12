import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Vehicle, ReservationFormData } from '../types';
import { formatDateTimeDisplay, formatPrice } from '../utils/dateUtils';
import { useBookingStore } from '../stores/bookingStore';

interface LocationState {
  reservationData: ReservationFormData;
  vehicle: Vehicle;
  startDateTime: Date;
  endDateTime: Date;
  totalAmount: number;
}

const SuccessPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { reset } = useBookingStore();

  const state = location.state as LocationState;

  React.useEffect(() => {
    if (!state || !state.reservationData || !state.vehicle) {
      navigate('/');
    }
  }, [state, navigate]);

  if (!state || !state.reservationData || !state.vehicle) {
    return null;
  }

  const { reservationData, vehicle, startDateTime, endDateTime, totalAmount } = state;
  const reservationNumber = `RES${Date.now().toString().slice(-8)}`;

  const handleNewReservation = () => {
    reset();
    navigate('/');
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Success Message */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-6 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">예약이 완료되었습니다!</h1>
            <p className="text-gray-600 mb-6">
              예약 확인 메일이 <span className="font-semibold">{reservationData.user_email}</span>로 발송되었습니다.
            </p>

            <div className="bg-primary-50 rounded-lg p-4 inline-block">
              <p className="text-sm text-gray-600 mb-1">예약 번호</p>
              <p className="text-2xl font-bold text-primary-600">{reservationNumber}</p>
            </div>
          </div>

          {/* Reservation Details */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-6">
            <h2 className="text-2xl font-bold mb-6">예약 상세 정보</h2>

            {/* Vehicle Info */}
            <div className="mb-6 pb-6 border-b">
              <h3 className="font-semibold text-gray-700 mb-3">차량 정보</h3>
              <div className="flex gap-4">
                <img
                  src={vehicle.image_url || '/placeholder-car.jpg'}
                  alt={vehicle.model_name}
                  className="w-32 h-24 object-cover rounded-lg"
                />
                <div>
                  <p className="font-bold text-lg">{vehicle.model_name}</p>
                  <p className="text-gray-600">{vehicle.vehicle_type}</p>
                  <p className="text-gray-600">{vehicle.capacity}인승 · {vehicle.transmission}</p>
                </div>
              </div>
            </div>

            {/* Rental Period */}
            <div className="mb-6 pb-6 border-b">
              <h3 className="font-semibold text-gray-700 mb-3">대여 기간</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">대여 시작:</span>
                  <span className="font-medium">{formatDateTimeDisplay(new Date(startDateTime))}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">반납 예정:</span>
                  <span className="font-medium">{formatDateTimeDisplay(new Date(endDateTime))}</span>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="mb-6 pb-6 border-b">
              <h3 className="font-semibold text-gray-700 mb-3">예약자 정보</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">이름:</span>
                  <span className="font-medium">{reservationData.user_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">이메일:</span>
                  <span className="font-medium">{reservationData.user_email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">연락처:</span>
                  <span className="font-medium">{reservationData.user_phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">운전면허:</span>
                  <span className="font-medium">{reservationData.license_number}</span>
                </div>
              </div>
            </div>

            {/* Special Request */}
            {reservationData.special_request && (
              <div className="mb-6 pb-6 border-b">
                <h3 className="font-semibold text-gray-700 mb-3">특이사항</h3>
                <p className="text-gray-600">{reservationData.special_request}</p>
              </div>
            )}

            {/* Payment Info */}
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">결제 정보</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">기본 대여료:</span>
                  <span>{formatPrice(totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">부가세 (10%):</span>
                  <span>{formatPrice(Math.floor(totalAmount * 0.1))}</span>
                </div>
                <div className="flex justify-between pt-3 border-t font-bold text-lg">
                  <span>총 결제 금액:</span>
                  <span className="text-primary-600">
                    {formatPrice(totalAmount + Math.floor(totalAmount * 0.1))}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-yellow-500 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-yellow-900 mb-2">차량 인수 안내</h3>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• 예약 시간 30분 전까지 영업소에 도착해주세요</li>
                  <li>• 신분증과 운전면허증을 반드시 지참해주세요</li>
                  <li>• 차량 인수 시 차량 상태를 확인해주세요</li>
                  <li>• 예약 변경이나 취소는 고객센터로 연락주세요</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-4">
            <button
              onClick={handlePrintReceipt}
              className="w-full px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors font-semibold flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              예약확인서 인쇄
            </button>

            <button
              onClick={handleNewReservation}
              className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-semibold"
            >
              홈으로 돌아가기
            </button>
          </div>

          {/* Contact Info */}
          <div className="mt-6 text-center text-sm text-gray-600">
            <p>문의사항이 있으시면 고객센터 <span className="font-semibold">1588-0000</span>으로 연락주세요</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
