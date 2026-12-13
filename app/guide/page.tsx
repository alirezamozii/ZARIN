import type { Metadata } from 'next';
import { Diamond } from 'lucide-react';
import { GuideExplorer } from '@/components/guide/GuideExplorer';

export const metadata: Metadata = {
  title: 'راهنمای محصول و آموزش کار با زرمیداس',
  description:
    'آموزش گام‌به‌گام راه‌اندازی زرمیداس، اتصال ترازوی زرگری، چاپ لیبل دم‌موشی، صدور فاکتور تعویضی و حسابداری ریالی و وزنی.',
};

export default function GuidePage() {
  return (
    <div className="atelier-silk-canvas py-12 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl space-y-10">
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-[#e5d4a6] bg-[#fffdf7] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#9b6c0e]">
            <Diamond className="h-3.5 w-3.5 text-[#bd8818]" aria-hidden="true" />
            <span>مرکز دانش و آموزش طلافروشان</span>
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-[#052b20] leading-[1.24]">
            راهنمای جامع استفاده از{' '}
            <span className="gold-text-gradient">زرمیداس</span>
          </h1>
          <p className="text-base sm:text-lg leading-8 text-[#3f584f]">
            تمامی دستورالعمل‌های راه‌اندازی، اتصال سخت‌افزارهای پیشخوان و ترفندهای حسابداری طلافروشی به زبان ساده.
          </p>
        </header>

        <GuideExplorer />
      </div>
    </div>
  );
}
