'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  X,
  ArrowLeft,
  Diamond,
  Crown,
  ShieldCheck,
  ReceiptText,
  Package,
  BarChart3,
  Users,
  Cpu,
  Coins,
  Headphones,
} from 'lucide-react';
import { Reveal } from '@/components/motion/MotionProvider';
import { COMPARISON_ROWS } from '@/lib/site-data';
import { cn } from '@/lib/utils';

const ICON_MAP = {
  receipt: ReceiptText,
  package: Package,
  chart: BarChart3,
  users: Users,
  cpu: Cpu,
  coins: Coins,
  headphones: Headphones,
};

export function ComparisonSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="cv-section relative atelier-silk-canvas py-20 sm:py-28 px-4 sm:px-6 overflow-x-clip">
      <div className="relative z-10 mx-auto max-w-7xl space-y-12 sm:space-y-16">
        {/* Top Header Split with Authentic Obsidian Tablet Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          <Reveal x={18} y={0} className="lg:col-span-6 space-y-5 text-center lg:text-right">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#9b6c0e]">
              <Diamond className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
              <span>چرا بیش از ۱٬۲۰۰ گالری زرمیداس را انتخاب کرده‌اند؟</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-black leading-[1.24] text-[#042119]">
              زرمیداس، راه حلی کامل برای تمام نیازهای طلافروشان
            </h2>
            <p className="text-base leading-8 text-[#3f584f]">
              در حالی که نرم‌افزارهای قدیمی فقط بخشی از کار شما را با رابط‌های پیچیده پوشش می‌دهند، زرمیداس یک پلتفرم یکپارچه از ویترین و ترازو تا حسابداری وزنی و باشگاه مشتریان است.
            </p>
          </Reveal>

          {/* Authentic Crisp Tablet Preview Card (Zero Garbled Text) */}
          <Reveal x={-18} y={0} delay={0.08} className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              <div className="rounded-[26px] border border-[#d6c9aa] bg-[#0b1b16] p-3 shadow-[0_28px_60px_-26px_rgba(4,33,25,0.45)]">
                <div className="rounded-[18px] bg-[#fcfbf7] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
                  <div className="sm:col-span-4 rounded-xl emerald-surface p-3.5 text-white space-y-2.5 text-[11px]">
                    <p className="font-display font-extrabold text-[#f4d67c] pb-2 border-b border-white/10">
                      پنل زرمیداس
                    </p>
                    <p className="rounded-lg bg-white/15 px-2.5 py-1.5 font-bold">داشبورد</p>
                    <p className="px-2.5 py-0.5 text-white/75">فروش و فاکتور</p>
                    <p className="px-2.5 py-0.5 text-white/75">موجودی ویترین</p>
                    <p className="px-2.5 py-0.5 text-white/75">حسابداری وزنی</p>
                  </div>
                  <div className="sm:col-span-8 space-y-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-[#e6decb] bg-white p-3">
                        <p className="text-[10px] text-[#556b63]">فروش ماه جاری</p>
                        <p className="mt-1 font-display text-xs sm:text-sm font-black text-[#042119] tabular-nums">
                          ۴٫۸۲ میلیارد ت
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#e6decb] bg-white p-3">
                        <p className="text-[10px] text-[#556b63]">تراز وزنی کل</p>
                        <p className="mt-1 font-display text-xs sm:text-sm font-black text-[#0b4738] tabular-nums">
                          ۱٬۵۲۳ گرم
                        </p>
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#e6decb] bg-white p-3.5 flex items-center justify-between">
                      <div>
                        <p className="font-display text-xs font-extrabold text-[#042119]">
                          میانگین زمان ثبت فاکتور
                        </p>
                        <p className="text-[11px] text-[#556b63]">با اتصال ترازو و بارکدخوان</p>
                      </div>
                      <span className="font-display text-xl font-black gold-text-gradient tabular-nums">
                        ۴٫۸ ثانیه
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sculpted Gold Crown Seal */}
              <div
                className="hidden sm:flex absolute -top-4 -left-4 h-12 w-12 items-center justify-center rounded-2xl gold-button-surface text-[#042119] shadow-lg border-2 border-[#fcfbf7]"
                aria-hidden="true"
              >
                <Crown className="h-5 w-5" />
              </div>
              <div
                className="hidden sm:flex absolute -bottom-4 -right-4 h-12 w-12 items-center justify-center rounded-2xl emerald-surface text-[#f4d67c] shadow-lg border-2 border-[#e7be4d]"
                aria-hidden="true"
              >
                <ShieldCheck className="h-5 w-5" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Desktop Elevated Royal Pedestal Comparison Matrix */}
        <Reveal delay={0.05} className="hidden md:block">
          <div className="grid grid-cols-12 items-stretch pt-4 pb-4">
            {/* Right Column: Capabilities */}
            <div className="col-span-5 rounded-r-[28px] border border-l-0 border-[#e2d8c2] bg-white overflow-hidden shadow-[0_18px_40px_-28px_rgba(4,33,25,0.16)] flex flex-col">
              <div className="px-7 py-6 bg-[#f8f3e6] border-b border-[#e8dfc8]">
                <p className="font-display text-lg font-black text-[#042119]">
                  ویژگی‌ها و امکانات کلیدی
                </p>
                <p className="mt-1 text-xs text-[#556b63]">معیارهای حیاتی مدیریت طلافروشی مدرن</p>
              </div>
              <div className="divide-y divide-[#efe8d7] flex-1">
                {COMPARISON_ROWS.map((row, idx) => {
                  const Icon = ICON_MAP[row.icon];
                  const isActive = hoveredIdx === idx;
                  return (
                    <div
                      key={row.feature}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      className={cn(
                        'flex items-center gap-3.5 px-7 h-[72px] transition-colors',
                        isActive ? 'bg-[#faf6eb]' : 'bg-white'
                      )}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f2f8f5] text-[#042119] border border-[#dcece4]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold text-[#042119]">
                        {row.feature}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Center Column: Elevated Deep Royal Obsidian-Emerald Zarmidas Pedestal */}
            <div className="col-span-4 relative z-10 -my-4 rounded-[30px] emerald-surface border-2 border-[#e7be4d]/65 overflow-hidden shadow-[0_32px_68px_-22px_rgba(4,33,25,0.62)] flex flex-col">
              <div
                className="h-1.5 w-full gold-button-surface"
                aria-hidden="true"
              />
              <div className="px-6 py-6 text-center border-b border-white/12">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#f4d67c] mb-1">
                  <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>انتخاب استاندارد طلا و جواهر</span>
                </div>
                <p className="font-display text-2xl font-black text-white">زرمیداس</p>
                <p className="mt-0.5 text-xs text-white/70">راهکاری کامل، سریع و یکپارچه</p>
              </div>
              <div className="divide-y divide-white/10 flex-1">
                {COMPARISON_ROWS.map((row, idx) => {
                  const isActive = hoveredIdx === idx;
                  return (
                    <div
                      key={row.feature}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      className={cn(
                        'flex items-center justify-center gap-2.5 px-5 h-[72px] transition-colors text-center',
                        isActive ? 'bg-white/[0.08]' : 'bg-transparent'
                      )}
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full gold-button-surface text-[#042119]">
                        <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-bold text-white/95 leading-5">
                        {row.zarmidasNote}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Left Column: Legacy Software */}
            <div className="col-span-3 rounded-l-[28px] border border-r-0 border-[#e2d8c2] bg-white overflow-hidden shadow-[0_18px_40px_-28px_rgba(4,33,25,0.16)] flex flex-col">
              <div className="px-6 py-6 text-center bg-[#f4f1ea] border-b border-[#e8dfc8]">
                <p className="font-display text-lg font-extrabold text-[#4f665e]">
                  سایر نرم‌افزارها
                </p>
                <p className="mt-1 text-xs text-[#778b84]">راهکارهای محدود و ناقص</p>
              </div>
              <div className="divide-y divide-[#efe8d7] flex-1">
                {COMPARISON_ROWS.map((row, idx) => {
                  const isActive = hoveredIdx === idx;
                  return (
                    <div
                      key={row.feature}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      className={cn(
                        'flex items-center justify-center gap-2 px-4 h-[72px] transition-colors text-center',
                        isActive ? 'bg-[#faf6eb]' : 'bg-white'
                      )}
                    >
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fceaea] text-[#b93232]">
                        <X className="h-3 w-3 stroke-[2.8]" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium text-[#6c7d76]">
                        {row.othersNote}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mobile Native Comparison Cards (Zero Awkward Horizontal Scroll) */}
        <Reveal delay={0.05} className="md:hidden space-y-3.5">
          {COMPARISON_ROWS.map((row) => {
            const Icon = ICON_MAP[row.icon];
            return (
              <div
                key={row.feature}
                className="rounded-2xl border border-[#e2d8c2] bg-white p-4 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f2f8f5] text-[#042119]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="font-display text-sm font-extrabold text-[#042119]">
                    {row.feature}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <div className="flex items-center gap-2.5 rounded-xl emerald-surface px-3.5 py-2.5 text-white text-xs">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full gold-button-surface text-[#042119]">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span className="font-bold">زرمیداس: {row.zarmidasNote}</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl bg-[#f7f4ec] border border-[#eae2d0] px-3.5 py-2 text-xs text-[#6c7d76]">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fceaea] text-[#b93232]">
                      <X className="h-3 w-3 stroke-[2.8]" aria-hidden="true" />
                    </span>
                    <span>سایر نرم‌افزارها: {row.othersNote}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>

        {/* Bottom Champagne-Gold Conversion Ribbon */}
        <Reveal delay={0.07}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 rounded-[26px] border border-[#e3d2a6] bg-gradient-to-l from-[#faf1d9] via-[#fcfbf7] to-[#f8eccb] px-6 py-6 sm:px-9 shadow-[0_18px_40px_-28px_rgba(189,136,24,0.38)]">
            <div className="text-center sm:text-right">
              <p className="font-display text-lg sm:text-xl font-black text-[#042119]">
                همه چیز، در یک پلتفرم قدرتمند و حرفه‌ای
              </p>
              <p className="mt-1 text-sm text-[#4f665e]">
                با زرمیداس، مدیریت گالری طلا و جواهر خود را یک سطح بالاتر از رقبا ببرید.
              </p>
            </div>
            <Link
              href="/features"
              className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full emerald-surface px-7 text-sm font-bold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <span>مشاهده تمامی امکانات</span>
              <ArrowLeft
                className="h-4 w-4 text-[#f4d67c] transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
