import React from 'react';

interface TimePickerProps {
  selectedTime: number; // Hour (0-23)
  onSelectTime: (hour: number) => void;
  label: string;
  minHour?: number;
  maxHour?: number;
}

const TimePicker: React.FC<TimePickerProps> = ({
  selectedTime,
  onSelectTime,
  label,
  minHour = 0,
  maxHour = 23,
}) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">{label}</h3>

      <div className="grid grid-cols-6 gap-2 max-h-64 overflow-y-auto">
        {hours.map((hour) => {
          const isDisabled = hour < minHour || hour > maxHour;
          const isSelected = hour === selectedTime;

          return (
            <button
              key={hour}
              onClick={() => !isDisabled && onSelectTime(hour)}
              disabled={isDisabled}
              className={`
                p-3 rounded-lg text-sm font-medium transition-all
                ${isSelected ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-gray-100 hover:bg-gray-200'}
                ${isDisabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              {hour.toString().padStart(2, '0')}:00
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TimePicker;
