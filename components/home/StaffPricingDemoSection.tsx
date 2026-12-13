'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  UserCheck,
  EyeOff,
  FileWarning,
  Check,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Loader2,
  CalendarCheck,
  PhoneCall,
} from 'lucide-react';
import { Reveal } from '@/components/motion/MotionProvider';
import { LuxurySkeleton } from '@/components/ui/LuxurySkeleton';
import { formatToman } from '@/lib/gold-math';
import { validateIranianMobile, validateRequiredText } from '@/lib/validation';
import { cn } from '@/lib/utils';

const STAFF_ROLES = [
  {
    role: 'مدیر و مالک گالری',
    access: 'دسترسی کامل به سود خالص، تراز وزنی و ممیزی تغییرات',
    badge: 'کنترل کامل',
    Icon: ShieldCheck,
  },
  {
    role: 'فروشنده پیشخوان',
    access: 'ثبت فاکتور، وزن‌کشی و اسکن بارکد بدون مشاهده سود کل یا حذف سند',
    badge: 'محدودشده',
    Icon: EyeOff,
  },
  {
    role: 'حسابدار و انباردار',
    access: 'ورود کالای جدید، انبارگردانی بارکدی و گزارش سامانه مودیان',
    badge: 'تخصصی',
    Icon: UserCheck,
  },
];

const HOME_PLANS = [
  {
    id: 'trial',
    name: 'آزمایشی ۱۴ روزه',
    subtitle: 'تست کامل بدون نیاز به کارت بانکی',
    monthlyToman: 0,
    highlight: false,
    ctaLabel: 'شروع تست رایگان',
    ctaHref: '/auth',
    features: [
      'صدور نامحدود فاکتور آزمایشی',
      'تست اتصال ترازو و بارکدخوان',
      'جلسه آموزش آنلاین رایگان',
      'بدون تمدید خودکار',
    ],
  },
  {
    id: 'starter',
    name: 'پلن پایه',
    subtitle: 'مناسب طلافروشی‌های تک‌شعبه',
    monthlyToman: 1_900_000,
    highlight: false,
    ctaLabel: 'انتخاب پلن پایه',
    ctaHref: '/demo?plan=starter#booking',
    features: [
      'صدور فاکتور ۵ ثانیه‌ای و تعویض طلا',
      'کدگذاری و چاپ لیبل دم‌موشی',
      'اتصال مستقیم به ترازو',
      'پشتیبانی ۲۴ ساعته ۷ روز هفته',
    ],
  },
  {
    id: 'pro',
    name: 'پلن حرفه‌ای',
    subtitle: 'پرفروش‌ترین انتخاب گالری‌های مدرن',
    monthlyToman: 3_400_000,
    highlight: true,
    ctaLabel: 'شروع با پلن حرفه‌ای',
    ctaHref: '/demo?plan=pro#booking',
    features: [
      'حسابداری دوگانه ریالی و وزنی ۷۵۰',
      'پیامک خودکار فاکتور با نام گالری',
      'تفکیک سطح دسترسی فروشندگان',
      'حالت آفلاین هوشمند + بکاپ دوگانه',
    ],
  },
  {
    id: 'enterprise',
    name: 'پلن سازمانی',
    subtitle: 'گالری‌های چندشعبه و بنکداران',
    monthlyToman: 6_900_000,
    highlight: false,
    ctaLabel: 'مشاوره اختصاصی',
    ctaHref: '/demo?plan=enterprise#booking',
    features: [
      'مدیریت یکپارچه چند شعبه و انتقال کالا',
      'ارسال مستقیم به سامانه مودیان',
      'داشبورد موبایل مدیر + گزارش بنکداری',
      'کارشناس استقرار اختصاصی در محل',
    ],
  },
];

export function StaffPricingDemoSection() {
  const [billing, setBilling] = useState<'annual' | 'monthly'>('annual');
  const [billingUpdating, setBillingUpdating] = useState(false);
  const billingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (billingTimerRef.current !== null) {
        window.clearTimeout(billingTimerRef.current);
      }
    };
  }, []);

  const handleBillingSwitch = (nextBilling: 'annual' | 'monthly') => {
    if (nextBilling === billing) return;
    setBilling(nextBilling);
    setBillingUpdating(true);
    if (billingTimerRef.current !== null) {
      window.clearTimeout(billingTimerRef.current);
    }
    billingTimerRef.current = window.setTimeout(() => {
      setBillingUpdating(false);
    }, 170);
  };

  // Inline demo request state wired to real POST /api/demo-request
  const [fullName, setFullName] = useState('');
  const [galleryName, setGalleryName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [trackingCode, setTrackingCode] = useState<string | null>(null);

  const handleDemoSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    const nameCheck = validateRequiredText(fullName, 'نام و نام خانوادگی');
    if (!nameCheck.valid) next.fullName = nameCheck.error!;
    const galCheck = validateRequiredText(galleryName, 'نام گالری');
    if (!galCheck.valid) next.galleryName = galCheck.error!;
    const phoneCheck = validateIranianMobile(phone);
    if (!phoneCheck.valid) next.phone = phoneCheck.error!;
    const cityCheck = validateRequiredText(city, 'شهر');
    if (!cityCheck.valid) next.city = cityCheck.error!;

    if (Object.keys(next).length > 0) {
      setErrors(next);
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
          plan: 'pro',
          preferredTime: '۱۰ تا ۱۴',
        }),
      });
      const data = (await res.json()) as {
        trackingCode?: string;
        error?: string;
        errors?: Record<string, string>;
      };
      if (!res.ok) {
        setErrors(data.errors ?? { form: data.error ?? 'خطایی رخ داد.' });
        return;
      }
      setTrackingCode(data.trackingCode ?? 'ZM-140401');
    } catch {
      setErrors({ form: 'ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="cv-section atelier-silk-canvas">
      {/* #manage — Staff Permissions & Anti-Fraud Audit Band */}
      <section id="manage" className="scroll-mt-24 py-20 sm:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
            <div className="lg:col-span-7 space-y-3 text-center lg:text-right">
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#9b6c0e]">
                <FileWarning className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
                <span>مدیریت پرسنل و کنترل دسترسی هوشمند</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-[#052b20] leading-[1.25]">
                فروشندگان بفروشند، <span className="gold-text-gradient">تراز و امنیت در دست شما باشد</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base leading-8 text-[#465e55] text-center lg:text-right">
              هر عملیات حساس — از ابطال فاکتور تا تخفیف زیر کف اجرت — با نام کاربر و ساعت دقیق ثبت شده و همان لحظه به موبایل مدیر گالری اعلان می‌شود.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STAFF_ROLES.map(({ role, access, badge, Icon }) => (
              <div
                key={role}
                className="rounded-[26px] border border-[#e5dac2] bg-white p-6 sm:p-7 space-y-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#d9a528]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl emerald-surface text-[#f4d67c]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[#f5efe0] px-3 py-1 text-[11px] font-extrabold text-[#9b6c0e]">
                    {badge}
                  </span>
                </div>
                <h3 className="font-display text-lg font-black text-[#052b20]">{role}</h3>
                <p className="text-sm leading-7 text-[#4f665e]">{access}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #pricing — Transparent 4-Tier Pricing Section */}
      <section id="pricing" className="scroll-mt-24 atelier-pearl-canvas py-20 sm:py-24 px-4 sm:px-6 border-y border-[#e6dbc2]">
        <div className="mx-auto max-w-7xl space-y-12">
          <Reveal className="text-center max-w-2xl mx-auto space-y-4">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#9b6c0e]">
              <Sparkles className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
              <span>تعرفه‌های شفاف و بدون هزینه پنهان</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-black text-[#052b20] leading-[1.24]">
              پلن متناسب با اندازه <span className="gold-text-gradient">گالری خود</span> را انتخاب کنید
            </h2>

            {/* Billing Cycle Switch */}
            <div className="inline-flex items-center gap-1 rounded-full border border-[#dfd3b8] bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => handleBillingSwitch('annual')}
                className={cn(
                  'rounded-full px-5 py-2 text-xs sm:text-sm font-extrabold transition-all cursor-pointer',
                  billing === 'annual'
                    ? 'emerald-surface text-[#f4d67c] shadow-sm'
                    : 'text-[#3f584f] hover:text-[#052b20]'
                )}
              >
                سالانه (۲۰٪ تخفیف)
              </button>
              <button
                type="button"
                onClick={() => handleBillingSwitch('monthly')}
                className={cn(
                  'rounded-full px-5 py-2 text-xs sm:text-sm font-extrabold transition-all cursor-pointer',
                  billing === 'monthly'
                    ? 'emerald-surface text-[#f4d67c] shadow-sm'
                    : 'text-[#3f584f] hover:text-[#052b20]'
                )}
              >
                ماهانه
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {HOME_PLANS.map((plan) => {
              const price =
                plan.monthlyToman === 0
                  ? 0
                  : billing === 'annual'
                    ? Math.round(plan.monthlyToman * 0.8)
                    : plan.monthlyToman;

              return (
                <article
                  key={plan.id}
                  className={cn(
                    'flex flex-col justify-between rounded-[28px] p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-1',
                    plan.highlight
                      ? 'emerald-surface text-white border-2 border-[#e7be4d]/70 shadow-[0_30px_64px_-24px_rgba(4,33,25,0.62)]'
                      : 'bg-white text-[#052b20] border border-[#e4d9c0] shadow-[0_16px_36px_-26px_rgba(4,33,25,0.18)]'
                  )}
                >
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-black">{plan.name}</h3>
                        <p
                          className={cn(
                            'mt-1 text-xs',
                            plan.highlight ? 'text-white/70' : 'text-[#556b63]'
                          )}
                        >
                          {plan.subtitle}
                        </p>
                      </div>
                      {plan.highlight && (
                        <span className="rounded-full gold-button-surface px-2.5 py-1 text-[10px] font-black text-[#052b20] whitespace-nowrap">
                          پیشنهاد ویژه
                        </span>
                      )}
                    </div>

                    <div className="border-y border-current/10 py-4">
                      {billingUpdating && price > 0 ? (
                        <LuxurySkeleton
                          tone={plan.highlight ? 'dark' : 'light'}
                          className="h-8 w-36 rounded-xl"
                        />
                      ) : price === 0 ? (
                        <p className="font-display text-2xl font-black text-[#0b4738]">
                          رایگان
                        </p>
                      ) : (
                        <div className="flex items-baseline gap-1.5">
                          <bdi
                            dir="ltr"
                            className={cn(
                              'font-display text-2xl font-black tabular-nums',
                              plan.highlight ? 'text-[#f4d67c]' : 'text-[#052b20]'
                            )}
                          >
                            {formatToman(price)}
                          </bdi>
                          <span
                            className={cn(
                              'text-xs font-bold',
                              plan.highlight ? 'text-white/70' : 'text-[#556b63]'
                            )}
                          >
                            تومان / ماه
                          </span>
                        </div>
                      )}
                    </div>

                    <ul className="space-y-2.5 text-xs sm:text-[13px]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check
                            className={cn(
                              'mt-0.5 h-4 w-4 shrink-0',
                              plan.highlight ? 'text-[#f4d67c]' : 'text-[#0e5c47]'
                            )}
                            aria-hidden="true"
                          />
                          <span className={plan.highlight ? 'text-white/90' : 'text-[#395249]'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={plan.ctaHref}
                    className={cn(
                      'mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-xs sm:text-sm font-black transition-transform hover:-translate-y-0.5',
                      plan.highlight
                        ? 'btn-shimmer gold-button-surface text-[#052b20]'
                        : 'emerald-surface text-white'
                    )}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 font-display text-sm font-black text-[#052b20] hover:text-[#9b6c0e] transition-colors"
            >
              <span>محاسبه دقیق هزینه شعب و تجهیزات در صفحه تعرفه‌ها</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* #demo — Inline Live Demo & Consultation Form Wired to POST /api/demo-request */}
      <section id="demo" className="scroll-mt-24 py-20 sm:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-[32px] border border-[#e3d7be] bg-white p-6 sm:p-10 lg:p-12 shadow-[0_28px_64px_-34px_rgba(4,33,25,0.22)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-5 text-center lg:text-right">
              <p className="inline-flex items-center gap-2 text-xs font-extrabold text-[#9b6c0e]">
                <CalendarCheck className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
                <span>رزرو دموی اختصاصی و نصب رایگان</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-[#052b20] leading-snug">
                همین امروز زرمیداس را روی ترازو و سیستم فروشگاه خود ببینید
              </h2>
              <p className="text-sm leading-8 text-[#4f665e]">
                شماره تماس خود را ثبت کنید تا کارشناس صنف طلا ظرف ۱۵ دقیقه با شما تماس بگیرد و دسترسی ۱۴ روزه رایگان را برایتان فعال کند.
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-3 pt-1 text-sm">
                <PhoneCall className="h-5 w-5 text-[#0e5c47] shrink-0" aria-hidden="true" />
                <a
                  href="tel:02113345678"
                  className="font-display font-black text-[#052b20] hover:text-[#9b6c0e] transition-colors"
                >
                  <bdi dir="ltr" className="tabular-nums">
                    ۰۲۱-۱۳۳۴۵۶۷۸
                  </bdi>
                </a>
                <span className="text-xs text-[#697d76]">(پاسخگویی ۲۴ ساعته)</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              {trackingCode ? (
                <div
                  role="status"
                  className="rounded-3xl border border-[#cde6db] bg-[#f2f9f6] p-7 text-center space-y-4"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full emerald-surface text-[#f4d67c]">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-black text-[#052b20]">
                    درخواست دمو با موفقیت در سامانه ثبت شد
                  </h3>
                  <p className="text-sm leading-7 text-[#395249]">
                    کد پیگیری شما:{' '}
                    <strong dir="ltr" className="font-mono text-[#9b6c0e]">
                      {trackingCode}
                    </strong>
                    . کارشناس ما به‌زودی برای هماهنگی جلسه با «{galleryName}» تماس می‌گیرد.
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
                    className="inline-flex h-10 items-center rounded-full border border-[#052b20] px-6 text-xs font-bold text-[#052b20] hover:bg-white cursor-pointer"
                  >
                    ثبت درخواست جدید
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleDemoSubmit}
                  noValidate
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <div className="space-y-1.5">
                    <label htmlFor="home-demo-name" className="block text-xs font-bold text-[#294139]">
                      نام و نام خانوادگی *
                    </label>
                    <input
                      id="home-demo-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="مثال: علی کریمی"
                      className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#fbf8f0] px-3.5 text-sm text-[#052b20] focus:border-[#bd8818] focus:bg-white focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="text-xs text-[#c9413b]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="home-demo-gallery" className="block text-xs font-bold text-[#294139]">
                      نام گالری یا طلافروشی *
                    </label>
                    <input
                      id="home-demo-gallery"
                      type="text"
                      value={galleryName}
                      onChange={(e) => setGalleryName(e.target.value)}
                      placeholder="مثال: گالری طلا مهر"
                      className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#fbf8f0] px-3.5 text-sm text-[#052b20] focus:border-[#bd8818] focus:bg-white focus:outline-none"
                    />
                    {errors.galleryName && (
                      <p role="alert" className="text-xs text-[#c9413b]">
                        {errors.galleryName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="home-demo-phone" className="block text-xs font-bold text-[#294139]">
                      شماره موبایل *
                    </label>
                    <input
                      id="home-demo-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09123456789"
                      className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#fbf8f0] px-3.5 text-right text-sm tabular-nums text-[#052b20] focus:border-[#bd8818] focus:bg-white focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="text-xs text-[#c9413b]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="home-demo-city" className="block text-xs font-bold text-[#294139]">
                      شهر *
                    </label>
                    <input
                      id="home-demo-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="مثال: تهران"
                      className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#fbf8f0] px-3.5 text-sm text-[#052b20] focus:border-[#bd8818] focus:bg-white focus:outline-none"
                    />
                    {errors.city && (
                      <p role="alert" className="text-xs text-[#c9413b]">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {errors.form && (
                    <p role="alert" className="sm:col-span-2 text-xs font-bold text-[#c9413b]">
                      {errors.form}
                    </p>
                  )}

                  <div className="sm:col-span-2 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-shimmer inline-flex h-12 w-full items-center justify-center gap-2 rounded-full emerald-surface text-sm font-black text-white shadow-md transition-transform hover:-translate-y-0.5 disabled:opacity-70 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-[#f4d67c]" aria-hidden="true" />
                          <span>در حال ثبت درخواست...</span>
                        </>
                      ) : (
                        <>
                          <span>ثبت درخواست دمو و مشاوره رایگان</span>
                          <ArrowLeft className="h-4 w-4 text-[#f4d67c]" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
