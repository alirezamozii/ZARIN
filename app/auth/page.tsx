import type { Metadata } from 'next';
import { AuthPortal } from '@/components/auth/AuthPortal';

export const metadata: Metadata = {
  title: 'ورود و ثبت‌نام پنل زرمیداس',
  description:
    'ورود به پنل هوشمند مدیریت طلافروشی زرمیداس، ورود سریع پیامکی یا ثبت‌نام حقیقی و حقوقی با کد ملی و ۱۴ روز تست رایگان.',
};

export default async function AuthPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; plan?: string }>;
}) {
  const params = await searchParams;
  const initialMode = params.mode === 'register' || params.plan ? 'register' : 'login';

  return (
    <div className="relative min-h-[calc(100vh-88px)] -mt-[82px] pt-[106px] pb-16 px-4 sm:px-6 lg:px-8 emerald-surface emerald-architectural-grid overflow-hidden flex items-center">
      {/* Volumetric Golden-Emerald Studio Lighting (zero-blur pure radial gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[520px] w-[520px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(closest-side, rgba(236, 194, 78, 0.36), transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[460px] w-[620px] rounded-full opacity-30"
        style={{
          background:
            'radial-gradient(closest-side, rgba(16, 128, 98, 0.38), transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full">
        <AuthPortal initialMode={initialMode} selectedPlan={params.plan} />
      </div>
    </div>
  );
}
