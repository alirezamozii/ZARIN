'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Star,
  CheckCircle2,
  XCircle,
  ChevronsLeftRight,
  TrendingUp,
  Zap,
  ShieldCheck,
  Diamond,
  Crown,
  Sparkles,
  Award,
  Mountain,
  CircleDot,
  RefreshCw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { MaskedLine, Reveal } from '@/components/motion/MotionProvider';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { GoldRateTickerSkeleton } from '@/components/ui/LuxurySkeleton';
import { calculateGoldInvoice, formatToman, toPersianDigits } from '@/lib/gold-math';
import { PARTNER_GALLERIES } from '@/lib/site-data';
import { cn } from '@/lib/utils';
import heroBeforeImg from '@/src/assets/images/hero_before_ledgers_1797101680194.jpg';
import heroAfterImg from '@/src/assets/images/hero_after_counter_1797101681497.jpg';
import jewelryShowcaseImg from '@/src/assets/images/jewelry_showcase_gold_1797101680979.jpg';

interface GoldRateData {
  gold18kToman: number;
  gold24kToman: number;
  mesghalToman: number;
  emamiCoinToman: number;
  changePercent18k: number;
  updatedTimeFa: string;
  source: string;
}

const BEFORE_PAINS = [
  'دفتر و کاغذبازی زیاد',
  'مدیریت دستی و زمان‌بر',
  'خطاهای انسانی در محاسبه',
  'گزارش‌گیری دشوار',
];

const AFTER_GAINS = [
  'مدیریت هوشمند',
  'گزارش‌های دقیق',
  'فروش سریع‌تر',
  'دقت و امنیت بالا',
];

const MOTIF_ICONS = {
  diamond: Diamond,
  peak: Mountain,
  crown: Crown,
  spark: Sparkles,
  shield: Award,
  ring: CircleDot,
};

export function HeroSection() {
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [dragging, setDragging] = useState(false);
  const [rates, setRates] = useState<GoldRateData | null>(null);
  const [ratesLoading, setRatesLoading] = useState(true);
  const sliderRef = useRef<HTMLDivElement>(null);

  const fetchRates = useCallback(async () => {
    try {
      const res = await fetch('/api/gold-rate', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as GoldRateData;
      setRates(data);
    } catch {
      // keep fallback numbers smoothly
    } finally {
      setRatesLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function loadInitial() {
      try {
        const res = await fetch('/api/gold-rate', { cache: 'no-store' });
        if (!res.ok || !active) return;
        const data = (await res.json()) as GoldRateData;
        if (active) setRates(data);
      } catch {
        // keep fallback numbers smoothly
      } finally {
        if (active) setRatesLoading(false);
      }
    }
    void loadInitial();
    const interval = window.setInterval(() => {
      void loadInitial();
    }, 45_000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = sliderRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(100, Math.max(0, Math.round(raw)));
    setSplitPercent(clamped);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  const live18k = rates?.gold18kToman ?? 5_184_000;
  const sampleInvoice = calculateGoldInvoice({
    weightGrams: 3.75,
    karat: 18,
    goldRate18kToman: live18k,
    ojratType: 'percent',
    ojratValue: 18,
    profitPercent: 7,
    vatPercent: 9,
  });

  const marqueeItems = [...PARTNER_GALLERIES, ...PARTNER_GALLERIES];

  return (
    <section className="relative overflow-x-clip atelier-silk-canvas pt-6 sm:pt-10 lg:pt-12 pb-16 sm:pb-24">
      {/* Subtle architectural top horizon hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#d9a528]/35 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Live Gold Market Feed Strip (Wired to /api/gold-rate with Pearl-Gold Shimmer Skeleton) */}
        <div className="mb-7 sm:mb-9">
          {ratesLoading ? (
            <GoldRateTickerSkeleton />
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e4d8bc] bg-[#fffdf8] px-4 py-2.5 shadow-xs text-xs">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="inline-flex items-center gap-1.5 font-display font-black text-[#052b20]">
                  <TrendingUp className="h-3.5 w-3.5 text-[#bd8818]" aria-hidden="true" />
                  <span>نرخ لحظه‌ای بازار</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#364f46]">
                  <span>گرم ۱۸ عیار:</span>
                  <strong className="font-display font-black text-[#052b20] tabular-nums">
                    <bdi dir="ltr">{formatToman(live18k)}</bdi>
                  </strong>
                  <span className="text-[11px] text-[#556b63]">تومان</span>
                </span>
                <span className="hidden md:inline-flex items-center gap-1.5 text-[#364f46]">
                  <span>مثقال طلا:</span>
                  <strong className="font-display font-black text-[#052b20] tabular-nums">
                    <bdi dir="ltr">{formatToman(rates?.mesghalToman ?? 22_450_000)}</bdi>
                  </strong>
                </span>
                <span className="hidden lg:inline-flex items-center gap-1.5 text-[#364f46]">
                  <span>سکه امامی:</span>
                  <strong className="font-display font-black text-[#052b20] tabular-nums">
                    <bdi dir="ltr">{formatToman(rates?.emamiCoinToman ?? 58_450_000)}</bdi>
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-[11px] text-[#556b63]">
                <span className="font-bold text-[#0e5c47] tabular-nums">
                  <bdi dir="ltr">+{toPersianDigits(rates?.changePercent18k ?? 0.42)}%</bdi>
                </span>
                <span aria-hidden="true" className="h-3 w-px bg-[#dfd4bc]" />
                <span>بروزرسانی {rates?.updatedTimeFa ?? 'لحظه‌ای'}</span>
                <button
                  type="button"
                  onClick={fetchRates}
                  aria-label="بروزرسانی نرخ لحظه‌ای طلا"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#052b20] hover:bg-[#f2ebdc] transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Right Column: Monumental Persian Display Headline & Shimmer CTAs */}
          <div className="lg:col-span-5 text-center lg:text-right space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#e5d4a6] bg-[#fffdf7]/90 px-3.5 py-1.5 text-xs font-extrabold text-[#9b6c0e] shadow-xs"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#d9a528]" aria-hidden="true" />
              <span>نسل جدید سیستم مدیریت و حسابداری طلافروشی</span>
            </motion.div>

            <h1 className="font-display text-[2.25rem] sm:text-[3.3rem] lg:text-[3.75rem] font-black leading-[1.2] tracking-[-0.015em] text-[#052b20]">
              <MaskedLine delay={0.04}>هر فروش را در ۵ ثانیه ببندید؛</MaskedLine>
              <span className="relative inline-block mt-1">
                <MaskedLine delay={0.14} className="gold-text-gradient pb-1.5">
                  گرم به گرم
                </MaskedLine>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.72, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'right' }}
                  className="block h-[5px] w-full rounded-full bg-gradient-to-l from-[#e7be4d] via-[#f6dc8d] to-transparent"
                />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-[1.06rem] leading-8 text-[#364f46] max-w-xl mx-auto lg:mx-0"
            >
              با زرمیداس، مدیریت هوشمند طلافروشی را تجربه کنید؛ از خوانش مستقیم ترازو و صدور فاکتور رسمی تا تحلیل سود واقعی و حسابداری دوگانه ریالی و وزنی در یک پلتفرم یکپارچه.
            </motion.p>

            {/* Mobile-Safe Stacked / Desktop Inline Luminous CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1"
            >
              <Link
                href="/auth"
                className="btn-shimmer group inline-flex h-13 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full emerald-surface px-8 text-sm sm:text-base font-extrabold text-white ring-1 ring-inset ring-[#e7be4d]/50 shadow-[0_18px_38px_-12px_rgba(4,33,25,0.62)] transition-all duration-200 hover:-translate-y-0.5 hover:ring-[#f4d67c] active:scale-[0.98] whitespace-nowrap"
              >
                <span>شروع ۱۴ روز رایگان</span>
                <ArrowLeft
                  className="h-5 w-5 text-[#f4d67c] transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/demo"
                className="inline-flex h-13 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#d6c8a6] bg-white/92 px-7 text-sm sm:text-base font-extrabold text-[#052b20] shadow-[0_10px_24px_-16px_rgba(4,33,25,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#bd8818] hover:bg-[#fffdf6] active:scale-[0.98] whitespace-nowrap"
              >
                <span>تجربه دموی زنده</span>
              </Link>
            </motion.div>

            {/* Open Hairline-Divided Trust Proof Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2 text-xs sm:text-sm"
            >
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5 text-[#e4ab1d]" aria-label="امتیاز ۴٫۹ از ۵">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <bdi dir="ltr" className="font-display font-black text-[#052b20] tabular-nums">
                  ۴٫۹
                </bdi>
              </div>
              <span aria-hidden="true" className="h-4 w-px bg-[#d9ceb5]" />
              <p className="font-bold text-[#294139]">
                مورد اعتماد بیش از{' '}
                <bdi dir="ltr" className="inline-block font-black text-[#052b20] tabular-nums">
                  ۵,۲۴۰
                </bdi>{' '}
                طلافروش در سراسر کشور
              </p>
            </motion.div>
          </div>

          {/* Left Column: Full-Range 0%–100% Illuminated Before / After Comparison Stage */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="relative rounded-[28px] sm:rounded-[30px] border border-[#dfd2b4] bg-[#fffdf8] p-2 sm:p-3 shadow-[0_24px_48px_-24px_rgba(4,33,25,0.24)]">
              <div
                ref={sliderRef}
                dir="ltr"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                data-testid="hero-before-after-slider"
                className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-[20px] sm:rounded-[22px] bg-[#042119] touch-none cursor-ew-resize"
              >
                {/* RIGHT LAYER (After Zarmidas — full base) */}
                <div className="absolute inset-0">
                  <Image
                    src={heroAfterImg}
                    alt="پیشخوان مدرن و منظم طلافروشی پس از استفاده از نرم‌افزار زرمیداس"
                    fill
                    priority
                    quality={78}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#042119]/75 via-[#042119]/15 to-transparent"
                  />

                  {/* Crisp Live Zarmidas Counter Invoice Overlay */}
                  <div
                    dir="rtl"
                    style={{ opacity: splitPercent <= 74 ? 1 : 0 }}
                    className="hidden sm:block absolute top-14 right-5 w-[252px] rounded-2xl border border-[#e7be4d]/65 bg-[#fffdf8]/95 p-3.5 shadow-[0_16px_32px_-12px_rgba(4,33,25,0.48)] transition-opacity duration-150"
                  >
                    <div className="flex items-center justify-between border-b border-[#efe9dc] pb-2">
                      <span className="text-[11px] font-black text-[#052b20]">
                        صدور فاکتور ۵ ثانیه‌ای
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#bd8818]">
                        ZM-2088
                      </span>
                    </div>
                    <div className="mt-2.5 space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between text-[#314a41]">
                        <span>وزن ترازو (۱۸ عیار)</span>
                        <span className="font-extrabold tabular-nums text-[#052b20]">
                          <bdi dir="ltr">۳٫۷۵۰</bdi> گرم
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[#314a41]">
                        <span>نرخ لحظه‌ای گرم</span>
                        <bdi dir="ltr" className="font-extrabold tabular-nums text-[#052b20]">
                          {formatToman(live18k)}
                        </bdi>
                      </div>
                      <div className="mt-2 flex items-center justify-between rounded-xl bg-[#f1f8f5] px-2.5 py-1.5 font-black text-[#052b20]">
                        <span>مبلغ خالص</span>
                        <span className="tabular-nums text-[#0b4738]">
                          <bdi dir="ltr">{formatToman(sampleInvoice.netPayable)}</bdi> ت
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Top Badge: بعد از زرمیداس */}
                  <div
                    dir="rtl"
                    style={{ opacity: splitPercent <= 84 ? 1 : 0 }}
                    className="absolute top-3 right-3 sm:top-3.5 sm:right-4 rounded-full emerald-surface border border-[#e7be4d]/50 px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-extrabold text-white shadow-md transition-opacity duration-150"
                  >
                    بعد از زرمیداس
                  </div>

                  {/* Bottom Gains Callouts (Desktop) */}
                  <div
                    dir="rtl"
                    style={{ opacity: splitPercent <= 68 ? 1 : 0 }}
                    className="hidden sm:flex absolute bottom-3.5 right-4 flex-col gap-1.5 transition-opacity duration-150"
                  >
                    {AFTER_GAINS.map((label) => (
                      <div
                        key={label}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-[#052b20] shadow-sm"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#0e5c47] shrink-0" aria-hidden="true" />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* LEFT LAYER (Before Zarmidas — clipped cleanly 0% to 100%) */}
                <div
                  className="absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                >
                  <Image
                    src={heroBeforeImg}
                    alt="دفتر و کاغذبازی سنتی پیش از استفاده از نرم‌افزار طلافروشی زرمیداس"
                    fill
                    priority
                    quality={78}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111413]/72 via-[#1a1c19]/22 to-[#141716]/24"
                  />

                  <div
                    dir="rtl"
                    style={{ opacity: splitPercent >= 16 ? 1 : 0 }}
                    className="absolute top-3 left-3 sm:top-3.5 sm:left-4 rounded-full bg-[#1a1f1d]/92 border border-white/15 px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-bold text-white shadow-md transition-opacity duration-150"
                  >
                    قبل از زرمیداس
                  </div>

                  <div
                    dir="rtl"
                    style={{ opacity: splitPercent >= 32 ? 1 : 0 }}
                    className="hidden sm:flex absolute bottom-3.5 left-4 flex-col gap-1.5 transition-opacity duration-150"
                  >
                    {BEFORE_PAINS.map((label) => (
                      <div
                        key={label}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#252a28] shadow-sm"
                      >
                        <XCircle className="h-3.5 w-3.5 text-[#c9413b] shrink-0" aria-hidden="true" />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Full-Range Draggable Metallic Gold Handle (0% to 100%) */}
                <div
                  aria-hidden="true"
                  style={{ left: `${splitPercent}%` }}
                  className="pointer-events-none absolute inset-y-0 -translate-x-1/2 flex flex-col items-center justify-center"
                >
                  <div className="h-full w-[2.5px] bg-gradient-to-b from-[#fae7a4] via-[#d9a528] to-[#fae7a4] shadow-[0_0_20px_rgba(236,194,78,0.9)]" />
                  <div className="absolute flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-white gold-button-surface text-[#052b20] shadow-[0_10px_26px_rgba(0,0,0,0.38)]">
                    <ChevronsLeftRight className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                  </div>
                </div>
              </div>

              {/* Mobile Clean Comparison Legend */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
                <div className="rounded-xl border border-[#d6ebe2] bg-[#f2f8f5] p-2.5 space-y-1">
                  <p className="text-[11px] font-extrabold text-[#052b20]">بعد از زرمیداس</p>
                  {AFTER_GAINS.slice(0, 2).map((item) => (
                    <p key={item} className="flex items-center gap-1 text-[11px] font-medium text-[#294139]">
                      <CheckCircle2 className="h-3 w-3 text-[#0e5c47] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
                <div className="rounded-xl border border-[#e6decb] bg-white p-2.5 space-y-1">
                  <p className="text-[11px] font-extrabold text-[#333]">قبل از زرمیداس</p>
                  {BEFORE_PAINS.slice(0, 2).map((item) => (
                    <p key={item} className="flex items-center gap-1 text-[11px] font-medium text-[#555]">
                      <XCircle className="h-3 w-3 text-[#c9413b] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
              </div>

              {/* Mobile-Safe 3-Column Quick Presets + Range Slider */}
              <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-1 sm:px-2 pb-0.5">
                <div
                  className="grid grid-cols-3 sm:flex items-center gap-1.5 w-full sm:w-auto"
                  role="group"
                  aria-label="حالت‌های سریع مقایسه"
                >
                  {[
                    { label: 'بعد از زرمیداس', value: 0 },
                    { label: 'مقایسه ۵۰/۵۰', value: 50 },
                    { label: 'قبل از زرمیداس', value: 100 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setSplitPercent(preset.value)}
                      className={cn(
                        'rounded-full px-2 sm:px-3 py-1.5 sm:py-1 text-[10.5px] sm:text-[11px] font-bold transition-all duration-150 cursor-pointer whitespace-nowrap text-center',
                        splitPercent === preset.value
                          ? 'emerald-surface text-[#f4d67c] shadow-sm'
                          : 'bg-white border border-[#e3d9c3] text-[#364f46] hover:border-[#bd8818]'
                      )}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <label className="hidden sm:flex items-center gap-2 shrink-0 text-xs text-[#4f665e]">
                  <span className="sr-only">نسبت مقایسه قبل و بعد از زرمیداس</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={splitPercent}
                    aria-label="نسبت مقایسه قبل و بعد از زرمیداس"
                    onChange={(e) => setSplitPercent(Number(e.target.value))}
                    className="h-1.5 w-28 accent-[#052b20] cursor-pointer"
                  />
                </label>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Seamless GPU Infinite Partner Gallery Marquee */}
        <Reveal delay={0.08} className="mt-14 sm:mt-16">
          <div className="marquee-shell overflow-hidden rounded-[24px] md:rounded-full border border-[#e4d8bc] bg-[#fffdf8] py-3.5 px-5 sm:px-7 shadow-xs flex flex-col md:flex-row items-center gap-3 md:gap-4">
            <div className="flex items-center gap-2 shrink-0 md:border-l md:border-[#e6decb] md:pl-6">
              <Diamond className="h-3.5 w-3.5 text-[#bd8818]" aria-hidden="true" />
              <p className="text-xs font-extrabold text-[#052b20] whitespace-nowrap">
                گالری‌هایی که زرمیداس را انتخاب کرده‌اند
              </p>
            </div>

            <div className="relative flex-1 overflow-hidden w-full">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#fffdf8] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#fffdf8] to-transparent"
              />
              <div className="animate-zarmidas-marquee items-center gap-10">
                {marqueeItems.map((gallery, idx) => {
                  const Motif = MOTIF_ICONS[gallery.motif];
                  return (
                    <div
                      key={`${gallery.name}-${idx}`}
                      className="flex items-center gap-2.5 shrink-0 px-2"
                    >
                      <Motif className="h-4 w-4 text-[#bd8818] shrink-0" aria-hidden="true" />
                      <div className="leading-tight">
                        <p className="text-xs sm:text-sm font-extrabold text-[#052b20] whitespace-nowrap">
                          {gallery.name}
                        </p>
                        {gallery.latinName && (
                          <p className="font-latin text-[9px] tracking-[0.14em] text-[#778b84] uppercase">
                            {gallery.latinName}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Sub-Hero Spotlight Value Band */}
        <Reveal delay={0.12} className="mt-12 sm:mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 rounded-[28px] sm:rounded-[32px] border border-[#e4d8bc] bg-[#fffdf8] p-5 sm:p-9 lg:p-10 shadow-[0_18px_40px_-28px_rgba(4,33,25,0.2)]">
            {/* Right Studio Jewelry Showcase */}
            <div className="lg:col-span-4 relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[#e3d7be] bg-[#f5f1e6]">
              <Image
                src={jewelryShowcaseImg}
                alt="ویترین لوکس طلا و جواهر مجهز به سیستم فروش زرمیداس"
                fill
                quality={78}
                sizes="(min-width: 1024px) 30vw, 100vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            {/* Left Headline + 3 Interactive Spotlight Pillars */}
            <div className="lg:col-span-8 space-y-6 text-center lg:text-right">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-black text-[#052b20] leading-[1.35]">
                  مشتری شما مقابل شماست،{' '}
                  <span className="gold-text-gradient">فروش معطل شما نمی‌ماند</span>
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#4f665e] leading-7">
                  وزن مستقیماً از ترازو خوانده می‌شود و نرخ لحظه‌ای به‌صورت آنی روی فاکتور می‌نشیند؛ سرعت و دقتی در شأن گالری شما.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    title: 'افزایش فروش',
                    desc: 'ثبت سریع‌تر مشتری و کاهش انتظار در شلوغی آخر هفته',
                    Icon: TrendingUp,
                  },
                  {
                    title: 'سرعت بی‌نظیر',
                    desc: 'عملکرد آنی روی مرورگر حتی در حالت قطع اینترنت',
                    Icon: Zap,
                  },
                  {
                    title: 'امنیت کامل',
                    desc: 'حفاظت رمزنگاری‌شده از موجودی و سوابق مالی گالری',
                    Icon: ShieldCheck,
                  },
                ].map(({ title, desc, Icon }) => (
                  <SpotlightCard
                    key={title}
                    className="rounded-2xl border border-[#e8dec7] bg-[#fbf8f0] p-5 text-right transition-all duration-200 hover:-translate-y-1 hover:border-[#d9a528] hover:shadow-md"
                  >
                    <div className="relative z-10">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl emerald-surface text-[#f4d67c] shadow-xs">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-3.5 font-display text-sm font-black text-[#052b20]">
                        {title}
                      </p>
                      <p className="mt-1.5 text-xs leading-6 text-[#4f665e]">{desc}</p>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
