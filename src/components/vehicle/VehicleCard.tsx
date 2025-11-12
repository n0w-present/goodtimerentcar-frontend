import React from 'react';
import { Vehicle } from '../../types';
import { formatPrice } from '../../utils/dateUtils';

interface VehicleCardProps {
  vehicle: Vehicle;
  isSelected: boolean;
  onSelect: () => void;
  onViewDetails: () => void;
}

const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  isSelected,
  onSelect,
  onViewDetails,
}) => {
  return (
    <div
      className={`
        bg-white rounded-lg shadow-md overflow-hidden transition-all cursor-pointer
        ${isSelected ? 'ring-2 ring-primary-600 shadow-lg' : 'hover:shadow-xl'}
      `}
      onClick={onSelect}
    >
      {/* Vehicle Image */}
      <div className="relative h-48 bg-gray-200">
        <img
          src={vehicle.image_url || '/placeholder-car.jpg'}
          alt={vehicle.model_name}
          className="w-full h-full object-cover"
        />
        {isSelected && (
          <div className="absolute top-2 right-2 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            선택됨
          </div>
        )}
      </div>

      {/* Vehicle Info */}
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2">{vehicle.model_name}</h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {vehicle.capacity}인승
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {vehicle.fuel_type}
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {vehicle.transmission}
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {vehicle.year}년식
          </div>
        </div>

        {/* Pricing */}
        <div className="border-t pt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">시간당</span>
            <span className="text-lg font-bold text-primary-600">
              {formatPrice(vehicle.price_per_hour)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">일일</span>
            <span className="text-lg font-bold text-primary-600">
              {formatPrice(vehicle.price_per_day)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails();
            }}
            className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors"
          >
            상세보기
          </button>
          <button
            onClick={onSelect}
            className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
              isSelected
                ? 'bg-primary-600 hover:bg-primary-700 text-white'
                : 'bg-primary-100 hover:bg-primary-200 text-primary-700'
            }`}
          >
            {isSelected ? '선택됨' : '선택하기'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
