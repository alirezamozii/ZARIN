import { cn } from '@/lib/utils';

export function LuxurySkeleton({
  className,
  tone = 'light',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden rounded-xl',
        tone === 'dark'
          ? 'luxury-skeleton-dark bg-white/10'
          : 'luxury-skeleton bg-[#e6d9bc]/85',
        className
      )}
    />
  );
}

/** Tailored skeleton for the Hero live gold market feed bar */
export function GoldRateTickerSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بروزرسانی نرخ لحظه‌ای بازار طلا"
      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dfd0ad] bg-[#fffdf8]/95 px-4 py-2.5 shadow-xs"
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <LuxurySkeleton className="h-4 w-28 rounded-full" />
        <LuxurySkeleton className="h-4 w-36 rounded-full" />
        <LuxurySkeleton className="h-4 w-32 rounded-full hidden md:block" />
        <LuxurySkeleton className="h-4 w-32 rounded-full hidden lg:block" />
      </div>
      <div className="flex items-center gap-2.5">
        <LuxurySkeleton className="h-4 w-12 rounded-full" />
        <LuxurySkeleton className="h-4 w-24 rounded-full" />
        <LuxurySkeleton className="h-6 w-6 rounded-full" />
      </div>
    </div>
  );
}

/** Tailored skeleton for the Hero live counter invoice overlay while gold rate refreshes */
export function HeroInvoiceCardSkeleton() {
  return (
    <div aria-busy="true" aria-label="در حال محاسبه فاکتور زنده" className="space-y-2.5">
      <div className="flex items-center justify-between border-b border-[#efe9dc] pb-2">
        <LuxurySkeleton className="h-3.5 w-28 rounded-full" />
        <LuxurySkeleton className="h-3 w-12 rounded-full" />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <LuxurySkeleton className="h-3 w-20 rounded-full" />
          <LuxurySkeleton className="h-3 w-14 rounded-full" />
        </div>
        <div className="flex items-center justify-between">
          <LuxurySkeleton className="h-3 w-20 rounded-full" />
          <LuxurySkeleton className="h-3 w-16 rounded-full" />
        </div>
        <LuxurySkeleton className="mt-2 h-8 w-full rounded-xl" />
      </div>
    </div>
  );
}

/** Tailored skeleton per tab inside the interactive Platform Monitor */
export function MonitorTabSkeleton({
  tab,
}: {
  tab: 'dashboard' | 'sales' | 'inventory' | 'accounting';
}) {
  if (tab === 'sales') {
    return (
      <div aria-busy="true" aria-label="در حال بارگذاری فاکتورهای امروز" className="space-y-3">
        <div className="flex items-center justify-between">
          <LuxurySkeleton className="h-4 w-36 rounded-full" />
          <LuxurySkeleton className="h-3 w-28 rounded-full" />
        </div>
        {[0, 1, 2].map((row) => (
          <div
            key={row}
            className="flex items-center justify-between rounded-xl border border-[#e6decb] bg-white px-3.5 py-3"
          >
            <div className="space-y-2">
              <LuxurySkeleton className="h-3.5 w-40 rounded-full" />
              <LuxurySkeleton className="h-3 w-52 rounded-full" />
            </div>
            <LuxurySkeleton className="h-4 w-24 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (tab === 'inventory') {
    return (
      <div aria-busy="true" aria-label="در حال بارگذاری موجودی ویترین" className="space-y-3">
        <LuxurySkeleton className="h-4 w-40 rounded-full" />
        {[0, 1, 2].map((row) => (
          <div key={row} className="rounded-xl border border-[#e6decb] bg-white p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <LuxurySkeleton className="h-3.5 w-32 rounded-full" />
              <LuxurySkeleton className="h-3 w-28 rounded-full" />
            </div>
            <LuxurySkeleton className="h-2 w-full rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (tab === 'accounting') {
    return (
      <div aria-busy="true" aria-label="در حال بارگذاری تراز وزنی و ریالی" className="space-y-3">
        <LuxurySkeleton className="h-4 w-44 rounded-full" />
        <div className="grid grid-cols-2 gap-3">
          {[0, 1].map((card) => (
            <div key={card} className="rounded-xl border border-[#e6decb] bg-white p-4 space-y-2.5">
              <LuxurySkeleton className="h-3 w-28 rounded-full" />
              <LuxurySkeleton className="h-6 w-32 rounded-lg" />
              <LuxurySkeleton className="h-3 w-24 rounded-full" />
            </div>
          ))}
        </div>
        <LuxurySkeleton className="h-12 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div aria-busy="true" aria-label="در حال بارگذاری داشبورد زنده" className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[0, 1, 2].map((kpi) => (
          <div key={kpi} className="rounded-xl border border-[#e6decb] bg-white p-3 space-y-2">
            <LuxurySkeleton className="h-3 w-20 rounded-full" />
            <LuxurySkeleton className="h-5 w-28 rounded-lg" />
            <LuxurySkeleton className="h-3 w-16 rounded-full" />
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-[#e6decb] bg-white p-4 space-y-4">
        <div className="flex items-center justify-between">
          <LuxurySkeleton className="h-3.5 w-36 rounded-full" />
          <LuxurySkeleton className="h-3.5 w-24 rounded-full" />
        </div>
        <div className="grid grid-cols-6 items-end gap-2.5 h-32 pt-2">
          {[56, 74, 62, 86, 78, 94].map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div style={{ height: `${h}%` }} className="w-full max-w-[30px]">
                <LuxurySkeleton className="h-full w-full rounded-t-lg rounded-b-none" />
              </div>
              <LuxurySkeleton className="h-3 w-4 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Tailored 4-tier pricing card skeleton */
export function PricingCardsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بروزرسانی تعرفه‌ها"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch"
    >
      {[0, 1, 2, 3].map((idx) => {
        const isPro = idx === 2;
        return (
          <div
            key={idx}
            className={cn(
              'rounded-[28px] p-6 sm:p-7 space-y-5 flex flex-col justify-between',
              isPro
                ? 'emerald-surface border-2 border-[#e7be4d]/50'
                : 'bg-white border border-[#e4d9c0]'
            )}
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <LuxurySkeleton tone={isPro ? 'dark' : 'light'} className="h-5 w-28 rounded-lg" />
                <LuxurySkeleton tone={isPro ? 'dark' : 'light'} className="h-3.5 w-44 rounded-full" />
              </div>
              <div className="border-y border-current/10 py-4">
                <LuxurySkeleton tone={isPro ? 'dark' : 'light'} className="h-8 w-36 rounded-xl" />
              </div>
              <div className="space-y-2.5">
                {[0, 1, 2, 3].map((f) => (
                  <LuxurySkeleton
                    key={f}
                    tone={isPro ? 'dark' : 'light'}
                    className="h-3.5 w-full rounded-full"
                  />
                ))}
              </div>
            </div>
            <LuxurySkeleton
              tone={isPro ? 'dark' : 'light'}
              className="mt-6 h-11 w-full rounded-full"
            />
          </div>
        );
      })}
    </div>
  );
}

/** Shape-accurate Home Page skeleton (matches Hero + Ticker + Slider + Marquee + Spotlight Band) */
export function PageStageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری صفحه اصلی زرمیداس"
      className="atelier-hero-canvas min-h-[82vh] pt-8 pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <GoldRateTickerSkeleton />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <LuxurySkeleton className="h-7 w-56 rounded-full" />
            <LuxurySkeleton className="h-12 w-full rounded-2xl" />
            <LuxurySkeleton className="h-12 w-3/5 rounded-2xl" />
            <LuxurySkeleton className="h-4 w-full rounded-full" />
            <LuxurySkeleton className="h-4 w-5/6 rounded-full" />
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <LuxurySkeleton className="h-13 w-full sm:w-44 rounded-full" />
              <LuxurySkeleton className="h-13 w-full sm:w-40 rounded-full" />
            </div>
            <LuxurySkeleton className="h-5 w-64 rounded-full" />
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[28px] border border-[#dfd2b4] bg-[#fffdf8] p-3 space-y-3">
              <LuxurySkeleton className="aspect-[16/10] w-full rounded-[20px]" />
              <div className="flex items-center justify-between gap-2 px-1">
                <div className="flex gap-2">
                  <LuxurySkeleton className="h-7 w-24 rounded-full" />
                  <LuxurySkeleton className="h-7 w-24 rounded-full" />
                  <LuxurySkeleton className="h-7 w-24 rounded-full" />
                </div>
                <LuxurySkeleton className="hidden sm:block h-3 w-28 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Partner marquee strip skeleton */}
        <div className="rounded-[24px] md:rounded-full border border-[#e4d8bc] bg-[#fffdf8] py-4 px-6 flex items-center gap-6 overflow-hidden">
          <LuxurySkeleton className="h-4 w-44 rounded-full shrink-0" />
          {[0, 1, 2, 3, 4].map((item) => (
            <LuxurySkeleton key={item} className="h-5 w-28 rounded-full shrink-0" />
          ))}
        </div>

        {/* Sub-Hero Spotlight Value Band skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 rounded-[30px] border border-[#e4d8bc] bg-[#fffdf8] p-6 sm:p-9">
          <div className="lg:col-span-4">
            <LuxurySkeleton className="aspect-[4/3] w-full rounded-[22px]" />
          </div>
          <div className="lg:col-span-8 space-y-5">
            <LuxurySkeleton className="h-8 w-3/4 rounded-2xl" />
            <LuxurySkeleton className="h-4 w-5/6 rounded-full" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[0, 1, 2].map((card) => (
                <div key={card} className="rounded-2xl border border-[#e8dec7] bg-[#fbf8f0] p-5 space-y-3">
                  <LuxurySkeleton className="h-10 w-10 rounded-xl" />
                  <LuxurySkeleton className="h-4 w-24 rounded-full" />
                  <LuxurySkeleton className="h-3.5 w-full rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Tailored skeleton for /features */
export function FeaturesPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری صفحه امکانات زرمیداس"
      className="atelier-silk-canvas min-h-[80vh] py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <LuxurySkeleton className="mx-auto h-6 w-48 rounded-full" />
          <LuxurySkeleton className="mx-auto h-11 w-4/5 rounded-2xl" />
          <LuxurySkeleton className="mx-auto h-4 w-2/3 rounded-full" />
        </div>

        {/* Interactive Gold Calculator skeleton */}
        <div className="rounded-[30px] border border-[#dfd2b4] bg-[#fffdf8] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((input) => (
              <div key={input} className="space-y-2">
                <LuxurySkeleton className="h-3.5 w-28 rounded-full" />
                <LuxurySkeleton className="h-11 w-full rounded-xl" />
              </div>
            ))}
          </div>
          <div className="lg:col-span-5 rounded-2xl emerald-surface p-6 space-y-3">
            <LuxurySkeleton tone="dark" className="h-4 w-36 rounded-full" />
            <LuxurySkeleton tone="dark" className="h-9 w-48 rounded-xl" />
            <LuxurySkeleton tone="dark" className="h-3.5 w-full rounded-full" />
            <LuxurySkeleton tone="dark" className="h-3.5 w-5/6 rounded-full" />
          </div>
        </div>

        {/* 6 Module cards skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2, 3, 4, 5].map((mod) => (
            <div key={mod} className="rounded-[26px] border border-[#e3d7be] bg-white p-6 space-y-4">
              <LuxurySkeleton className="h-12 w-12 rounded-2xl" />
              <LuxurySkeleton className="h-5 w-44 rounded-lg" />
              <LuxurySkeleton className="h-3.5 w-full rounded-full" />
              <LuxurySkeleton className="h-3.5 w-4/5 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Tailored skeleton for /pricing */
export function PricingPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری صفحه تعرفه‌ها"
      className="atelier-pearl-canvas min-h-[80vh] py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <LuxurySkeleton className="mx-auto h-6 w-44 rounded-full" />
          <LuxurySkeleton className="mx-auto h-11 w-4/5 rounded-2xl" />
          <LuxurySkeleton className="mx-auto h-11 w-64 rounded-full" />
        </div>
        <PricingCardsSkeleton />
      </div>
    </div>
  );
}

/** Tailored skeleton for /demo */
export function DemoPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری دموی زنده پیشخوان"
      className="atelier-silk-canvas min-h-[80vh] py-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <LuxurySkeleton className="mx-auto h-6 w-44 rounded-full" />
          <LuxurySkeleton className="mx-auto h-10 w-3/4 rounded-2xl" />
        </div>
        <div className="rounded-[30px] border border-[#d6c8a6] bg-[#0b1b16] p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-3 rounded-2xl emerald-surface p-4 space-y-3">
            <LuxurySkeleton tone="dark" className="h-6 w-36 rounded-lg" />
            {[0, 1, 2, 3].map((i) => (
              <LuxurySkeleton key={i} tone="dark" className="h-10 w-full rounded-xl" />
            ))}
          </div>
          <div className="lg:col-span-9 rounded-2xl bg-[#fcfbf7] p-5 space-y-5">
            <MonitorTabSkeleton tab="dashboard" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Tailored skeleton for /auth */
export function AuthPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری درگاه ورود و ثبت نام"
      className="atelier-hero-canvas min-h-[78vh] py-14 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl rounded-[32px] border border-[#dfd2b4] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xl">
        <div className="lg:col-span-5 emerald-surface p-8 space-y-5">
          <LuxurySkeleton tone="dark" className="h-8 w-36 rounded-xl" />
          <LuxurySkeleton tone="dark" className="h-9 w-full rounded-xl" />
          <LuxurySkeleton tone="dark" className="h-4 w-5/6 rounded-full" />
          <div className="space-y-3 pt-4">
            {[0, 1, 2].map((i) => (
              <LuxurySkeleton key={i} tone="dark" className="h-11 w-full rounded-2xl" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-7 p-8 sm:p-10 space-y-5">
          <LuxurySkeleton className="h-11 w-56 rounded-full" />
          <LuxurySkeleton className="h-7 w-48 rounded-xl" />
          <div className="space-y-4">
            <LuxurySkeleton className="h-12 w-full rounded-xl" />
            <LuxurySkeleton className="h-12 w-full rounded-xl" />
            <LuxurySkeleton className="h-12 w-full rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Tailored skeleton for /guide */
export function GuidePageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری راهنمای محصول"
      className="atelier-silk-canvas min-h-[78vh] py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <LuxurySkeleton className="mx-auto h-6 w-40 rounded-full" />
          <LuxurySkeleton className="mx-auto h-10 w-3/4 rounded-2xl" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <LuxurySkeleton key={i} className="h-14 w-full rounded-2xl" />
            ))}
          </div>
          <div className="lg:col-span-8 rounded-[28px] border border-[#e3d7be] bg-white p-7 space-y-5">
            <LuxurySkeleton className="h-8 w-2/3 rounded-xl" />
            <LuxurySkeleton className="h-4 w-full rounded-full" />
            <LuxurySkeleton className="h-4 w-5/6 rounded-full" />
            <LuxurySkeleton className="h-52 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Tailored skeleton for /faq */
export function FaqPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری سوالات متداول"
      className="atelier-pearl-canvas min-h-[78vh] py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="text-center space-y-4">
          <LuxurySkeleton className="mx-auto h-6 w-44 rounded-full" />
          <LuxurySkeleton className="mx-auto h-10 w-2/3 rounded-2xl" />
          <LuxurySkeleton className="mx-auto h-12 w-full max-w-xl rounded-full" />
        </div>
        <div className="space-y-3.5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="rounded-[22px] border border-[#dfd5be] bg-white p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 flex-1">
                <LuxurySkeleton className="h-11 w-11 rounded-2xl shrink-0" />
                <div className="space-y-2 flex-1">
                  <LuxurySkeleton className="h-3 w-24 rounded-full" />
                  <LuxurySkeleton className="h-4 w-3/4 rounded-full" />
                </div>
              </div>
              <LuxurySkeleton className="h-5 w-5 rounded-full shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Tailored skeleton for /about and /contact */
export function EditorialPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری صفحه"
      className="atelier-silk-canvas min-h-[78vh] py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <LuxurySkeleton className="h-6 w-40 rounded-full" />
            <LuxurySkeleton className="h-11 w-full rounded-2xl" />
            <LuxurySkeleton className="h-4 w-5/6 rounded-full" />
            <LuxurySkeleton className="h-4 w-4/5 rounded-full" />
          </div>
          <div className="lg:col-span-6">
            <LuxurySkeleton className="aspect-[4/3] w-full rounded-[28px]" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-3xl border border-[#e3d7be] bg-white p-6 space-y-3">
              <LuxurySkeleton className="h-11 w-11 rounded-2xl" />
              <LuxurySkeleton className="h-5 w-32 rounded-lg" />
              <LuxurySkeleton className="h-4 w-full rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
