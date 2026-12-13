'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Check,
  ArrowLeft,
  Sparkles,
  Scale,
  Printer,
  Building2,
} from 'lucide-react';
import {
  PRICING_TIERS,
  getEffectiveMonthlyPrice,
  calculateBundleEstimate,
  type BillingCycle,
  type PricingTier,
} from '@/lib/pricing-calc';
import { formatToman, toPersianDigits } from '@/lib/gold-math';
import { cn } from '@/lib/utils';

export function PricingExperience() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [selectedTierId, setSelectedTierId] = useState<PricingTier['id']>('pro');
  const [extraBranches, setExtraBranches] = useState<number>(0);
  const [includeScaleSetup, setIncludeScaleSetup] = useState<boolean>(true);
  const [includeLabelPrinterSetup, setIncludeLabelPrinterSetup] = useState<boolean>(false);

  const estimate = useMemo(
    () =>
      calculateBundleEstimate({
        tierId: selectedTierId,
        billingCycle,
        extraBranches,
        includeScaleSetup,
        includeLabelPrinterSetup,
      }),
    [selectedTierId, billingCycle, extraBranches, includeScaleSetup, includeLabelPrinterSetup]
  );

  return (
    <div className="space-y-14">
      {/* Billing Cycle Segmented Control */}
      <div className="flex flex-col items-center gap-3">
        <div
          role="group"
          aria-label="دوره پرداخت اشتراک"
          className="inline-flex items-center gap-1 rounded-2xl border border-[#e3d9c5] bg-white p-1.5 shadow-sm"
        >
          <button
            type="button"
            aria-pressed={billingCycle === 'monthly'}
            onClick={() => setBillingCycle('monthly')}
            className={cn(
              'rounded-xl px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap',
              billingCycle === 'monthly'
                ? 'emerald-surface text-white shadow-sm'
                : 'text-[#395249] hover:text-[#083d2f]'
            )}
          >
            پرداخت ماهانه
          </button>
          <button
            type="button"
            aria-pressed={billingCycle === 'annual'}
            onClick={() => setBillingCycle('annual')}
            className={cn(
              'rounded-xl px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap',
              billingCycle === 'annual'
                ? 'emerald-surface text-white shadow-sm'
                : 'text-[#395249] hover:text-[#083d2f]'
            )}
          >
            پرداخت سالانه (۲۰٪ تخفیف)
          </button>
        </div>
        <p className="text-xs font-medium text-[#556b63]">
          تمامی پلن‌ها شامل ۱۴ روز تست رایگان و انتقال رایگان داده‌های اولیه هستند.
        </p>
      </div>

      {/* 3 Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PRICING_TIERS.map((tier) => {
          const monthlyEffective = getEffectiveMonthlyPrice(tier.monthlyPriceToman, billingCycle);
          const isFeatured = Boolean(tier.featured);

          return (
            <article
              key={tier.id}
              data-testid={`pricing-card-${tier.id}`}
              className={cn(
                'relative flex flex-col justify-between rounded-[28px] p-7 sm:p-8 transition-all',
                isFeatured
                  ? 'emerald-surface text-white shadow-[0_24px_56px_-22px_rgba(5,41,32,0.52)] ring-2 ring-[#e7be4d]'
                  : 'border border-[#e6decb] bg-white text-[#10241d]'
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2
                    className={cn(
                      'text-xl font-black',
                      isFeatured ? 'text-white' : 'text-[#083d2f]'
                    )}
                  >
                    {tier.name}
                  </h2>
                  {tier.badgeText && (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#f3cf68]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tier.badgeText}</span>
                    </span>
                  )}
                </div>

                <p
                  className={cn(
                    'mt-2 text-xs sm:text-sm',
                    isFeatured ? 'text-white/80' : 'text-[#556b63]'
                  )}
                >
                  {tier.subtitle}
                </p>

                <div className="mt-6 border-y border-current/10 py-5">
                  <div className="flex items-baseline gap-2">
                    <span
                      data-testid={`pricing-amount-${tier.id}`}
                      className={cn(
                        'text-3xl sm:text-4xl font-black tabular-nums',
                        isFeatured ? 'text-[#f3cf68]' : 'text-[#083d2f]'
                      )}
                    >
                      {formatToman(monthlyEffective)}
                    </span>
                    <span
                      className={cn(
                        'text-xs font-bold',
                        isFeatured ? 'text-white/80' : 'text-[#556b63]'
                      )}
                    >
                      تومان / ماهانه
                    </span>
                  </div>
                  {billingCycle === 'annual' && (
                    <p
                      className={cn(
                        'mt-1.5 text-xs tabular-nums',
                        isFeatured ? 'text-[#9ef0c9]' : 'text-[#0e634d]'
                      )}
                    >
                      به‌جای {formatToman(tier.monthlyPriceToman)} تومان در پرداخت ماهانه
                    </p>
                  )}
                  <p
                    className={cn(
                      'mt-3 text-xs font-semibold',
                      isFeatured ? 'text-white/85' : 'text-[#395249]'
                    )}
                  >
                    {tier.maxUsers} · {tier.maxBranches}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm leading-6">
                      <Check
                        className={cn(
                          'mt-1 h-4 w-4 shrink-0',
                          isFeatured ? 'text-[#f3cf68]' : 'text-[#0e634d]'
                        )}
                        aria-hidden="true"
                      />
                      <span className={isFeatured ? 'text-white/90' : 'text-[#395249]'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-2.5">
                <Link
                  href={`/demo?plan=${tier.id}#booking`}
                  className={cn(
                    'inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-extrabold transition-transform hover:-translate-y-0.5',
                    isFeatured
                      ? 'gold-button-surface text-[#083d2f]'
                      : 'emerald-surface text-white'
                  )}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={cn(
                    'w-full rounded-full py-2 text-xs font-bold transition-colors cursor-pointer',
                    isFeatured
                      ? 'text-white/80 hover:text-white'
                      : 'text-[#556b63] hover:text-[#083d2f]'
                  )}
                >
                  محاسبه در برآوردگر هزینه پایین صفحه
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Bundle & Hardware Setup Estimator */}
      <section className="rounded-[28px] border border-[#e6decb] bg-white p-6 sm:p-9 shadow-[0_18px_46px_-26px_rgba(8,61,47,0.16)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl font-black text-[#083d2f]">
                برآوردگر هوشمند هزینه نرم‌افزار و راه‌اندازی پیشخوان
              </h2>
              <p className="mt-1.5 text-sm text-[#556b63]">
                پلن، تعداد شعب اضافی و خدمات نصب تجهیزات را انتخاب کنید تا هزینه شفاف دوره اول محاسبه شود.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#2f473f]">پلن انتخابی</span>
              <div className="grid grid-cols-3 gap-2">
                {PRICING_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    className={cn(
                      'rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer',
                      selectedTierId === tier.id
                        ? 'border-[#083d2f] bg-[#f2f9f6] text-[#083d2f]'
                        : 'border-[#e6decb] bg-[#faf8f3] text-[#556b63] hover:text-[#083d2f]'
                    )}
                  >
                    {tier.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#efe9dc] bg-[#faf8f3] p-4">
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5 text-[#083d2f]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-[#083d2f]">تعداد شعب اضافی</p>
                  <p className="text-xs text-[#556b63]">همگام‌سازی لحظه‌ای انبار و فروش</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="کاهش تعداد شعبه اضافی"
                  onClick={() => setExtraBranches((b) => Math.max(0, b - 1))}
                  className="h-9 w-9 rounded-lg border border-[#dfd5c0] bg-white font-black text-[#083d2f] cursor-pointer"
                >
                  -
                </button>
                <span className="w-8 text-center text-base font-black text-[#083d2f] tabular-nums">
                  {toPersianDigits(extraBranches)}
                </span>
                <button
                  type="button"
                  aria-label="افزایش تعداد شعبه اضافی"
                  onClick={() => setExtraBranches((b) => Math.min(10, b + 1))}
                  className="h-9 w-9 rounded-lg border border-[#dfd5c0] bg-white font-black text-[#083d2f] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-start gap-3 rounded-2xl border border-[#efe9dc] bg-[#faf8f3] p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeScaleSetup}
                  onChange={(e) => setIncludeScaleSetup(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#083d2f]"
                />
                <span className="text-xs sm:text-sm">
                  <span className="flex items-center gap-1.5 font-bold text-[#083d2f]">
                    <Scale className="h-4 w-4 text-[#c48e1a]" aria-hidden="true" />
                    نصب و کالیبراسیون اتصال ترازو
                  </span>
                  <span className="mt-1 block text-xs text-[#556b63] tabular-nums">
                    ۱٬۸۰۰٬۰۰۰ تومان (یک‌بار)
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-3 rounded-2xl border border-[#efe9dc] bg-[#faf8f3] p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeLabelPrinterSetup}
                  onChange={(e) => setIncludeLabelPrinterSetup(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#083d2f]"
                />
                <span className="text-xs sm:text-sm">
                  <span className="flex items-center gap-1.5 font-bold text-[#083d2f]">
                    <Printer className="h-4 w-4 text-[#c48e1a]" aria-hidden="true" />
                    طراحی قالب لیبل و تنظیم پرینتر
                  </span>
                  <span className="mt-1 block text-xs text-[#556b63] tabular-nums">
                    ۱٬۴۵۰٬۰۰۰ تومان (یک‌بار)
                  </span>
                </span>
              </label>
            </div>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-5 rounded-3xl emerald-surface p-6 text-white space-y-5">
            <h3 className="text-base font-black text-[#f3cf68]">
              خلاصه برآورد ({billingCycle === 'annual' ? 'دوره یک‌ساله' : 'دوره یک‌ماهه'})
            </h3>
            <div className="space-y-3 text-sm border-b border-white/15 pb-4">
              <div className="flex items-center justify-between">
                <span className="text-white/80">اشتراک نرم‌افزار</span>
                <span className="font-bold tabular-nums">
                  {formatToman(estimate.softwareTotalToman)} تومان
                </span>
              </div>
              {estimate.extraBranchesCostToman > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-white/80">شعب اضافی</span>
                  <span className="font-bold tabular-nums">
                    {formatToman(estimate.extraBranchesCostToman)} تومان
                  </span>
                </div>
              )}
              {estimate.hardwareOneTimeToman > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-white/80">راه‌اندازی سخت‌افزار (یک‌بار)</span>
                  <span className="font-bold tabular-nums">
                    {formatToman(estimate.hardwareOneTimeToman)} تومان
                  </span>
                </div>
              )}
              {estimate.annualSavingsToman > 0 && (
                <div className="flex items-center justify-between text-[#9ef0c9]">
                  <span>صرفه‌جویی تخفیف سالانه</span>
                  <span className="font-extrabold tabular-nums">
                    {formatToman(estimate.annualSavingsToman)} تومان
                  </span>
                </div>
              )}
            </div>

            <div>
              <p className="text-xs text-white/75">مجموع کل برآوردی</p>
              <p className="mt-1 text-2xl sm:text-3xl font-black text-[#f3cf68] tabular-nums">
                {formatToman(estimate.grandTotalFirstPeriodToman)}{' '}
                <span className="text-xs font-bold text-white">تومان</span>
              </p>
            </div>

            <Link
              href={`/demo?plan=${selectedTierId}#booking`}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full gold-button-surface text-sm font-extrabold text-[#083d2f]"
            >
              <span>دریافت پیش‌فاکتور رسمی و دمو</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
