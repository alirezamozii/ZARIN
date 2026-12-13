'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { ZarmidasLogo } from '@/components/brand/ZarmidasLogo';
import { validateEmail } from '@/lib/validation';
import footerVelvetImg from '@/src/assets/images/footer_velvet_display_1797101682840.jpg';

const PRODUCT_LINKS = [
  { href: '/features#sales', label: 'صدور فاکتور ۵ ثانیه‌ای' },
  { href: '/features#inventory', label: 'انبارداری و لیبل دم‌موشی' },
  { href: '/features#accounting', label: 'حسابداری دوگانه ریالی و وزنی' },
  { href: '/features#hardware', label: 'اتصال مستقیم ترازو و چاپگر' },
  { href: '/features#crm', label: 'باشگاه مشتریان و پیامک خودکار' },
];

const COMPANY_LINKS = [
  { href: '/', label: 'صفحه اصلی' },
  { href: '/pricing', label: 'تعرفه‌ها و اشتراک' },
  { href: '/demo', label: 'دموی زنده پیشخوان' },
  { href: '/guide', label: 'راهنمای محصول' },
  { href: '/faq', label: 'سوالات متداول' },
  { href: '/about', label: 'درباره زرمیداس' },
  { href: '/contact', label: 'تماس با ما' },
];

const GUIDE_LINKS = [
  { href: '/guide/gold-invoice-calculation', label: 'فرمول محاسبه فاکتور طلا' },
  { href: '/guide/gold-credit-installments', label: 'حساب وزنی و نسیه طلایی' },
  { href: '/guide/scale-label-printer-setup', label: 'اتصال ترازو و چاپگر لیبل' },
  { href: '/guide/moadian-security-permissions', label: 'امنیت و سامانه مودیان' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const check = validateEmail(email);
    if (!check.valid) {
      setStatus('error');
      setFeedback(check.error ?? 'نشانی ایمیل معتبر نیست.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'خطایی در ثبت ایمیل رخ داد.');
        return;
      }
      setStatus('success');
      setFeedback(data.message ?? 'عضویت شما در خبرنامه زرمیداس ثبت شد.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.');
    }
  };

  return (
    <footer className="cv-section relative overflow-hidden emerald-surface emerald-architectural-grid text-white">
      {/* Top Metallic Gold Architectural Horizon Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-l from-transparent via-[#f4d67c]/80 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10">
        {/* Top Open Architectural Newsletter & Readiness Band (Zero Box-in-Box) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 pb-12 border-b border-white/12">
          <div className="lg:col-span-6 space-y-2.5 text-center lg:text-right">
            <p className="inline-flex items-center gap-2 text-xs font-extrabold text-[#f4d67c]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>خبرنامه تخصصی صنف طلا و به‌روزرسانی‌های زرمیداس</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white leading-snug">
              تازه‌ترین قوانین سامانه مودیان و امکانات جدید را زودتر از همه دریافت کنید
            </h2>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubscribe}
              noValidate
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <label htmlFor="footer-newsletter-email" className="sr-only">
                نشانی ایمیل برای عضویت در خبرنامه
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="name@gallery.ir"
                className="h-12 flex-1 rounded-full border border-white/20 bg-white/[0.07] px-5 text-right text-sm text-white placeholder:text-white/45 focus:border-[#f4d67c] focus:bg-white/[0.11] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-shimmer inline-flex h-12 items-center justify-center gap-2 rounded-full gold-button-surface px-7 text-sm font-black text-[#052b20] transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-70 cursor-pointer whitespace-nowrap shrink-0"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>در حال ثبت...</span>
                  </>
                ) : (
                  <>
                    <span>عضویت در خبرنامه</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            {feedback && (
              <p
                role={status === 'error' ? 'alert' : 'status'}
                className={`mt-2.5 flex items-center justify-center lg:justify-start gap-1.5 text-xs font-bold ${
                  status === 'error' ? 'text-[#ffb4b0]' : 'text-[#9ef0c9]'
                }`}
              >
                {status === 'success' && (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{feedback}</span>
              </p>
            )}
          </div>
        </div>

        {/* Main Open 4-Column Architectural Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-14 border-b border-white/12">
          {/* Column 1: Brand Statement & Studio Showcase Thumbnail */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center" aria-label="زرمیداس">
              <ZarmidasLogo size="lg" inverted />
            </Link>
            <p className="text-sm leading-7 text-white/74 max-w-sm">
              زرمیداس پلتفرم هوشمند مدیریت و حسابداری دوگانه (ریالی و وزنی) طلافروشی‌ها و گالری‌های جواهر است؛ طراحی‌شده برای سرعت ۵ ثانیه‌ای پیشخوان، اتصال مستقیم به ترازو و شفافیت مطلق موجودی.
            </p>

            {/* Open Frameless Editorial Jewelry Accent + Trust Assurance */}
            <div className="flex items-center gap-4 pt-1">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#e7be4d]/40 shadow-lg">
                <Image
                  src={footerVelvetImg}
                  alt="جواهرات طلا و زمرد زرمیداس"
                  fill
                  quality={75}
                  sizes="96px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1 text-xs">
                <p className="inline-flex items-center gap-1.5 font-display font-extrabold text-[#f4d67c]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>رمزنگاری بانکی AES-256</span>
                </p>
                <p className="text-white/65 leading-5">
                  پشتیبان‌گیری خودکار روزانه در دو مرکز داده امن داخل کشور
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Core Product Capabilities */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-black text-[#f4d67c]">
              خدمات و امکانات زرمیداس
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-white/78 hover:text-[#f4d67c] transition-colors"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#e7be4d]/70" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Fast Navigation & Guides */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-black text-[#f4d67c]">
              دسترسی سریع
            </h3>
            <ul className="space-y-2.5 text-sm">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/78 hover:text-[#f4d67c] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Support & Guide Links */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3.5">
              <h3 className="font-display text-sm font-black text-[#f4d67c]">
                ارتباط مستقیم و پشتیبانی ۲۴ ساعته
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <a
                    href="tel:02113345678"
                    className="inline-flex items-center gap-2.5 hover:text-[#f4d67c] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#f4d67c] shrink-0" aria-hidden="true" />
                    <bdi dir="ltr" className="tabular-nums font-bold">
                      ۰۲۱-۱۳۳۴۵۶۷۸
                    </bdi>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@zarmidas.ir"
                    className="inline-flex items-center gap-2.5 hover:text-[#f4d67c] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#f4d67c] shrink-0" aria-hidden="true" />
                    <span dir="ltr" className="font-medium">
                      info@zarmidas.ir
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-white/72">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#f4d67c] shrink-0" aria-hidden="true" />
                  <span>تهران، میدان ولیعصر، برج فناوری طلا و جواهر</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 border-t border-white/10 pt-4">
              <p className="font-display text-xs font-extrabold text-white/60">
                راهنماهای پرکاربرد
              </p>
              <ul className="space-y-1.5 text-xs">
                {GUIDE_LINKS.map((g) => (
                  <li key={g.href}>
                    <Link
                      href={g.href}
                      className="text-white/75 hover:text-[#f4d67c] transition-colors"
                    >
                      {g.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Legal & Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/62">
          <p>
            © ۱۴۰۴ تمامی حقوق مادی و معنوی برای سامانه هوشمند مدیریت طلافروشی{' '}
            <strong className="text-white font-extrabold">زرمیداس</strong> محفوظ است.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy" className="hover:text-[#f4d67c] transition-colors">
              حریم خصوصی و امنیت داده‌ها
            </Link>
            <span aria-hidden="true" className="h-3 w-px bg-white/20" />
            <Link href="/terms" className="hover:text-[#f4d67c] transition-colors">
              قوانین و شرایط استفاده
            </Link>
            <span aria-hidden="true" className="h-3 w-px bg-white/20" />
            <Link href="/contact" className="hover:text-[#f4d67c] transition-colors">
              گزارش خطا و پشتیبانی
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
