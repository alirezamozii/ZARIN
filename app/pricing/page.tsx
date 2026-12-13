import type { Metadata } from 'next';
import { Diamond } from 'lucide-react';
import { PricingExperience } from '@/components/pricing/PricingExperience';

export const metadata: Metadata = {
  title: 'قیمت‌گذاری و تعرفه‌های زرمیداس',
  description:
    'تعرفه‌های شفاف اشتراک نرم‌افزار مدیریت طلافروشی زرمیداس برای گالری‌های تک‌شعبه، حرفه‌ای و مجموعه‌های چندشعبه با ۱۴ روز تست رایگان و ۲۰٪ تخفیف سالانه.',
};

export default function PricingPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl space-y-10">
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#9d6f0d]">
            <Diamond className="h-4 w-4 text-[#c48e1a]" aria-hidden="true" />
            <span>تعرفه‌های شفاف بدون هزینه پنهان</span>
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-[#083d2f] leading-[1.28]">
            سرمایه‌گذاری هوشمند برای{' '}
            <span className="gold-text-gradient">رشد گالری طلا</span>
          </h1>
          <p className="text-base sm:text-lg leading-8 text-[#465e55]">
            متناسب با ابعاد فروشگاه خود بهترین پلن را انتخاب کنید؛ در هر زمان امکان ارتقا با حفظ کامل اطلاعات وجود دارد.
          </p>
        </header>

        <PricingExperience />
      </div>
    </div>
  );
}
