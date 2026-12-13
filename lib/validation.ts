export interface ValidationResult {
  valid: boolean;
  error?: string;
}

const PERSIAN_TO_LATIN_DIGITS: Record<string, string> = {
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
  '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
  '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
};

export function normalizeDigits(input: string): string {
  return input.replace(/[۰-۹٠-٩]/g, (char) => PERSIAN_TO_LATIN_DIGITS[char] ?? char);
}

export function validateEmail(email: string): ValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'لطفاً نشانی ایمیل خود را وارد کنید.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'نشانی ایمیل معتبر نیست (مثال: info@gallery.ir).' };
  }
  return { valid: true };
}

export function validateIranianMobile(phone: string): ValidationResult {
  const normalized = normalizeDigits(phone).replace(/[\s-]/g, '');
  if (!normalized) {
    return { valid: false, error: 'لطفاً شماره موبایل خود را وارد کنید.' };
  }
  const mobileRegex = /^(?:09\d{9}|\+989\d{9})$/;
  if (!mobileRegex.test(normalized)) {
    return { valid: false, error: 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.' };
  }
  return { valid: true };
}

export function validateIranianNationalId(code: string): ValidationResult {
  const normalized = normalizeDigits(code).replace(/[\s-]/g, '');
  if (!normalized) {
    return { valid: false, error: 'لطفاً کد ملی ۱۰ رقمی را وارد کنید.' };
  }
  if (!/^\d{10}$/.test(normalized) || /^(\d)\1{9}$/.test(normalized)) {
    return { valid: false, error: 'کد ملی باید ۱۰ رقم معتبر باشد.' };
  }
  const check = Number(normalized[9]);
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += Number(normalized[i]) * (10 - i);
  }
  const rem = sum % 11;
  const expected = rem < 2 ? rem : 11 - rem;
  if (check !== expected) {
    return { valid: false, error: 'کد ملی واردشده نامعتبر است.' };
  }
  return { valid: true };
}

export function validateIranianCompanyId(code: string): ValidationResult {
  const normalized = normalizeDigits(code).replace(/[\s-]/g, '');
  if (!normalized) {
    return { valid: false, error: 'لطفاً شناسه ملی ۱۱ رقمی شرکت را وارد کنید.' };
  }
  if (!/^\d{11}$/.test(normalized) || /^(\d)\1{10}$/.test(normalized)) {
    return { valid: false, error: 'شناسه ملی حقوقی باید ۱۱ رقم معتبر باشد.' };
  }
  return { valid: true };
}

export function validateRequiredText(value: string, fieldLabel: string, minLength = 2): ValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: `لطفاً ${fieldLabel} را وارد کنید.` };
  }
  if (trimmed.length < minLength) {
    return { valid: false, error: `${fieldLabel} باید حداقل ${minLength} حرف باشد.` };
  }
  return { valid: true };
}
