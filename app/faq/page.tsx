import type { Metadata } from 'next';
import { Diamond } from 'lucide-react';
import { FaqCenter } from '@/components/faq/FaqCenter';
import { FAQ_ITEMS } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'سوالات متداول نرم‌افزار طلافروشی زرمیداس',
  description:
    'پاسخ کامل به تمام پرسش‌های طلافروشان درباره انتقال داده، اتصال ترازو و چاپگر لیبل، سامانه مودیان، کارکرد آفلاین و تعرفه‌های زرمیداس.',
};

const fullFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fullFaqSchema) }}
      />
      <div className="mx-auto max-w-4xl space-y-10">
        <header className="text-center space-y-4">
          <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#9d6f0d]">
            <Diamond className="h-4 w-4 text-[#c48e1a]" aria-hidden="true" />
            <span>پاسخگویی شفاف</span>
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-[#083d2f]">
            سوالات متداول <span className="gold-text-gradient">زرمیداس</span>
          </h1>
          <p className="text-base leading-8 text-[#465e55]">
            هر آنچه پیش از انتخاب نرم‌افزار مدیریت طلافروشی باید بدانید.
          </p>
        </header>

        <FaqCenter />
      </div>
    </div>
  );
}
