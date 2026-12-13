import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ReceiptText,
  Package,
  Calculator,
  Users,
  BarChart3,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Diamond,
} from 'lucide-react';
import { GoldCalculatorWidget } from '@/components/features/GoldCalculatorWidget';

export const metadata: Metadata = {
  title: 'ویژگی‌ها و امکانات نرم‌افزار طلافروشی',
  description:
    'آشنایی کامل با امکانات زرمیداس: صدور فاکتور ۵ ثانیه‌ای، مدیریت موجودی و بارکد، حسابداری ریالی و وزنی، باشگاه مشتریان، اتصال ترازو و ماشین‌حساب آنلاین طلا.',
};

const FEATURE_MODULES = [
  {
    id: 'sales',
    title: 'مدیریت فروش و صدور فاکتور ۵ ثانیه‌ای',
    subtitle: 'سرعت بی‌رقیب در لحظه حضور مشتری',
    Icon: ReceiptText,
    points: [
      'صدور هم‌زمان فاکتور فروش، تعویض طلای مستعمل و فروش سکه در یک صفحه',
      'پشتیبانی از پرداخت ترکیبی (کارت‌خوان، نقدی، چک و مانده حساب مشتری)',
      'چاپ فاکتور رسمی A5/A4، فیش حرارتی و ارسال آنی نسخه دیجیتال با پیامک',
      'محاسبه دقیق مالیات ارزش افزوده مطابق بخشنامه صنف طلا (صرفاً روی اجرت و سود)',
    ],
  },
  {
    id: 'inventory',
    title: 'مدیریت موجودی، ویترین و کدگذاری هوشمند',
    subtitle: 'کنترل گرم‌به‌گرم هر قطعه در ویترین و گاوصندوق',
    Icon: Package,
    points: [
      'صدور کد اختصاصی و چاپ لیبل دم‌موشی با وزن، عیار، اجرت و کد QR',
      'انبارگردانی سریع با بارکدخوان و تشخیص خودکار کسری یا جابه‌جایی ویترین',
      'ثبت تصویر هر قطعه طلا و نمایش قیمت لحظه‌ای بر اساس نرخ روز بازار',
      'مدیریت موجودی طلای نو، کم‌اجرت، مستعمل، سکه و آب‌شده به‌صورت تفکیک‌شده',
    ],
  },
  {
    id: 'accounting',
    title: 'حسابداری پیشرفته ریالی و وزنی',
    subtitle: 'محافظت از سرمایه طلایی شما در برابر نوسان نرخ',
    Icon: Calculator,
    points: [
      'دفتر کل دوگانه: نگهداری هم‌زمان مانده ریالی و مانده وزنی (پایه ۱۸ عیار)',
      'مدیریت حساب بنکداران، کیفی‌ها، کارگاه‌های ساخت و تسویه آب‌شده',
      'ثبت هزینه‌های جاری فروشگاه و محاسبه سود واقعی خالص به تومان و معادل گرم',
      'تطبیق خودکار پایان روز صندوق، دستگاه کارت‌خوان و خروجی وزن ویترین',
    ],
  },
  {
    id: 'crm',
    title: 'باشگاه مشتریان و ارتباط هوشمند',
    subtitle: 'تبدیل خریداران گذری به مشتریان وفادار دائمی',
    Icon: Users,
    points: [
      'پرونده کامل هر مشتری شامل سوابق خرید، سلیقه، تاریخ تولد و مانده حساب',
      'ارسال پیامک تشکر پس از خرید و تبریک خودکار مناسبت‌ها با نام گالری شما',
      'یادآوری هوشمند سررسید چک‌ها، اقساط و امانت‌های تعمیری مشتریان',
      'گزارش مشتریان پرفروش و تحلیل نرخ بازگشت خریداران در هر فصل',
    ],
  },
  {
    id: 'reports',
    title: 'گزارش‌گیری پیشرفته و داشبورد مدیرعامل',
    subtitle: 'شفافیت کامل در هر ساعت از شبانه‌روز روی موبایل و دسکتاپ',
    Icon: BarChart3,
    points: [
      'نمودار فروش روزانه، هفتگی و ماهانه به تفکیک گروه کالا و فروشنده',
      'گزارش کالاهای پرفروش و کم‌گردش برای بهینه‌سازی خرید از بنکدار',
      'گزارش سود خالص واقعی و خروجی آماده اکسل و استاندارد سامانه مودیان',
      'مقایسه عملکرد شعب مختلف در یک نمای مدیریتی یکپارچه',
    ],
  },
  {
    id: 'hardware',
    title: 'اتصال سخت‌افزاری مستقیم و امنیت چندلایه',
    subtitle: 'هماهنگی کامل با ابزارهای پیشخوان و حفاظت کامل از داده‌ها',
    Icon: Cpu,
    points: [
      'خوانش مستقیم وزن تا ۳ رقم اعشار از ترازوهای محک، پند، رادین و A&D',
      'سازگاری کامل با چاپگرهای لیبل Zebra، TSC و بارکدخوان‌های لیزری و QR',
      'کارکرد پایدار آفلاین هنگام قطعی اینترنت و همگام‌سازی خودکار پس از اتصال',
      'سطح دسترسی دقیق فروشندگان + اعلان فوری ابطال فاکتور به مدیر فروشگاه',
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl space-y-14">
        {/* Page Header */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#9d6f0d]">
            <Diamond className="h-4 w-4 text-[#c48e1a]" aria-hidden="true" />
            <span>اکوسیستم کامل زرمیداس</span>
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-[#083d2f] leading-[1.28]">
            تمام ابزارهایی که یک{' '}
            <span className="gold-text-gradient">طلافروشی مدرن</span> نیاز دارد
          </h1>
          <p className="text-base sm:text-lg leading-8 text-[#465e55]">
            از لحظه ورود قطعه طلا به ویترین و چاپ لیبل تا صدور فاکتور ۵ ثانیه‌ای، حسابداری وزنی و تحلیل سود واقعی.
          </p>
        </section>

        {/* Quick Module Anchor Bar */}
        <nav
          aria-label="پرش سریع به ماژول‌های زرمیداس"
          className="flex flex-wrap items-center justify-center gap-2.5"
        >
          {FEATURE_MODULES.map((mod) => (
            <a
              key={mod.id}
              href={`#${mod.id}`}
              className="rounded-xl border border-[#e6decb] bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#083d2f] transition-colors hover:border-[#c48e1a] hover:bg-[#fdfaf2]"
            >
              {mod.title.split(' و ')[0]}
            </a>
          ))}
        </nav>

        {/* Interactive Gold Invoice Calculator */}
        <GoldCalculatorWidget />

        {/* Detailed 6 Modules Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURE_MODULES.map(({ id, title, subtitle, Icon, points }) => (
            <article
              key={id}
              id={id}
              className="scroll-mt-24 rounded-3xl border border-[#e6decb] bg-white p-7 sm:p-8 shadow-[0_14px_36px_-24px_rgba(8,61,47,0.14)]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl emerald-surface text-[#f3cf68] shrink-0">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-[#083d2f]">{title}</h2>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#9d6f0d]">{subtitle}</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3 border-t border-[#efe9dc] pt-5">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-7 text-[#395249]">
                    <CheckCircle2 className="mt-1 h-4 w-4 text-[#0e634d] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        {/* Bottom CTA */}
        <section className="rounded-[28px] emerald-surface p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-right">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#f3cf68]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>۱۴ روز تست رایگان با انتقال اطلاعات اولیه</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              همین حالا پیشخوان زنده زرمیداس را امتحان کنید
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/pricing"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-bold text-white hover:bg-white/10"
            >
              مشاهده تعرفه‌ها
            </Link>
            <Link
              href="/demo"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full gold-button-surface px-7 text-sm font-extrabold text-[#083d2f]"
            >
              <span>ورود به دموی زنده</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
