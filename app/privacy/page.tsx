import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Lock, Database, FileCheck2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'حریم خصوصی و امنیت داده‌ها',
  description:
    'سیاست حفظ حریم خصوصی، رمزنگاری بانکی AES-256، میزبانی امن داخلی و حقوق مالکیت کامل داده‌های فروشگاه‌های طلا و جواهر در سامانه زرمیداس.',
  alternates: { canonical: '/privacy' },
};

const SECTIONS = [
  {
    title: '۱. مالکیت مطلق اطلاعات فروشگاه',
    body: 'کلیه اطلاعات موجودی ویترین، فاکتورها، تراز وزنی، حساب مشتریان و سوابق مالی متعلق به شخص مالک گالری است. زرمیداس هیچ‌گونه ادعایی بر مالکیت داده‌ها ندارد و در هر لحظه امکان دریافت خروجی کامل اکسل و پشتیبان استاندارد برای شما فراهم است.',
    Icon: Database,
  },
  {
    title: '۲. رمزنگاری بانکی و پشتیبان‌گیری دوگانه',
    body: 'تمام ارتباطات بین پیشخوان فروشگاه و سرورهای زرمیداس با پروتکل TLS 1.3 محافظت شده و پایگاه داده با استاندارد AES-256 رمزنگاری می‌شود. از داده‌های شما روزانه در دو مرکز داده مستقل داخل کشور بکاپ خودکار تهیه می‌گردد.',
    Icon: Lock,
  },
  {
    title: '۳. تفکیک دسترسی فروشندگان و ردیابی تغییرات',
    body: 'مدیر فروشگاه می‌تواند دسترسی هر فروشنده را به‌صورت دقیق محدود کند تا امکان مشاهده سود کل، تغییر قیمت پایه یا حذف فاکتور بدون مجوز مدیر وجود نداشته باشد. هر عملیات حساس با زمان دقیق در گزارش ممیزی ثبت می‌شود.',
    Icon: ShieldCheck,
  },
  {
    title: '۴. عدم اشتراک‌گذاری با اشخاص ثالث',
    body: 'زرمیداس هرگز اطلاعات تماس، حجم فروش یا فهرست مشتریان گالری شما را در اختیار اشخاص ثالث، رقبا یا شبکه‌های تبلیغاتی قرار نمی‌دهد. پیامک‌های فاکتور صرفاً با نام اختصاصی گالری شما ارسال می‌شوند.',
    Icon: FileCheck2,
  },
];

export default function PrivacyPage() {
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
            حریم خصوصی و امنیت داده‌ها در <span className="gold-text-gradient">زرمیداس</span>
          </h1>
          <p className="text-sm sm:text-base leading-8 text-[#465e55]">
            امنیت موجودی، تراز وزنی و پرونده مشتریان شما حساس‌ترین سرمایه کسب‌وکارتان است. زیرساخت زرمیداس بر پایه اصل «حداقل دسترسی و رمزنگاری سرتاسری» طراحی شده است.
          </p>
        </div>

        <div className="divide-y divide-[#e6decb] border-y border-[#e6decb]">
          {SECTIONS.map(({ title, body, Icon }) => (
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
          <p>آخرین به‌روزرسانی: ۱۴۰۴/۰۱/۱۵ — تیم امنیت اطلاعات زرمیداس</p>
          <Link
            href="/contact"
            className="font-display font-extrabold text-[#052b20] hover:text-[#9b6c0e] transition-colors"
          >
            سوالی درباره امنیت دارید؟ تماس با واحد فنی
          </Link>
        </div>
      </div>
    </div>
  );
}
