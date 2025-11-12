import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RangeCalendar from '../components/calendar/RangeCalendar';
import TimePicker from '../components/calendar/TimePicker';
import { useBookingStore } from '../stores/bookingStore';
import { validateDateRange } from '../utils/validation';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { startDateTime, endDateTime, setStartDateTime, setEndDateTime } = useBookingStore();

  const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(
    startDateTime ? new Date(startDateTime) : null
  );
  const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(
    endDateTime ? new Date(endDateTime) : null
  );

  // 현재 시간 이후로 초기값 설정
  const now = new Date();
  const currentHour = now.getHours();
  const [startHour, setStartHour] = useState<number>(currentHour + 1);
  const [endHour, setEndHour] = useState<number>(currentHour + 2);
  const [error, setError] = useState<string>('');

  // 시작 날짜가 오늘인지 확인
  const isStartDateToday = selectedStartDate &&
    selectedStartDate.toDateString() === now.toDateString();

  // 종료 날짜가 시작 날짜와 같은 날인지 확인
  const isSameDay = selectedStartDate && selectedEndDate &&
    selectedStartDate.toDateString() === selectedEndDate.toDateString();

  const handleRangeSelect = (start: Date | null, end: Date | null) => {
    setSelectedStartDate(start);
    setSelectedEndDate(end);
    setError('');
  };

  const handleSearch = () => {
    if (!selectedStartDate || !selectedEndDate) {
      setError('시작 날짜와 종료 날짜를 모두 선택해주세요.');
      return;
    }

    // Create datetime objects
    const start = new Date(selectedStartDate);
    start.setHours(startHour, 0, 0, 0);

    const end = new Date(selectedEndDate);
    end.setHours(endHour, 0, 0, 0);

    // Validate date range
    const validation = validateDateRange(start, end);
    if (!validation.valid) {
      setError(validation.error || '날짜 선택이 올바르지 않습니다.');
      return;
    }

    // Save to store
    setStartDateTime(start);
    setEndDateTime(end);

    // Navigate to vehicle list
    navigate('/vehicles');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            GoodTime 렌터카
          </h1>
          <p className="text-xl text-center text-primary-100">
            원하는 날짜와 시간을 선택하고 최적의 차량을 찾아보세요
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-blue-500 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">예약 방법</h3>
                <ol className="text-sm text-blue-800 space-y-1">
                  <li>1. 캘린더에서 대여 기간을 선택하세요 (시작일 → 종료일)</li>
                  <li>2. 대여 시작 시간과 반납 시간을 선택하세요</li>
                  <li>3. 차량 검색 버튼을 클릭하여 예약 가능한 차량을 확인하세요</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Calendar and Time Selection */}
          <div className="space-y-6 mb-8">
            {/* Range Calendar */}
            <div>
              <h2 className="text-2xl font-bold mb-4">대여 기간 선택</h2>
              <RangeCalendar
                startDate={selectedStartDate}
                endDate={selectedEndDate}
                onSelectRange={handleRangeSelect}
              />
            </div>

            {/* Time Selection */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Start Time */}
              <div>
                <TimePicker
                  selectedTime={startHour}
                  onSelectTime={setStartHour}
                  label="대여 시작 시간"
                  minHour={isStartDateToday ? currentHour + 1 : 0}
                />
              </div>

              {/* End Time */}
              <div>
                <TimePicker
                  selectedTime={endHour}
                  onSelectTime={setEndHour}
                  label="반납 시간"
                  minHour={isSameDay ? startHour + 1 : 0}
                />
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="text-red-800 font-medium">{error}</span>
              </div>
            </div>
          )}

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white text-lg font-semibold py-4 rounded-lg transition-colors shadow-lg hover:shadow-xl"
          >
            차량 검색하기
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">왜 저희를 선택해야 할까요?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">빠른 예약</h3>
                <p className="text-gray-600">간편한 캘린더 기반 예약 시스템으로 몇 분 안에 예약 완료</p>
              </div>

              <div className="text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">안전한 결제</h3>
                <p className="text-gray-600">Toss Payments를 통한 안전하고 편리한 결제 시스템</p>
              </div>

              <div className="text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">깨끗한 차량</h3>
                <p className="text-gray-600">정기적인 점검과 청소로 항상 깨끗하고 안전한 차량 제공</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
