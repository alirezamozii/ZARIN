'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  Menu,
  X,
  User,
  ReceiptText,
  Package,
  Calculator,
  Scale,
  Users,
  ShieldCheck,
  ArrowLeft,
  Phone,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ZarmidasLogo } from '@/components/brand/ZarmidasLogo';
import { cn } from '@/lib/utils';

const FEATURE_MODULES = [
  {
    href: '/features#sales',
    title: 'صدور فاکتور ۵ ثانیه‌ای',
    desc: 'محاسبه خودکار اجرت، سود، مالیات و تعویض طلا',
    Icon: ReceiptText,
  },
  {
    href: '/features#inventory',
    title: 'انبارداری و کدگذاری ویترین',
    desc: 'برچسب دم‌موشی و رصد لحظه‌ای هر گرم طلا',
    Icon: Package,
  },
  {
    href: '/features#accounting',
    title: 'حسابداری دوگانه ریالی و وزنی',
    desc: 'تراز دقیق طلای ۷۵۰، سود واقعی و سامانه مودیان',
    Icon: Calculator,
  },
  {
    href: '/features#hardware',
    title: 'اتصال مستقیم ترازو و چاپگر',
    desc: 'سازگار با ترازوهای محک، پند، رادین و لیبل‌پرینتر',
    Icon: Scale,
  },
  {
    href: '/features#crm',
    title: 'باشگاه مشتریان و پیامک فاکتور',
    desc: 'ارسال خودکار نسخه دیجیتال و یادآوری سررسید',
    Icon: Users,
  },
  {
    href: '/features#security',
    title: 'امنیت بانکی و کنترل دسترسی',
    desc: 'رمزنگاری AES-256، بکاپ دوگانه و ردیابی تغییرات',
    Icon: ShieldCheck,
  },
];

const DESKTOP_LINKS = [
  { href: '/pricing', label: 'تعرفه‌ها' },
  { href: '/demo', label: 'دموی زنده' },
  { href: '/guide', label: 'راهنمای محصول' },
  { href: '/faq', label: 'سوالات متداول' },
  { href: '/about', label: 'درباره ما' },
  { href: '/contact', label: 'تماس با ما' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const megaRef = useRef<HTMLDivElement>(null);

  const megaOpen = megaOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const setMegaOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMegaOpenPath((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const resolved = typeof next === 'function' ? next(currentlyOpen) : next;
      return resolved ? pathname : null;
    });
  };

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const resolved = typeof next === 'function' ? next(currentlyOpen) : next;
      return resolved ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 18;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpenPath(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpenPath(null);
        setMobileOpenPath(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'pt-2 px-3 sm:px-5' : 'pt-3 sm:pt-4 px-3 sm:px-6'
      )}
    >
      <div
        className={cn(
          'relative mx-auto max-w-[1380px] rounded-[24px] lg:rounded-full border transition-all duration-300',
          scrolled
            ? 'navbar-3d-shell-scrolled border-[#c9b179]/90'
            : 'navbar-3d-shell border-[#d8c79d]/95'
        )}
      >
        {/* Top specular chamfered champagne-gold light catch */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] rounded-full bg-gradient-to-l from-transparent via-[#f6dc8d]/90 to-transparent"
        />
        {/* Subtle bottom architectural brass rim */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-16 bottom-0 h-[1px] rounded-full bg-gradient-to-l from-transparent via-[#bd8818]/40 to-transparent"
        />

        <div className="relative flex h-[68px] lg:h-[82px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-7">
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="صفحه اصلی زرمیداس"
            className="flex items-center shrink-0 transition-transform duration-200 hover:scale-[1.02] active:translate-y-[1px]"
          >
            <ZarmidasLogo size="md" />
          </Link>

          {/* Commanding Full Desktop Navigation inside Recessed 3D Tactile Track */}
          <nav
            aria-label="منوی اصلی"
            className="hidden lg:flex items-center justify-center gap-1 rounded-full border border-[#d9c8a0]/75 p-1.5 navbar-3d-track"
          >
            {/* Interactive Mega-Dropdown Trigger */}
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((prev) => !prev)}
                className={cn(
                  'inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 xl:px-4 text-[13.5px] xl:text-[14px] font-extrabold transition-all duration-200 cursor-pointer whitespace-nowrap active:translate-y-[1px]',
                  pathname === '/features' || megaOpen
                    ? 'navbar-3d-pill-active'
                    : 'text-[#0b271f] navbar-3d-pill-hover hover:text-[#052b20]'
                )}
              >
                <span>امکانات</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-200',
                    megaOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 top-full pt-4 w-[650px] z-50"
                  >
                    <div className="relative overflow-hidden rounded-[28px] border border-[#d6c292] bg-gradient-to-b from-[#fffefb] to-[#f7efdd] p-4 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.98),0_6px_0_-2px_rgba(194,167,111,0.42),0_30px_60px_-20px_rgba(4,33,25,0.34)]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-l from-transparent via-[#e7be4d] to-transparent"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        {FEATURE_MODULES.map(({ href, title, desc, Icon }) => (
                          <Link
                            key={href}
                            href={href}
                            onClick={() => setMegaOpen(false)}
                            className="group flex items-start gap-3 rounded-2xl border border-transparent p-3 transition-all duration-150 hover:border-[#e2d3ae] hover:bg-white/90 hover:shadow-[0_8px_18px_-12px_rgba(4,33,25,0.22)]"
                          >
                            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl btn-3d-emerald text-[#f4d67c] transition-transform duration-200 group-hover:-translate-y-0.5">
                              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                            </span>
                            <div className="space-y-0.5">
                              <p className="font-display text-xs font-black text-[#052b20] group-hover:text-[#9b6c0e] transition-colors">
                                {title}
                              </p>
                              <p className="text-[11px] leading-5 text-[#556b63]">{desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-[#e5d8ba] pt-3 px-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9b6c0e]">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>همه ماژول‌ها با ۱۴ روز تست رایگان</span>
                        </span>
                        <Link
                          href="/features"
                          onClick={() => setMegaOpen(false)}
                          className="inline-flex items-center gap-1 font-display text-xs font-black text-[#052b20] hover:text-[#9b6c0e] transition-colors"
                        >
                          <span>مشاهده تمامی امکانات</span>
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {DESKTOP_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== '/' && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative inline-flex h-10 items-center rounded-full px-3 xl:px-3.5 text-[13.5px] xl:text-[14px] font-extrabold transition-all duration-200 whitespace-nowrap active:translate-y-[1px]',
                    isActive
                      ? 'navbar-3d-pill-active'
                      : 'text-[#16362c] navbar-3d-pill-hover hover:text-[#052b20]'
                  )}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop 3D Sculpted Primary Auth CTA + Tactile Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/auth"
              className="btn-shimmer btn-3d-emerald hidden sm:inline-flex h-11 lg:h-11 items-center justify-center gap-2 rounded-full px-5 lg:px-6 text-xs lg:text-sm font-black text-white ring-1 ring-inset ring-[#e7be4d]/55 transition-all duration-200 hover:-translate-y-0.5 hover:ring-[#f6dc8d] whitespace-nowrap"
            >
              <User className="h-4 w-4 text-[#f4d67c]" aria-hidden="true" />
              <span>ورود | ثبت نام</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dccba3] bg-gradient-to-b from-white to-[#f4ead4] text-[#052b20] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_3px_0_rgba(196,174,126,0.45),0_8px_14px_-8px_rgba(4,33,25,0.22)] active:translate-y-[1px] transition-all cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Spacious Luxury Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed inset-x-3 top-[86px] bottom-3 z-50 overflow-y-auto rounded-[28px] emerald-surface border border-[#e7be4d]/35 p-6 text-white shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65)] flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/12 pb-4">
                <p className="font-display text-sm font-black text-[#f4d67c]">
                  مسیرهای اصلی سامانه زرمیداس
                </p>
                <a
                  href="tel:02113345678"
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white/80 hover:text-[#f4d67c] tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#f4d67c]" aria-hidden="true" />
                  <span>۰۲۱-۱۳۳۴۵۶۷۸</span>
                </a>
              </div>

              <nav aria-label="منوی موبایل" className="divide-y divide-white/10">
                {[
                  { href: '/', label: 'صفحه اصلی' },
                  { href: '/features', label: 'امکانات و ماژول‌ها' },
                  { href: '/pricing', label: 'تعرفه‌ها و پلن‌ها' },
                  { href: '/demo', label: 'دموی زنده پیشخوان' },
                  { href: '/guide', label: 'راهنمای محصول' },
                  { href: '/faq', label: 'سوالات متداول' },
                  { href: '/about', label: 'درباره زرمیداس' },
                  { href: '/contact', label: 'تماس و پشتیبانی' },
                ].map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'flex items-center justify-between py-3.5 font-display text-base font-extrabold transition-colors',
                        active ? 'text-[#f4d67c]' : 'text-white/90 hover:text-[#f4d67c]'
                      )}
                    >
                      <span>{link.label}</span>
                      <ArrowLeft className="h-4 w-4 opacity-70" aria-hidden="true" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 space-y-3 border-t border-white/12 mt-6">
              <Link
                href="/auth"
                onClick={() => setMobileOpen(false)}
                className="btn-shimmer flex h-12 w-full items-center justify-center gap-2 rounded-full gold-button-surface text-sm font-black text-[#052b20]"
              >
                <User className="h-4 w-4" aria-hidden="true" />
                <span>ورود یا ثبت‌نام ۱۴ روز رایگان</span>
              </Link>
              <Link
                href="/demo"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 w-full items-center justify-center rounded-full border border-white/25 bg-white/10 text-xs font-extrabold text-white"
              >
                تجربه دموی زنده بدون ثبت‌نام
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
