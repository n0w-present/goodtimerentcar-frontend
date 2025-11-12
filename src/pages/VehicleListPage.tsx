import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VehicleCard from '../components/vehicle/VehicleCard';
import VehicleDetailModal from '../components/vehicle/VehicleDetailModal';
import { useBookingStore } from '../stores/bookingStore';
import { Vehicle } from '../types';
import { mockVehicles } from '../utils/mockData';
import { formatDateTimeDisplay, formatPrice } from '../utils/dateUtils';

const VehicleListPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    startDateTime,
    endDateTime,
    selectedVehicle,
    setSelectedVehicle,
    getTotalHours,
  } = useBookingStore();

  const [vehicles] = useState<Vehicle[]>(mockVehicles);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null);

  // Redirect if no dates selected
  React.useEffect(() => {
    if (!startDateTime || !endDateTime) {
      navigate('/');
    }
  }, [startDateTime, endDateTime, navigate]);

  if (!startDateTime || !endDateTime) {
    return null;
  }

  const totalHours = getTotalHours();

  const handleSelectVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
  };

  const handleViewDetails = (vehicle: Vehicle) => {
    setDetailVehicle(vehicle);
    setDetailModalOpen(true);
  };

  const handleContinue = () => {
    if (!selectedVehicle) {
      alert('차량을 선택해주세요.');
      return;
    }
    navigate('/checkout');
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBackToHome}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              날짜 다시 선택
            </button>

            <h1 className="text-2xl font-bold">예약 가능한 차량</h1>

            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Booking Summary */}
      <div className="bg-primary-600 text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-primary-100">대여 시작:</span>
                <span className="ml-2 font-semibold">
                  {formatDateTimeDisplay(startDateTime)}
                </span>
              </div>
              <div>
                <span className="text-primary-100">반납 예정:</span>
                <span className="ml-2 font-semibold">
                  {formatDateTimeDisplay(endDateTime)}
                </span>
              </div>
              <div>
                <span className="text-primary-100">총 대여 시간:</span>
                <span className="ml-2 font-semibold">
                  {Math.floor(totalHours / 24) > 0 && `${Math.floor(totalHours / 24)}일 `}
                  {totalHours % 24}시간
                </span>
              </div>
              {selectedVehicle && (
                <div>
                  <span className="text-primary-100">예상 금액:</span>
                  <span className="ml-2 font-semibold text-lg">
                    {formatPrice(useBookingStore.getState().getTotalAmount())}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle List */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Info */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">
              총 {vehicles.length}대의 차량을 이용하실 수 있습니다
            </h2>
            <p className="text-gray-600">
              원하시는 차량을 선택하신 후 다음 단계로 진행해주세요.
            </p>
          </div>

          {/* Vehicles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                isSelected={selectedVehicle?.id === vehicle.id}
                onSelect={() => handleSelectVehicle(vehicle)}
                onViewDetails={() => handleViewDetails(vehicle)}
              />
            ))}
          </div>

          {/* Empty State */}
          {vehicles.length === 0 && (
            <div className="text-center py-16">
              <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                예약 가능한 차량이 없습니다
              </h3>
              <p className="text-gray-500 mb-6">
                다른 날짜를 선택하시거나 나중에 다시 시도해주세요.
              </p>
              <button
                onClick={handleBackToHome}
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
              >
                날짜 다시 선택하기
              </button>
            </div>
          )}

          {/* Continue Button */}
          {vehicles.length > 0 && (
            <div className="sticky bottom-0 bg-white border-t shadow-lg p-4 -mx-4">
              <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div>
                  {selectedVehicle ? (
                    <div>
                      <p className="text-sm text-gray-600">선택한 차량</p>
                      <p className="font-semibold">{selectedVehicle.model_name}</p>
                    </div>
                  ) : (
                    <p className="text-gray-600">차량을 선택해주세요</p>
                  )}
                </div>

                <button
                  onClick={handleContinue}
                  disabled={!selectedVehicle}
                  className="px-8 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors font-semibold"
                >
                  다음 단계로
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Vehicle Detail Modal */}
      <VehicleDetailModal
        vehicle={detailVehicle}
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        onSelect={() => detailVehicle && handleSelectVehicle(detailVehicle)}
      />
    </div>
  );
};

export default VehicleListPage;
