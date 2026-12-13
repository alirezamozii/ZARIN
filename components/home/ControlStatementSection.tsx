'use client';

import Link from 'next/link';
import { ArrowLeft, TrendingUp, ShieldCheck, Headphones, Diamond } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionProvider';

const PILLARS = [
  {
    metric: '+۳۸٪',
    title: 'افزایش سودآوری و سرعت تسویه',
    description:
      'محاسبه دقیق اجرت، کسر خودکار طلای تعویضی و حذف خطاهای محاسباتی پیشخوان در شلوغ‌ترین ساعت‌ها',
    Icon: TrendingUp,
  },
  {
    metric: 'AES-256',
    title: 'امنیت کامل و بکاپ دوگانه',
    description:
      'رمزنگاری بانکی، سطح دسترسی تفکیک‌شده فروشندگان و ثبت غیرقابل‌تغییر سوابق هر فاکتور',
    Icon: ShieldCheck,
  },
  {
    metric: '۲۴ / ۷',
    title: 'پشتیبانی تخصصی صنف طلا',
    description:
      'همراهی واقعی تیم استقرار و فنی حتی در شلوغ‌ترین پنجشنبه‌ها و ایام مناسبتی بازار',
    Icon: Headphones,
  },
];

export function ControlStatementSection() {
  return (
    <section className="cv-section relative overflow-hidden emerald-surface emerald-architectural-grid py-20 sm:py-28 px-4 sm:px-6 text-white">
      {/* Top & bottom luminous metallic-gold horizon hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-l from-transparent via-[#f4d67c]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-l from-transparent via-[#f4d67c]/55 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#f4d67c]">
            <Diamond className="h-3.5 w-3.5 text-[#f4d67c]" aria-hidden="true" />
            <span>راهکار جامع مدیریت طلافروشی</span>
          </div>

          <h2 className="mt-5 font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-black leading-[1.24] text-white tracking-[-0.015em]">
            از اولین فاکتور تا آخرین گزارش،
            <span className="block mt-2">
              همه چیز <span className="gold-text-luminous">تحت کنترل</span> شماست
            </span>
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto mt-6 h-[2px] w-56 rounded-full bg-gradient-to-l from-transparent via-[#f4d67c] to-transparent"
          />

          <p className="mt-6 text-base sm:text-lg leading-8 text-white/78 max-w-2xl mx-auto">
            با زرمیداس، مدیریت فروشگاه طلا و جواهر خود را به سطح استانداردهای روز دنیا برسانید؛ دقیق‌تر، سریع‌تر و شفاف‌تر از همیشه.
          </p>
        </Reveal>

        {/* Open Architectural Hairline-Divided 3-Column Metric Strip (Zero Nested Boxes) */}
        <div className="mt-14 border-y border-white/14 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-white/14">
          {PILLARS.map(({ metric, title, description, Icon }) => (
            <div
              key={title}
              className="py-8 md:py-10 md:px-8 text-right space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e7be4d]/40 bg-[#e7be4d]/10 text-[#f4d67c]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <bdi
                  dir="ltr"
                  className="font-mono text-lg sm:text-xl font-black text-[#f4d67c] tabular-nums"
                >
                  {metric}
                </bdi>
              </div>
              <p className="font-display text-base sm:text-lg font-extrabold text-white">
                {title}
              </p>
              <p className="text-xs sm:text-sm leading-7 text-white/72">{description}</p>
            </div>
          ))}
        </div>

        <Reveal delay={0.14} className="mt-12">
          <Link
            href="/features"
            className="btn-shimmer group inline-flex h-13 items-center justify-center gap-2.5 rounded-full gold-button-surface px-9 text-sm sm:text-base font-black text-[#052b20] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span>مشاهده امکانات بیشتر</span>
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
