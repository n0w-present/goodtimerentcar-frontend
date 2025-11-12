import React, { useState } from 'react';
import { ReservationFormData } from '../../types';
import {
  validateName,
  validateEmail,
  validatePhone,
  validateLicenseNumber,
  formatPhoneNumber,
  formatLicenseNumber,
} from '../../utils/validation';

interface ReservationFormProps {
  onSubmit: (data: ReservationFormData) => void;
  isLoading?: boolean;
}

interface FormErrors {
  user_name?: string;
  user_email?: string;
  user_phone?: string;
  license_number?: string;
}

const ReservationForm: React.FC<ReservationFormProps> = ({ onSubmit, isLoading = false }) => {
  const [formData, setFormData] = useState<ReservationFormData>({
    user_name: '',
    user_email: '',
    user_phone: '',
    license_number: '',
    special_request: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    let formattedValue = value;
    if (name === 'user_phone') {
      formattedValue = formatPhoneNumber(value);
    } else if (name === 'license_number') {
      formattedValue = formatLicenseNumber(value);
    }

    setFormData((prev) => ({ ...prev, [name]: formattedValue }));

    // Clear error when user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name as keyof ReservationFormData);
  };

  const validateField = (fieldName: keyof ReservationFormData): boolean => {
    const value = formData[fieldName];
    let error: string | undefined;

    switch (fieldName) {
      case 'user_name':
        if (!value) {
          error = '이름을 입력해주세요.';
        } else if (!validateName(value)) {
          error = '올바른 이름을 입력해주세요 (한글 또는 영문 2자 이상).';
        }
        break;

      case 'user_email':
        if (!value) {
          error = '이메일을 입력해주세요.';
        } else if (!validateEmail(value)) {
          error = '올바른 이메일 형식이 아닙니다.';
        }
        break;

      case 'user_phone':
        if (!value) {
          error = '연락처를 입력해주세요.';
        } else if (!validatePhone(value)) {
          error = '올바른 휴대폰 번호를 입력해주세요.';
        }
        break;

      case 'license_number':
        if (!value) {
          error = '운전면허 번호를 입력해주세요.';
        } else if (!validateLicenseNumber(value)) {
          error = '올바른 운전면허 번호를 입력해주세요 (예: 12-34-567890-12).';
        }
        break;
    }

    setErrors((prev) => ({ ...prev, [fieldName]: error }));
    return !error;
  };

  const validateForm = (): boolean => {
    const fieldsToValidate: (keyof ReservationFormData)[] = [
      'user_name',
      'user_email',
      'user_phone',
      'license_number',
    ];

    const results = fieldsToValidate.map((field) => validateField(field));
    return results.every((result) => result);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({
      user_name: true,
      user_email: true,
      user_phone: true,
      license_number: true,
    });

    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">예약자 정보</h2>

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label htmlFor="user_name" className="block text-sm font-medium text-gray-700 mb-1">
            이름 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="user_name"
            name="user_name"
            value={formData.user_name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
              touched.user_name && errors.user_name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="홍길동"
          />
          {touched.user_name && errors.user_name && (
            <p className="mt-1 text-sm text-red-500">{errors.user_name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="user_email" className="block text-sm font-medium text-gray-700 mb-1">
            이메일 <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="user_email"
            name="user_email"
            value={formData.user_email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
              touched.user_email && errors.user_email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="example@email.com"
          />
          {touched.user_email && errors.user_email && (
            <p className="mt-1 text-sm text-red-500">{errors.user_email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="user_phone" className="block text-sm font-medium text-gray-700 mb-1">
            연락처 <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="user_phone"
            name="user_phone"
            value={formData.user_phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
              touched.user_phone && errors.user_phone ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="010-1234-5678"
          />
          {touched.user_phone && errors.user_phone && (
            <p className="mt-1 text-sm text-red-500">{errors.user_phone}</p>
          )}
        </div>

        {/* License Number */}
        <div>
          <label htmlFor="license_number" className="block text-sm font-medium text-gray-700 mb-1">
            운전면허 번호 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="license_number"
            name="license_number"
            value={formData.license_number}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
              touched.license_number && errors.license_number ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="12-34-567890-12"
          />
          {touched.license_number && errors.license_number && (
            <p className="mt-1 text-sm text-red-500">{errors.license_number}</p>
          )}
        </div>

        {/* Special Request */}
        <div>
          <label htmlFor="special_request" className="block text-sm font-medium text-gray-700 mb-1">
            특이사항 / 요청사항 (선택)
          </label>
          <textarea
            id="special_request"
            name="special_request"
            value={formData.special_request}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="요청사항이 있으시면 입력해주세요."
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full mt-6 px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg transition-colors font-semibold"
      >
        {isLoading ? '처리 중...' : '다음 단계로'}
      </button>

      <p className="mt-4 text-sm text-gray-500 text-center">
        입력하신 정보는 예약 확인 및 연락을 위해 사용됩니다.
      </p>
    </form>
  );
};

export default ReservationForm;
