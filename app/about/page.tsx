import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Diamond,
  ShieldCheck,
  Clock,
  Award,
  Users,
  ArrowLeft,
} from 'lucide-react';
import footerVelvetImg from '@/src/assets/images/footer_velvet_display_1797101682840.jpg';

export const metadata: Metadata = {
  title: 'درباره زرمیداس | داستان و استانداردهای ما',
  description:
    'آشنایی با تیم مهندسی و مشاوران صنف طلا در زرمیداس؛ همراه بیش از ۵ هزار گالری و طلافروشی در ۳۱ استان ایران.',
};

const METRICS = [
  { value: '+۵٬۲۰۰', label: 'فروشگاه و گالری فعال' },
  { value: '۳۱ استان', label: 'پوشش استقرار و پشتیبانی' },
  { value: '۹۹٫۹۸٪', label: 'پایداری و آپتایم سرور' },
  { value: 'زیر ۵ ثانیه', label: 'میانگین ثبت و صدور فاکتور' },
];

const VALUES = [
  {
    title: 'ساخته‌شده در دل بازار طلا',
    description:
      'زرمیداس یک نرم‌افزار حسابداری عمومی تغییرشکل‌یافته نیست؛ از روز اول همراه با صاحبان گالری، بنکداران و حسابداران صنف طلا طراحی شده است.',
    Icon: Award,
  },
  {
    title: 'دقت گرم‌به‌گرم بدون مصالحه',
    description:
      'تراز وزنی ۱۸ عیار، تفکیک مالیات قانونی و ثبت غیرقابل‌دستکاری تغییرات، ستون فقرات مهندسی ما برای حفظ سرمایه شماست.',
    Icon: ShieldCheck,
  },
  {
    title: 'پشتیبانی واقعی در اوج فروش',
    description:
      'وقتی فروشگاه شما در شب عید یا پنجشنبه‌عصر شلوغ است، تیم پشتیبانی تخصصی ما زیر ۳ دقیقه کنار شماست.',
    Icon: Clock,
  },
  {
    title: 'سادگی برای تمام اعضای تیم',
    description:
      'رابط کاربری به قدری روان طراحی شده است که فروشندگان جدید بدون دانش پیچیده حسابداری در کمتر از نیم ساعت بر پیشخوان مسلط می‌شوند.',
    Icon: Users,
  },
];

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl space-y-14">
        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          <div className="lg:col-span-7 space-y-5 text-center lg:text-right">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#9d6f0d]">
              <Diamond className="h-4 w-4 text-[#c48e1a]" aria-hidden="true" />
              <span>درباره زرمیداس</span>
            </p>
            <h1 className="text-3xl sm:text-5xl font-black text-[#083d2f] leading-[1.28]">
              همراه هوشمند مدرن‌سازی{' '}
              <span className="gold-text-gradient">صنف طلا و جواهر</span> ایران
            </h1>
            <p className="text-base sm:text-lg leading-8 text-[#465e55]">
              مأموریت ما در زرمیداس ساده اما عمیق است: حذف دفاتر خطاپذیر، سرعت‌بخشی به تجربه خریدار در پیشخوان و ایجاد شفافیت کامل در حسابداری وزنی و ریالی برای تمام طلافروشان کشور.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <Link
                href="/demo"
                className="inline-flex h-12 items-center gap-2 rounded-full emerald-surface px-7 text-sm font-bold text-white"
              >
                <span>تجربه دموی زنده</span>
                <ArrowLeft className="h-4 w-4 text-[#f3cf68]" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-full border border-[#dfd5c0] bg-white px-6 text-sm font-bold text-[#083d2f] hover:border-[#c48e1a]"
              >
                ارتباط با تیم ما
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#e6decb] bg-white p-2 shadow-lg">
            <div className="relative h-full w-full overflow-hidden rounded-[20px]">
              <Image
                src={footerVelvetImg}
                alt="استاندارد لوکس و دقیق زرمیداس ویژه گالری‌های طلا و جواهر"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Metrics Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-[#e6decb] bg-white p-6 text-center"
            >
              <p className="text-2xl sm:text-3xl font-black text-[#083d2f] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#556b63]">
                {item.label}
              </p>
            </div>
          ))}
        </section>

        {/* Core Values */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VALUES.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="rounded-3xl border border-[#e6decb] bg-white p-7 flex items-start gap-4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl emerald-surface text-[#f3cf68] shrink-0">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#083d2f]">{title}</h2>
                <p className="mt-2 text-sm leading-7 text-[#556b63]">{description}</p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
