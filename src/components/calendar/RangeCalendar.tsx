import React, { useState } from 'react';
import { getCalendarDays, isSameDay, isPastDate } from '../../utils/dateUtils';

interface RangeCalendarProps {
  startDate: Date | null;
  endDate: Date | null;
  onSelectRange: (start: Date, end: Date | null) => void;
}

const RangeCalendar: React.FC<RangeCalendarProps> = ({ startDate, endDate, onSelectRange }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectingStart, setSelectingStart] = useState(true);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const days = getCalendarDays(year, month);

  const weekDays = ['일', '월', '화', '수', '목', '금', '토'];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const isDateDisabled = (date: Date): boolean => {
    return isPastDate(date);
  };

  const isCurrentMonth = (date: Date): boolean => {
    return date.getMonth() === month;
  };

  const isInRange = (date: Date): boolean => {
    if (!startDate || !endDate) return false;
    return date >= startDate && date <= endDate;
  };

  const isRangeStart = (date: Date): boolean => {
    return startDate ? isSameDay(date, startDate) : false;
  };

  const isRangeEnd = (date: Date): boolean => {
    return endDate ? isSameDay(date, endDate) : false;
  };

  const handleDateClick = (date: Date) => {
    if (isDateDisabled(date)) return;

    if (selectingStart || !startDate) {
      // 시작 날짜 선택
      onSelectRange(date, null);
      setSelectingStart(false);
    } else {
      // 종료 날짜 선택
      if (date < startDate) {
        // 시작 날짜보다 이전이면 시작 날짜를 다시 선택
        onSelectRange(date, null);
      } else {
        // 정상적으로 종료 날짜 선택
        onSelectRange(startDate, date);
        setSelectingStart(true);
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handlePrevMonth}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="이전 달"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <h2 className="text-xl font-bold">
          {year}년 {month + 1}월
        </h2>

        <button
          onClick={handleNextMonth}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="다음 달"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Selection Info */}
      <div className="mb-4 text-sm">
        {!startDate ? (
          <p className="text-gray-600">대여 시작 날짜를 선택하세요</p>
        ) : !endDate ? (
          <p className="text-gray-600">반납 날짜를 선택하세요</p>
        ) : (
          <p className="text-primary-600 font-medium">
            {startDate.getMonth() + 1}월 {startDate.getDate()}일 ~ {endDate.getMonth() + 1}월 {endDate.getDate()}일
          </p>
        )}
      </div>

      {/* Week days */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map((day, index) => (
          <div
            key={day}
            className={`text-center text-sm font-semibold py-2 ${
              index === 0 ? 'text-red-500' : index === 6 ? 'text-blue-500' : 'text-gray-700'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((date, index) => {
          const isSelected = isRangeStart(date) || isRangeEnd(date);
          const isDisabled = isDateDisabled(date);
          const isCurrent = isCurrentMonth(date);
          const isToday = isSameDay(date, new Date());
          const inRange = isInRange(date);
          const isStart = isRangeStart(date);
          const isEnd = isRangeEnd(date);

          return (
            <button
              key={index}
              onClick={() => handleDateClick(date)}
              disabled={isDisabled}
              className={`
                aspect-square p-2 rounded-lg text-sm font-medium transition-all relative
                ${isCurrent ? 'text-gray-900' : 'text-gray-400'}
                ${isSelected ? 'bg-primary-600 text-white hover:bg-primary-700' : ''}
                ${inRange && !isSelected ? 'bg-primary-100 text-primary-900' : ''}
                ${!isSelected && !isDisabled && isCurrent && !inRange ? 'hover:bg-gray-100' : ''}
                ${isDisabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer'}
                ${isToday && !isSelected && !inRange ? 'ring-2 ring-primary-500' : ''}
                ${isStart ? 'rounded-r-none' : ''}
                ${isEnd ? 'rounded-l-none' : ''}
              `}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      {/* Reset Button */}
      {startDate && (
        <button
          onClick={() => {
            onSelectRange(null as any, null);
            setSelectingStart(true);
          }}
          className="mt-4 w-full py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          선택 초기화
        </button>
      )}
    </div>
  );
};

export default RangeCalendar;
