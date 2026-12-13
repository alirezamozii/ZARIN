import type { Metadata } from 'next';
import Link from 'next/link';
import { Scale, CheckCircle2, RefreshCw, Headphones, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'قوانین و شرایط استفاده',
  description:
    'شرایط اشتراک، ضمانت پایداری سرویس (SLA 99.9%)، دوره تست ۱۴ روزه رایگان و تعهدات پشتیبانی ۲۴ ساعته سامانه مدیریت طلافروشی زرمیداس.',
  alternates: { canonical: '/terms' },
};

const CLAUSES = [
  {
    title: '۱. دوره تست ۱۴ روزه بدون تعهد',
    body: 'تمامی گالری‌ها و طلافروشی‌ها پیش از پرداخت هزینه اشتراک می‌توانند به مدت ۱۴ روز کامل از امکانات نسخه حرفه‌ای به همراه جلسه آموزش رایگان استفاده کنند. در پایان دوره هیچ برداشت خودکاری انجام نمی‌شود.',
    Icon: CheckCircle2,
  },
  {
    title: '۲. تضمین پایداری سرویس و حالت آفلاین',
    body: 'زرمیداس متعهد به پایداری ۹۹٫۹ درصدی زیرساخت ابری است. در صورت اختلال اینترنت محلی فروشگاه، ماژول آفلاین هوشمند عملیات ثبت فروش، وزن‌کشی و چاپ فاکتور را بدون وقفه ادامه داده و پس از اتصال، همگام‌سازی انجام می‌دهد.',
    Icon: RefreshCw,
  },
  {
    title: '۳. انطباق با فرمول صنفی و مالیاتی',
    body: 'فرمول محاسبه فاکتور شامل ارزش اصل طلا (معاف از مالیات)، اجرت ساخت، سود فروشنده و ۹٪ مالیات بر اجرت و سود مطابق ضوابط اتحادیه تنظیم شده است. مسئولیت صحت نرخ‌ها و تنظیمات اختصاصی هر فروشگاه بر عهده مدیر گالری است.',
    Icon: Scale,
  },
  {
    title: '۴. پشتیبانی تخصصی و به‌روزرسانی مداوم',
    body: 'تمامی مشترکین فعال در طول دوره اشتراک، تمامی به‌روزرسانی‌های نرم‌افزاری، رفع خطاها و پشتیبانی ۲۴ ساعته ۷ روز هفته (حتی در پنجشنبه‌ها و ایام مناسبتی) را بدون هزینه پنهان دریافت می‌کنند.',
    Icon: Headphones,
  },
];

export default function TermsPage() {
  return (
    <div className="atelier-silk-canvas py-14 sm:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl space-y-10">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#9b6c0e] hover:text-[#052b20] transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>بازگشت به صفحه اصلی</span>
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#052b20] leading-tight">
            قوانین و شرایط استفاده از <span className="gold-text-gradient">زرمیداس</span>
          </h1>
          <p className="text-sm sm:text-base leading-8 text-[#465e55]">
            شفافیت در قرارداد و پشتیبانی، اساس همکاری بلندمدت ما با طلافروشان کشور است. مفاد زیر چارچوب شفاف ارائه خدمات نرم‌افزاری زرمیداس را مشخص می‌کند.
          </p>
        </div>

        <div className="divide-y divide-[#e6decb] border-y border-[#e6decb]">
          {CLAUSES.map(({ title, body, Icon }) => (
            <section key={title} className="py-7 sm:py-9 flex flex-col sm:flex-row items-start gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl emerald-surface text-[#f4d67c] shadow-sm">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-2">
                <h2 className="font-display text-lg sm:text-xl font-black text-[#052b20]">
                  {title}
                </h2>
                <p className="text-sm sm:text-[15px] leading-8 text-[#3f584f]">{body}</p>
              </div>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs sm:text-sm text-[#556b63]">
          <p>شناسه نسخه قرارداد: ZRM-TOS-1404</p>
          <Link
            href="/privacy"
            className="font-display font-extrabold text-[#052b20] hover:text-[#9b6c0e] transition-colors"
          >
            مطالعه سیاست حریم خصوصی و امنیت داده‌ها
          </Link>
        </div>
      </div>
    </div>
  );
}
