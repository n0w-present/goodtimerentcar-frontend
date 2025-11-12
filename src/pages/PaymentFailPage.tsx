import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const PaymentFailPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const errorCode = searchParams.get('code');
  const errorMessage = searchParams.get('message');

  const handleRetry = () => {
    navigate('/checkout');
  };

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">결제 실패</h1>
          <p className="text-gray-600">결제 처리 중 문제가 발생했습니다.</p>
        </div>

        {/* Error Details */}
        {(errorCode || errorMessage) && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            {errorMessage && (
              <p className="text-sm text-red-800 mb-1">
                <span className="font-semibold">사유:</span> {errorMessage}
              </p>
            )}
            {errorCode && (
              <p className="text-xs text-red-600">
                <span className="font-semibold">오류 코드:</span> {errorCode}
              </p>
            )}
          </div>
        )}

        {/* Common Reasons */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-2">결제 실패 주요 원인</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• 카드 한도 초과</li>
            <li>• 카드 정보 오류</li>
            <li>• 비밀번호 오류</li>
            <li>• 사용자가 결제를 취소함</li>
            <li>• 결제 시간 초과</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleRetry}
            className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-semibold"
          >
            다시 결제하기
          </button>
          <button
            onClick={handleGoHome}
            className="w-full px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors"
          >
            처음으로 돌아가기
          </button>
        </div>

        {/* Contact Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>문제가 지속되면 고객센터로 문의해주세요</p>
          <p className="font-semibold mt-1">1588-0000</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailPage;
