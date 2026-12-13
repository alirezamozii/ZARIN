'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  Headphones,
  BarChart3,
  Clock,
  Diamond,
  TrendingUp,
  Smartphone,
  Lock,
  User,
  KeyRound,
  Store,
  Building2,
  IdCard,
  Loader2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ZarmidasLogo } from '@/components/brand/ZarmidasLogo';
import {
  validateIranianCompanyId,
  validateIranianMobile,
  validateIranianNationalId,
  validateRequiredText,
} from '@/lib/validation';
import { cn } from '@/lib/utils';
import footerVelvetImg from '@/src/assets/images/footer_velvet_display_1797101682840.jpg';

type AuthMode = 'login' | 'otp' | 'register' | 'forgot';
type EntityType = 'individual' | 'legal';

interface AuthPortalProps {
  initialMode?: AuthMode;
  selectedPlan?: string;
}

const PLAN_LABELS: Record<string, string> = {
  trial: 'آزمایشی ۱۴ روزه رایگان',
  starter: 'پلن پایه',
  pro: 'پلن حرفه‌ای',
  enterprise: 'پلن سازمانی',
};

export function AuthPortal({ initialMode = 'login', selectedPlan }: AuthPortalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [entityType, setEntityType] = useState<EntityType>('individual');
  const [fullName, setFullName] = useState('');
  const [galleryName, setGalleryName] = useState('');
  const [phone, setPhone] = useState('');
  const [nationalOrCompanyId, setNationalOrCompanyId] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [serverOtpPreview, setServerOtpPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authResult, setAuthResult] = useState<{ accountId: string; galleryName: string } | null>(
    null
  );

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setErrors({});
    setOtpSent(false);
    setOtpCode('');
    setServerOtpPreview(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Record<string, string> = {};

    const phoneCheck = validateIranianMobile(phone);
    if (!phoneCheck.valid) next.phone = phoneCheck.error!;

    if (mode === 'register') {
      const nameCheck = validateRequiredText(fullName, 'نام و نام خانوادگی');
      if (!nameCheck.valid) next.fullName = nameCheck.error!;

      const galCheck = validateRequiredText(galleryName, 'نام گالری یا شرکت');
      if (!galCheck.valid) next.galleryName = galCheck.error!;

      const idCheck =
        entityType === 'legal'
          ? validateIranianCompanyId(nationalOrCompanyId)
          : validateIranianNationalId(nationalOrCompanyId);
      if (!idCheck.valid) next.nationalOrCompanyId = idCheck.error!;
    }

    if (mode === 'login' || mode === 'register') {
      const passCheck = validateRequiredText(password, 'رمز عبور', 6);
      if (!passCheck.valid) next.password = 'رمز عبور باید حداقل ۶ کاراکتر باشد.';
    }

    if (mode === 'otp' && otpSent && otpCode.trim().length < 5) {
      next.otpCode = 'کد تأیید ۵ رقمی را وارد کنید.';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      if (mode === 'forgot') {
        const res = await fetch('/api/auth/otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'send', phone }),
        });
        const data = (await res.json()) as { error?: string; previewCode?: string };
        if (!res.ok) {
          setErrors({ form: data.error ?? 'خطایی رخ داد.' });
          return;
        }
        setServerOtpPreview(data.previewCode ?? null);
        setAuthResult({ accountId: 'RECOVERY', galleryName: 'بازیابی حساب زرمیداس' });
        return;
      }

      if (mode === 'otp') {
        if (!otpSent) {
          const res = await fetch('/api/auth/otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'send', phone }),
          });
          const data = (await res.json()) as { error?: string; previewCode?: string };
          if (!res.ok) {
            setErrors({ form: data.error ?? 'خطا در ارسال کد پیامکی.' });
            return;
          }
          setOtpSent(true);
          setServerOtpPreview(data.previewCode ?? null);
          return;
        } else {
          const res = await fetch('/api/auth/otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'verify', phone, code: otpCode }),
          });
          const data = (await res.json()) as {
            error?: string;
            accountId?: string;
            galleryName?: string;
          };
          if (!res.ok) {
            setErrors({ otpCode: data.error ?? 'کد تأیید نادرست است.' });
            return;
          }
          setAuthResult({
            accountId: data.accountId ?? 'OTP-OK',
            galleryName: data.galleryName ?? 'گالری شما',
          });
          return;
        }
      }

      if (mode === 'register') {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            entityType,
            fullName,
            galleryName,
            phone,
            nationalOrCompanyId,
            password,
          }),
        });
        const data = (await res.json()) as {
          error?: string;
          errors?: Record<string, string>;
          accountId?: string;
          galleryName?: string;
        };
        if (!res.ok) {
          setErrors(data.errors ?? { form: data.error ?? 'خطا در ثبت‌نام.' });
          return;
        }
        setAuthResult({
          accountId: data.accountId ?? 'ACC-NEW',
          galleryName: data.galleryName ?? galleryName,
        });
        return;
      }

      // Login
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password }),
      });
      const data = (await res.json()) as {
        error?: string;
        accountId?: string;
        galleryName?: string;
      };
      if (!res.ok) {
        setErrors({ form: data.error ?? 'ورود ناموفق بود.' });
        return;
      }
      setAuthResult({
        accountId: data.accountId ?? 'ACC-OK',
        galleryName: data.galleryName ?? 'گالری طلا زرمیداس',
      });
    } catch {
      setErrors({ form: 'ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
      {/* Right Column (RTL): Sculpted Frosted Ivory-Glass Auth Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
        className="lg:col-span-5 order-1"
      >
        <div className="relative overflow-hidden rounded-[30px] border border-[#f4d67c]/35 bg-[#fffdf8] p-6 sm:p-9 shadow-[0_24px_56px_-20px_rgba(0,0,0,0.5)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-l from-transparent via-[#e7be4d] to-transparent"
          />

          <div className="flex flex-col items-center text-center">
            <ZarmidasLogo size="lg" />
            <p className="mt-1.5 text-xs font-bold text-[#556b63]">
              سامانه هوشمند مدیریت و حسابداری طلافروشی
            </p>
            {selectedPlan && PLAN_LABELS[selectedPlan] && (
              <p className="mt-2 rounded-full border border-[#e3d2a6] bg-[#fdfaf2] px-3 py-1 text-[11px] font-extrabold text-[#9b6c0e]">
                پلن انتخابی: {PLAN_LABELS[selectedPlan]}
              </p>
            )}
          </div>

          <AnimatePresence mode="wait">
            {authResult ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                role="status"
                className="mt-8 py-4 text-center space-y-5"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full emerald-surface text-[#f4d67c] ring-4 ring-[#f4d67c]/25 shadow-lg">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h1 className="font-display text-2xl font-black text-[#052b20]">
                    {mode === 'forgot'
                      ? 'کد بازیابی رمز عبور صادر شد'
                      : mode === 'register'
                        ? 'حساب ۱۴ روزه شما با موفقیت ساخته شد'
                        : 'ورود شما با موفقیت تأیید شد'}
                  </h1>
                  <p className="text-sm leading-7 text-[#4f665e]">
                    {mode === 'forgot'
                      ? `کد یک‌بارمصرف بازیابی (${serverOtpPreview ?? '۱۲۳۴۵'}) برای شماره ${phone} صادر شد.`
                      : `پیشخوان زنده «${authResult.galleryName}» با شناسه `}
                    {mode !== 'forgot' && (
                      <strong dir="ltr" className="font-mono text-[#9b6c0e]">
                        {authResult.accountId}
                      </strong>
                    )}
                    {mode !== 'forgot' && ' آماده بهره‌برداری است.'}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 pt-2">
                  <Link
                    href="/demo"
                    className="btn-shimmer inline-flex h-12 items-center justify-center gap-2 rounded-full emerald-surface px-7 text-sm font-extrabold text-white shadow-lg"
                  >
                    <span>ورود به پیشخوان زنده</span>
                    <ArrowLeft className="h-4 w-4 text-[#f4d67c]" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthResult(null);
                      switchMode('login');
                    }}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-[#dfd5c0] bg-white text-xs font-bold text-[#052b20] hover:border-[#bd8818] cursor-pointer"
                  >
                    بازگشت به صفحه ورود
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mt-7 space-y-5"
              >
                <div className="text-center space-y-1">
                  <h1 className="font-display text-xl sm:text-2xl font-black text-[#052b20]">
                    {mode === 'login' && 'به زرمیداس خوش آمدید'}
                    {mode === 'otp' && 'ورود سریع با کد پیامکی'}
                    {mode === 'register' && 'ساخت حساب ۱۴ روز رایگان'}
                    {mode === 'forgot' && 'بازیابی رمز عبور'}
                  </h1>
                  <p className="text-xs text-[#556b63]">
                    {mode === 'login' && 'برای ورود به پنل گالری خود، مشخصات حساب را وارد کنید.'}
                    {mode === 'otp' && 'شماره موبایل خود را وارد کنید تا کد تأیید یک‌بارمصرف صادر شود.'}
                    {mode === 'register' && 'ثبت‌نام حقیقی یا حقوقی با اعتبارسنجی دقیق کد ملی / شناسه ملی.'}
                    {mode === 'forgot' && 'شماره موبایل ثبت‌شده در سامانه را وارد نمایید.'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                  {mode === 'register' && (
                    <>
                      {/* Individual vs Legal Entity Switch */}
                      <div className="grid grid-cols-2 gap-2 rounded-full border border-[#e3d9c3] bg-[#f6f1e4] p-1">
                        <button
                          type="button"
                          onClick={() => setEntityType('individual')}
                          className={cn(
                            'inline-flex h-9 items-center justify-center gap-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer',
                            entityType === 'individual'
                              ? 'emerald-surface text-[#f4d67c] shadow-sm'
                              : 'text-[#3f584f]'
                          )}
                        >
                          <User className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>شخص حقیقی</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEntityType('legal')}
                          className={cn(
                            'inline-flex h-9 items-center justify-center gap-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer',
                            entityType === 'legal'
                              ? 'emerald-surface text-[#f4d67c] shadow-sm'
                              : 'text-[#3f584f]'
                          )}
                        >
                          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>شخص حقوقی</span>
                        </button>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="auth-fullname" className="sr-only">
                          نام و نام خانوادگی
                        </label>
                        <div className="relative">
                          <User
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#778b84]"
                            aria-hidden="true"
                          />
                          <input
                            id="auth-fullname"
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="نام و نام خانوادگی مدیر"
                            className="h-12 w-full rounded-full border border-[#e3d9c3] bg-[#faf7f0] pr-11 pl-4 text-sm text-[#052b20] placeholder:text-[#778b84] focus:border-[#bd8818] focus:bg-white focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.fullName && (
                          <p role="alert" className="pr-3 text-xs font-semibold text-[#c9413b]">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="auth-gallery" className="sr-only">
                          نام گالری یا شرکت
                        </label>
                        <div className="relative">
                          <Store
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#778b84]"
                            aria-hidden="true"
                          />
                          <input
                            id="auth-gallery"
                            type="text"
                            value={galleryName}
                            onChange={(e) => setGalleryName(e.target.value)}
                            placeholder={
                              entityType === 'legal'
                                ? 'نام شرکت یا مجموعه طلا و جواهر'
                                : 'نام گالری یا طلافروشی (مثال: گالری پرنیان)'
                            }
                            className="h-12 w-full rounded-full border border-[#e3d9c3] bg-[#faf7f0] pr-11 pl-4 text-sm text-[#052b20] placeholder:text-[#778b84] focus:border-[#bd8818] focus:bg-white focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.galleryName && (
                          <p role="alert" className="pr-3 text-xs font-semibold text-[#c9413b]">
                            {errors.galleryName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="auth-national-id" className="sr-only">
                          {entityType === 'legal' ? 'شناسه ملی شرکت' : 'کد ملی ۱۰ رقمی'}
                        </label>
                        <div className="relative">
                          <IdCard
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#778b84]"
                            aria-hidden="true"
                          />
                          <input
                            id="auth-national-id"
                            type="text"
                            inputMode="numeric"
                            dir="ltr"
                            maxLength={entityType === 'legal' ? 11 : 10}
                            value={nationalOrCompanyId}
                            onChange={(e) => setNationalOrCompanyId(e.target.value)}
                            placeholder={
                              entityType === 'legal'
                                ? 'شناسه ملی ۱۱ رقمی شرکت'
                                : 'کد ملی ۱۰ رقمی (مثال: 0010350829)'
                            }
                            className="h-12 w-full rounded-full border border-[#e3d9c3] bg-[#faf7f0] pr-11 pl-4 text-right text-sm tabular-nums text-[#052b20] placeholder:text-[#778b84] focus:border-[#bd8818] focus:bg-white focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.nationalOrCompanyId && (
                          <p role="alert" className="pr-3 text-xs font-semibold text-[#c9413b]">
                            {errors.nationalOrCompanyId}
                          </p>
                        )}
                      </div>
                    </>
                  )}

                  <div className="space-y-1">
                    <label htmlFor="auth-phone" className="sr-only">
                      شماره موبایل
                    </label>
                    <div className="relative">
                      <Smartphone
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#778b84]"
                        aria-hidden="true"
                      />
                      <input
                        id="auth-phone"
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="شماره موبایل (09123456789)"
                        className="h-12 w-full rounded-full border border-[#e3d9c3] bg-[#faf7f0] pr-11 pl-4 text-right text-sm tabular-nums text-[#052b20] placeholder:text-[#778b84] focus:border-[#bd8818] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                    {errors.phone && (
                      <p role="alert" className="pr-3 text-xs font-semibold text-[#c9413b]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {(mode === 'login' || mode === 'register') && (
                    <div className="space-y-1">
                      <label htmlFor="auth-password" className="sr-only">
                        رمز عبور
                      </label>
                      <div className="relative">
                        <Lock
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#778b84]"
                          aria-hidden="true"
                        />
                        <input
                          id="auth-password"
                          type="password"
                          dir="ltr"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="رمز عبور (حداقل ۶ کاراکتر)"
                          className="h-12 w-full rounded-full border border-[#e3d9c3] bg-[#faf7f0] pr-11 pl-4 text-right text-sm text-[#052b20] placeholder:text-[#778b84] focus:border-[#bd8818] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>
                      {errors.password && (
                        <p role="alert" className="pr-3 text-xs font-semibold text-[#c9413b]">
                          {errors.password}
                        </p>
                      )}
                    </div>
                  )}

                  {mode === 'otp' && otpSent && (
                    <div className="space-y-2">
                      {serverOtpPreview && (
                        <div className="rounded-2xl border border-[#e3d2a6] bg-[#fdfaf2] px-4 py-2.5 text-center text-xs text-[#294139]">
                          کد تأیید صادرشده از سرور:{' '}
                          <strong dir="ltr" className="font-mono text-sm font-black text-[#052b20]">
                            {serverOtpPreview}
                          </strong>
                        </div>
                      )}
                      <label htmlFor="auth-otp" className="sr-only">
                        کد تأیید ۵ رقمی
                      </label>
                      <div className="relative">
                        <KeyRound
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#bd8818]"
                          aria-hidden="true"
                        />
                        <input
                          id="auth-otp"
                          type="text"
                          inputMode="numeric"
                          dir="ltr"
                          maxLength={5}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          placeholder="کد تأیید ۵ رقمی"
                          className="h-12 w-full rounded-full border border-[#d9a528] bg-[#fdfaf2] pr-11 pl-4 text-center font-mono text-base font-bold tracking-[0.35em] text-[#052b20] focus:outline-none"
                        />
                      </div>
                      {errors.otpCode && (
                        <p role="alert" className="pr-3 text-xs font-semibold text-[#c9413b]">
                          {errors.otpCode}
                        </p>
                      )}
                    </div>
                  )}

                  {errors.form && (
                    <p role="alert" className="text-center text-xs font-bold text-[#c9413b]">
                      {errors.form}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-shimmer inline-flex h-12 w-full items-center justify-center gap-2 rounded-full emerald-surface text-sm font-extrabold text-white shadow-[0_14px_30px_-10px_rgba(4,33,25,0.65)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-70 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#f4d67c]" aria-hidden="true" />
                        <span>در حال بررسی...</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {mode === 'login' && 'ورود به پنل'}
                          {mode === 'otp' && (otpSent ? 'تأیید و ورود سریع' : 'ارسال کد پیامکی')}
                          {mode === 'register' && 'ثبت‌نام و شروع تست رایگان'}
                          {mode === 'forgot' && 'ارسال کد بازیابی'}
                        </span>
                        <ArrowLeft className="h-4 w-4 text-[#f4d67c]" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>

                {/* Divider */}
                <div className="relative flex items-center justify-center">
                  <span aria-hidden="true" className="w-full border-t border-[#eae2d0]" />
                  <span className="bg-[#fffdf8] px-3 text-[11px] font-bold text-[#778b84]">یا</span>
                  <span aria-hidden="true" className="w-full border-t border-[#eae2d0]" />
                </div>

                {/* Secondary Quick Auth Action */}
                <button
                  type="button"
                  onClick={() => switchMode(mode === 'otp' ? 'login' : 'otp')}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#e3d9c3] bg-white text-xs sm:text-sm font-bold text-[#052b20] transition-colors hover:border-[#bd8818] hover:bg-[#fdfaf2] cursor-pointer"
                >
                  <Smartphone className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
                  <span>{mode === 'otp' ? 'ورود با رمز عبور' : 'ورود سریع با پیامک'}</span>
                </button>

                {/* Bottom Links */}
                <div className="flex items-center justify-between pt-2 text-xs font-bold text-[#4f665e]">
                  <button
                    type="button"
                    onClick={() => switchMode(mode === 'register' ? 'login' : 'register')}
                    className="hover:text-[#052b20] transition-colors cursor-pointer"
                  >
                    {mode === 'register' ? 'حساب دارید؟ ورود به پنل' : '+ ثبت نام در سامانه'}
                  </button>
                  <button
                    type="button"
                    onClick={() => switchMode(mode === 'forgot' ? 'login' : 'forgot')}
                    className="hover:text-[#052b20] transition-colors cursor-pointer"
                  >
                    {mode === 'forgot' ? 'بازگشت به ورود' : 'فراموشی رمز عبور؟'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Left Column (RTL): Dramatic Cinematic Emerald-Gold Brand Stage */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="lg:col-span-7 order-2 text-white space-y-8"
      >
        <div className="space-y-4 text-center lg:text-right">
          <div className="inline-flex items-center gap-3">
            <span className="font-latin text-xs font-extrabold tracking-[0.22em] text-[#f4d67c] uppercase">
              ZARMIDAS GOLD PLATFORM
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-black leading-[1.24]">
            مدیریت هوشمند{' '}
            <span className="gold-text-luminous">طلافروشی</span>
          </h2>

          <div className="flex items-center justify-center lg:justify-start gap-3">
            <span aria-hidden="true" className="h-[1px] w-16 bg-[#f4d67c]/45" />
            <p className="text-sm sm:text-base font-bold text-white/85">
              ساده، سریع، حرفه‌ای
            </p>
            <span aria-hidden="true" className="h-[1px] w-16 bg-[#f4d67c]/45" />
          </div>
        </div>

        {/* 3 Frosted Emerald-Glass Feature Tiles */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {[
            { label: 'امنیت بی‌نظیر', sub: 'رمزنگاری AES-256', Icon: ShieldCheck },
            { label: 'گزارش‌های دقیق', sub: 'تراز ریالی و وزنی', Icon: BarChart3 },
            { label: 'پشتیبانی حرفه‌ای', sub: 'همراهی ۲۴ ساعته', Icon: Headphones },
          ].map(({ label, sub, Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/14 bg-white/[0.07] p-3.5 sm:p-4 text-center transition-colors hover:border-[#f4d67c]/45 hover:bg-white/[0.1]"
            >
              <Icon className="mx-auto h-5 w-5 sm:h-6 sm:w-6 text-[#f4d67c]" aria-hidden="true" />
              <p className="mt-2 font-display text-[11px] sm:text-sm font-extrabold text-white">
                {label}
              </p>
              <p className="mt-0.5 text-[10px] sm:text-[11px] text-white/65 hidden sm:block">
                {sub}
              </p>
            </div>
          ))}
        </div>

        {/* Dramatic Illuminated Emerald-Velvet Jewelry Studio Visual */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#f4d67c]/30 shadow-[0_24px_56px_-20px_rgba(0,0,0,0.55)] aspect-[16/9]">
          <Image
            src={footerVelvetImg}
            alt="جواهرات لوکس طلا و زمرد در سامانه مدیریت زرمیداس"
            fill
            priority
            quality={78}
            sizes="(min-width: 1024px) 52vw, 100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#031b14]/90 via-[#031b14]/25 to-transparent"
          />

          {/* Mobile-Safe Floating Stats Ribbon */}
          <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-6 rounded-2xl sm:rounded-full border border-[#f4d67c]/35 bg-[#031b14]/92 px-3 sm:px-6 py-2.5 sm:py-3 flex flex-wrap items-center justify-around gap-x-3 gap-y-1.5 text-[11px] sm:text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 text-white">
              <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#f4d67c]" aria-hidden="true" />
              <span>افزایش سود</span>
            </span>
            <span aria-hidden="true" className="hidden sm:block h-4 w-px bg-white/20" />
            <span className="inline-flex items-center gap-1.5 text-white">
              <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#f4d67c]" aria-hidden="true" />
              <span>صرفه‌جویی در زمان</span>
            </span>
            <span aria-hidden="true" className="hidden sm:block h-4 w-px bg-white/20" />
            <span className="inline-flex items-center gap-1.5 text-white">
              <Diamond className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#f4d67c]" aria-hidden="true" />
              <span>همیشه در دسترس</span>
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
