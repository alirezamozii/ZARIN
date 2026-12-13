import { cn } from '@/lib/utils';

export function LuxurySkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'luxury-skeleton relative overflow-hidden rounded-xl bg-[#efe7d5]/85',
        className
      )}
    />
  );
}

export function GoldRateTickerSkeleton() {
  return (
    <div
      aria-label="در حال دریافت نرخ لحظه‌ای طلا"
      className="flex flex-wrap items-center gap-3 sm:gap-5 rounded-2xl border border-[#e6dbc2] bg-white/85 px-4 py-2.5"
    >
      <LuxurySkeleton className="h-4 w-24 rounded-full" />
      <LuxurySkeleton className="h-4 w-32 rounded-full" />
      <LuxurySkeleton className="h-4 w-28 rounded-full hidden sm:block" />
    </div>
  );
}

export function PageStageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="در حال بارگذاری صفحه"
      className="atelier-silk-canvas min-h-[70vh] py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <LuxurySkeleton className="h-6 w-44 rounded-full" />
            <LuxurySkeleton className="h-12 w-full rounded-2xl" />
            <LuxurySkeleton className="h-12 w-3/4 rounded-2xl" />
            <LuxurySkeleton className="h-5 w-5/6 rounded-xl" />
            <div className="flex gap-3 pt-2">
              <LuxurySkeleton className="h-12 w-36 rounded-full" />
              <LuxurySkeleton className="h-12 w-40 rounded-full" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <LuxurySkeleton className="aspect-[16/10] w-full rounded-[28px]" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <LuxurySkeleton className="h-44 rounded-[24px]" />
          <LuxurySkeleton className="h-44 rounded-[24px]" />
          <LuxurySkeleton className="h-44 rounded-[24px]" />
        </div>
      </div>
    </div>
  );
}
