import type { Metadata } from 'next';
import { Diamond } from 'lucide-react';
import { LivePosSandbox } from '@/components/demo/LivePosSandbox';
import { DemoBookingForm } from '@/components/demo/DemoBookingForm';

export const metadata: Metadata = {
  title: 'دموی زنده و درخواست مشاوره رایگان',
  description:
    'بدون نیاز به نصب، پیشخوان فروش ۵ ثانیه‌ای زرمیداس را به‌صورت زنده امتحان کنید و برای دریافت نسخه ۱۴ روزه رایگان مشاوره رزرو نمایید.',
};

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const params = await searchParams;
  const plan =
    params.plan === 'starter' || params.plan === 'enterprise' ? params.plan : 'pro';

  return (
    <div className="atelier-silk-canvas py-12 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl space-y-12">
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-[#e5d4a6] bg-[#fffdf7] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#9b6c0e]">
            <Diamond className="h-3.5 w-3.5 text-[#bd8818]" aria-hidden="true" />
            <span>تجربه بدون واسطه پیشخوان</span>
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-black text-[#052b20] leading-[1.24]">
            پیشخوان <span className="gold-text-gradient">زرمیداس</span> را همین حالا لمس کنید
          </h1>
          <p className="text-base sm:text-lg leading-8 text-[#3f584f]">
            قطعه طلا را انتخاب کنید، وزن را از ترازو بخوانید و سرعت صدور فاکتور واقعی با محاسبه خودکار اجرت، سود و مالیات را تجربه نمایید.
          </p>
        </header>

        <LivePosSandbox />
        <DemoBookingForm defaultPlan={plan} />
      </div>
    </div>
  );
}
