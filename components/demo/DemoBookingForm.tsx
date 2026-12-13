'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, PhoneCall, CalendarCheck, Loader2 } from 'lucide-react';
import { validateIranianMobile, validateRequiredText } from '@/lib/validation';

interface FormErrors {
  fullName?: string;
  galleryName?: string;
  phone?: string;
  city?: string;
  form?: string;
}

export function DemoBookingForm({ defaultPlan = 'pro' }: { defaultPlan?: string }) {
  const [fullName, setFullName] = useState('');
  const [galleryName, setGalleryName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [plan, setPlan] = useState(defaultPlan);
  const [preferredTime, setPreferredTime] = useState('۱۰ تا ۱۴');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [trackingCode, setTrackingCode] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    const nameCheck = validateRequiredText(fullName, 'نام و نام خانوادگی');
    if (!nameCheck.valid) nextErrors.fullName = nameCheck.error;

    const galleryCheck = validateRequiredText(galleryName, 'نام گالری یا طلافروشی');
    if (!galleryCheck.valid) nextErrors.galleryName = galleryCheck.error;

    const phoneCheck = validateIranianMobile(phone);
    if (!phoneCheck.valid) nextErrors.phone = phoneCheck.error;

    const cityCheck = validateRequiredText(city, 'شهر');
    if (!cityCheck.valid) nextErrors.city = cityCheck.error;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setTrackingCode(null);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          galleryName,
          phone,
          city,
          plan,
          preferredTime,
        }),
      });
      const data = (await res.json()) as {
        trackingCode?: string;
        error?: string;
        errors?: FormErrors;
      };
      if (!res.ok) {
        setErrors(data.errors ?? { form: data.error ?? 'خطایی در ثبت درخواست رخ داد.' });
        return;
      }
      setTrackingCode(data.trackingCode ?? 'ZM-140401');
    } catch {
      setErrors({ form: 'ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (trackingCode) {
    return (
      <div
        id="booking"
        role="status"
        className="scroll-mt-24 rounded-[28px] border border-[#cde6db] bg-[#f2f9f6] p-8 text-center space-y-4"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full emerald-surface text-[#f3cf68]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-black text-[#083d2f]">
          درخواست دموی اختصاصی شما با موفقیت ثبت شد
        </h2>
        <p className="text-sm leading-7 text-[#395249] max-w-lg mx-auto">
          کارشناس تخصصی صنف طلا در بازه <strong>{preferredTime}</strong> با شماره{' '}
          <strong dir="ltr" className="tabular-nums">{phone}</strong> تماس می‌گیرد و دسترسی تست ۱۴ روزه رایگان برای «{galleryName}» فعال خواهد شد.
        </p>
        <p className="text-sm font-extrabold text-[#083d2f]">
          کد پیگیری درخواست: <span className="font-mono text-[#b57f10]">{trackingCode}</span>
        </p>
        <button
          type="button"
          onClick={() => {
            setTrackingCode(null);
            setFullName('');
            setGalleryName('');
            setPhone('');
            setCity('');
          }}
          className="inline-flex h-10 items-center justify-center rounded-full border border-[#083d2f] px-6 text-xs font-bold text-[#083d2f] hover:bg-white cursor-pointer"
        >
          ثبت درخواست جدید
        </button>
      </div>
    );
  }

  return (
    <section
      id="booking"
      className="scroll-mt-24 rounded-[28px] border border-[#e6decb] bg-white p-6 sm:p-9 shadow-[0_20px_50px_-26px_rgba(8,61,47,0.16)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="inline-flex items-center gap-2 text-xs font-bold text-[#c48e1a]">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>مشاوره و نصب رایگان</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-[#083d2f] leading-snug">
            رزرو جلسه دموی اختصاصی و دریافت ۱۴ روز تست رایگان
          </h2>
          <p className="text-sm leading-8 text-[#556b63]">
            مشخصات گالری خود را وارد کنید تا کارشناس ما ضمن بررسی تجهیزات فعلی شما (ترازو و پرینتر)، نسخه متناسب با فروشگاهتان را آماده و به‌صورت رایگان راه‌اندازی کند.
          </p>
          <div className="rounded-2xl bg-[#faf8f3] border border-[#efe9dc] p-4 flex items-center gap-3 text-sm">
            <PhoneCall className="h-5 w-5 text-[#083d2f] shrink-0" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#083d2f]">تماس مستقیم واحد فروش</p>
              <p dir="ltr" className="text-xs font-semibold text-[#556b63] tabular-nums">
                ۰۲۱-۱۳۳۴۵۶۷۸ (پاسخگویی ۲۴ ساعته)
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="demo-fullname" className="block text-xs font-bold text-[#2f473f]">
              نام و نام خانوادگی *
            </label>
            <input
              id="demo-fullname"
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              placeholder="مثال: علی کریمی"
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm text-[#10241d] focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            />
            {errors.fullName && (
              <p role="alert" className="text-xs font-medium text-[#c9413b]">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="demo-gallery" className="block text-xs font-bold text-[#2f473f]">
              نام گالری یا طلافروشی *
            </label>
            <input
              id="demo-gallery"
              type="text"
              value={galleryName}
              onChange={(e) => {
                setGalleryName(e.target.value);
                if (errors.galleryName) setErrors((prev) => ({ ...prev, galleryName: undefined }));
              }}
              placeholder="مثال: گالری طلا مهر"
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm text-[#10241d] focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            />
            {errors.galleryName && (
              <p role="alert" className="text-xs font-medium text-[#c9413b]">
                {errors.galleryName}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="demo-phone" className="block text-xs font-bold text-[#2f473f]">
              شماره موبایل *
            </label>
            <input
              id="demo-phone"
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder="09123456789"
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm text-[#10241d] tabular-nums focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            />
            {errors.phone && (
              <p role="alert" className="text-xs font-medium text-[#c9413b]">
                {errors.phone}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="demo-city" className="block text-xs font-bold text-[#2f473f]">
              شهر *
            </label>
            <input
              id="demo-city"
              type="text"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
              }}
              placeholder="مثال: تهران"
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm text-[#10241d] focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            />
            {errors.city && (
              <p role="alert" className="text-xs font-medium text-[#c9413b]">
                {errors.city}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="demo-plan" className="block text-xs font-bold text-[#2f473f]">
              پلن مدنظر
            </label>
            <select
              id="demo-plan"
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm font-semibold text-[#083d2f] focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            >
              <option value="starter">پلن پایه (تک‌شعبه)</option>
              <option value="pro">پلن حرفه‌ای (پیشنهاد ویژه)</option>
              <option value="enterprise">پلن سازمانی (چندشعبه / بنکداری)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="demo-time" className="block text-xs font-bold text-[#2f473f]">
              زمان مناسب تماس
            </label>
            <select
              id="demo-time"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm font-semibold text-[#083d2f] focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            >
              <option value="۱۰ تا ۱۴">صبح (۱۰ تا ۱۴)</option>
              <option value="۱۴ تا ۱۸">بعدازظهر (۱۴ تا ۱۸)</option>
              <option value="۱۸ تا ۲۱">عصر (۱۸ تا ۲۱)</option>
            </select>
          </div>

          {errors.form && (
            <p role="alert" className="sm:col-span-2 text-xs font-bold text-[#c9413b]">
              {errors.form}
            </p>
          )}

          <div className="sm:col-span-2 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="btn-shimmer inline-flex h-12 w-full items-center justify-center gap-2 rounded-full emerald-surface text-sm font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 disabled:opacity-70 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#f4d67c]" aria-hidden="true" />
                  <span>در حال ثبت درخواست...</span>
                </>
              ) : (
                <span>ثبت درخواست دمو و مشاوره رایگان</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
