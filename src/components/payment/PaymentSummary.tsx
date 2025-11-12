import React from 'react';
import { Vehicle } from '../../types';
import { formatPrice, formatDateTimeDisplay, calculateHours } from '../../utils/dateUtils';

interface PaymentSummaryProps {
  vehicle: Vehicle;
  startDateTime: Date;
  endDateTime: Date;
  totalAmount: number;
  userName: string;
  userEmail: string;
  userPhone: string;
}

const PaymentSummary: React.FC<PaymentSummaryProps> = ({
  vehicle,
  startDateTime,
  endDateTime,
  totalAmount,
  userName,
  userEmail,
  userPhone,
}) => {
  const totalHours = calculateHours(startDateTime, endDateTime);
  const days = Math.floor(totalHours / 24);
  const remainingHours = totalHours % 24;

  const baseAmount = totalAmount;
  const vat = Math.floor(baseAmount * 0.1);
  const finalAmount = baseAmount + vat;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">예약 정보 확인</h2>

      {/* Vehicle Info */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">선택한 차량</h3>
        <div className="flex gap-4">
          <img
            src={vehicle.image_url || '/placeholder-car.jpg'}
            alt={vehicle.model_name}
            className="w-24 h-24 object-cover rounded-lg"
          />
          <div>
            <p className="font-semibold text-lg">{vehicle.model_name}</p>
            <p className="text-sm text-gray-600">{vehicle.vehicle_type}</p>
            <p className="text-sm text-gray-600">{vehicle.capacity}인승 · {vehicle.transmission}</p>
          </div>
        </div>
      </div>

      {/* Rental Period */}
      <div className="mb-6 pb-6 border-b">
        <h3 className="text-lg font-semibold mb-3">대여 기간</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">대여 시작:</span>
            <span className="font-medium">{formatDateTimeDisplay(startDateTime)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">반납 예정:</span>
            <span className="font-medium">{formatDateTimeDisplay(endDateTime)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">총 대여 시간:</span>
            <span className="font-medium">
              {days > 0 && `${days}일 `}
              {remainingHours}시간
            </span>
          </div>
        </div>
      </div>

      {/* Customer Info */}
      <div className="mb-6 pb-6 border-b">
        <h3 className="text-lg font-semibold mb-3">예약자 정보</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">이름:</span>
            <span className="font-medium">{userName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">이메일:</span>
            <span className="font-medium">{userEmail}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">연락처:</span>
            <span className="font-medium">{userPhone}</span>
          </div>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">결제 금액</h3>
        <div className="space-y-2 text-sm">
          {days > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">일일 요금 ({days}일):</span>
              <span>{formatPrice(days * vehicle.price_per_day)}</span>
            </div>
          )}
          {remainingHours > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">시간 요금 ({remainingHours}시간):</span>
              <span>{formatPrice(remainingHours * vehicle.price_per_hour)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-gray-600">기본 대여료:</span>
            <span>{formatPrice(baseAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">부가세 (10%):</span>
            <span>{formatPrice(vat)}</span>
          </div>
          <div className="flex justify-between pt-3 border-t text-lg font-bold">
            <span>총 결제 금액:</span>
            <span className="text-primary-600">{formatPrice(finalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Terms */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-semibold mb-2 text-sm">취소 및 환불 규정</h4>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• 예약 시간 24시간 전 취소: 100% 환불</li>
          <li>• 예약 시간 1~24시간 전 취소: 50% 환불</li>
          <li>• 예약 시간 1시간 이내 취소: 환불 불가</li>
          <li>• 노쇼(No-show): 환불 불가</li>
        </ul>
      </div>
    </div>
  );
};

export default PaymentSummary;
