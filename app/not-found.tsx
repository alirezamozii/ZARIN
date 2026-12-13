import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="py-24 px-4 sm:px-6 text-center">
      <div className="mx-auto max-w-lg rounded-[28px] border border-[#e6decb] bg-white p-10 space-y-5 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl emerald-surface text-[#f3cf68]">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="font-mono text-4xl font-black text-[#c48e1a] tabular-nums">۴۰۴</p>
        <h1 className="text-2xl font-black text-[#083d2f]">صفحه مورد نظر پیدا نشد</h1>
        <p className="text-sm leading-7 text-[#556b63]">
          ممکن است نشانی صفحه تغییر کرده باشد یا اشتباه تایپ شده باشد. می‌توانید از صفحه اصلی مسیر خود را ادامه دهید.
        </p>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full emerald-surface px-7 text-sm font-bold text-white"
        >
          <span>بازگشت به صفحه اصلی</span>
          <ArrowLeft className="h-4 w-4 text-[#f3cf68]" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
