'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Diamond,
  Zap,
  ShieldCheck,
  ReceiptText,
  Package,
  Calculator,
  Users,
  Link2,
  CheckCircle2,
  LayoutDashboard,
  ShoppingBag,
  BarChart3,
  Scale,
  Plus,
  Minus,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal } from '@/components/motion/MotionProvider';
import { MonitorTabSkeleton } from '@/components/ui/LuxurySkeleton';
import { SkeletonImage } from '@/components/ui/SkeletonImage';
import { calculateGoldInvoice, formatToman } from '@/lib/gold-math';
import { cn } from '@/lib/utils';
import counterHardwareImg from '@/src/assets/images/counter_hardware_kit_1797101683356.jpg';
import footerVelvetImg from '@/src/assets/images/footer_velvet_display_1797101682840.jpg';

type PreviewTab = 'dashboard' | 'sales' | 'inventory' | 'accounting';

const PREVIEW_TABS: {
  id: PreviewTab;
  label: string;
  Icon: typeof LayoutDashboard;
}[] = [
  { id: 'dashboard', label: 'داشبورد زنده', Icon: LayoutDashboard },
  { id: 'sales', label: 'فروش امروز', Icon: ShoppingBag },
  { id: 'inventory', label: 'موجودی ویترین', Icon: Package },
  { id: 'accounting', label: 'تراز وزنی', Icon: BarChart3 },
];

const WEEKLY_BARS = [
  { day: 'ش', value: 58, grams: '۸۴' },
  { day: 'ی', value: 72, grams: '۱۰۶' },
  { day: 'د', value: 64, grams: '۹۳' },
  { day: 'س', value: 86, grams: '۱۲۸' },
  { day: 'چ', value: 79, grams: '۱۱۴' },
  { day: 'پ', value: 96, grams: '۱۴۸' },
];

const SAMPLE_TODAY_SALES = [
  {
    code: 'ZM-2088',
    item: 'انگشتر سولیتر برلیان‌تراش',
    weightGrams: 3.75,
    weightLabel: '۳٫۷۵۰ گرم',
    ojratPercent: 18,
    time: '۱۶:۴۲',
  },
  {
    code: 'ZM-1042',
    item: 'گردنبند کارتیه کلاسیک',
    weightGrams: 11.45,
    weightLabel: '۱۱٫۴۵۰ گرم',
    ojratPercent: 14,
    time: '۱۵:۱۸',
  },
  {
    code: 'ZM-4120',
    item: 'دستبند ونکلیف زمردی',
    weightGrams: 6.38,
    weightLabel: '۶٫۳۸۰ گرم',
    ojratPercent: 16,
    time: '۱۳:۵۵',
  },
];

const CORE_CARDS = [
  {
    num: '۰۱',
    href: '/features#sales',
    title: 'ثبت و صدور فاکتور',
    description: 'صدور فاکتور طلا با جزئیات کامل وزن، عیار، اجرت و قیمت‌گذاری دقیق در کمتر از ۵ ثانیه.',
    tag: '۵ ثانیه',
    Icon: ReceiptText,
  },
  {
    num: '۰۲',
    href: '/features#inventory',
    title: 'مدیریت موجودی ویترین',
    description: 'کنترل هوشمند موجودی قطعات، کدگذاری اختصاصی و رصد لحظه‌ای هر گرم طلای فروشگاه.',
    tag: 'کد اختصاصی',
    Icon: Package,
  },
  {
    num: '۰۳',
    href: '/features#accounting',
    title: 'حسابداری دوگانه پیشرفته',
    description: 'تفکیک هم‌زمان حساب ریالی و وزنی، سود واقعی فروش و گزارش‌های آماده سامانه مودیان.',
    tag: 'ریالی و وزنی',
    Icon: Calculator,
  },
  {
    num: '۰۴',
    href: '/features#crm',
    title: 'مدیریت ارتباط با مشتری',
    description: 'پرونده خرید مشتریان، یادآور سررسیدها و ارسال پیامک خودکار فاکتور دیجیتال با نام گالری.',
    tag: 'پیامک خودکار',
    Icon: Users,
  },
];

export function PlatformHardwareSection() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('dashboard');
  const [tabLoading, setTabLoading] = useState(false);
  const [goldRate18k, setGoldRate18k] = useState<number>(5_180_000);
  const tabTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (tabTimerRef.current !== null) {
        window.clearTimeout(tabTimerRef.current);
      }
    };
  }, []);

  const handleTabChange = (nextTab: PreviewTab) => {
    if (nextTab === activeTab) return;
    setActiveTab(nextTab);
    setTabLoading(true);
    if (tabTimerRef.current !== null) {
      window.clearTimeout(tabTimerRef.current);
    }
    tabTimerRef.current = window.setTimeout(() => {
      setTabLoading(false);
    }, 180);
  };

  const adjustRate = (delta: number) => {
    setGoldRate18k((prev) => Math.min(8_500_000, Math.max(3_500_000, prev + delta)));
  };

  // Real-time recalculated dashboard totals driven by interactive 18K rate stepper
  const todayBreakdown = calculateGoldInvoice({
    weightGrams: 64.82,
    karat: 18,
    goldRate18kToman: goldRate18k,
    ojratType: 'percent',
    ojratValue: 13,
    profitPercent: 7,
    vatPercent: 9,
  });

  return (
    <section className="cv-section relative atelier-silk-canvas py-20 sm:py-28 px-4 sm:px-6 overflow-x-clip">
      <div className="relative z-10 mx-auto max-w-7xl space-y-16 sm:space-y-24">
        {/* Top Split: Editorial Copy + Live Interactive Obsidian Monitor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Right: Editorial Copy */}
          <Reveal x={18} y={0} className="lg:col-span-5 space-y-7 text-center lg:text-right">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#9b6c0e]">
              <span className="h-[1px] w-7 bg-[#d9a528]" aria-hidden="true" />
              <span>پیشخوان یکپارچه نسل جدید</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-black leading-[1.24] text-[#042119]">
              راهکار یکپارچه مدیریت طلافروشی با{' '}
              <span className="gold-text-gradient">زرمیداس</span>
            </h2>

            <p className="text-base leading-8 text-[#3f584f]">
              از ثبت فروش و وزن‌کشی مستقیم روی ترازو تا حسابداری وزنی و تحلیل سود خالص، همه در یک محیط سریع، فارسی و بی‌نقص کنار دست شماست.
            </p>

            {/* Architectural 3-Column Pillars */}
            <div className="grid grid-cols-3 border-y border-[#e6decb] divide-x divide-x-reverse divide-[#e6decb] py-4">
              <div className="px-2 text-center lg:text-right">
                <Diamond className="mx-auto lg:mx-0 h-4 w-4 text-[#bd8818]" aria-hidden="true" />
                <p className="mt-2 font-display text-xs sm:text-sm font-extrabold text-[#042119]">
                  رابط کاربری اصیل
                </p>
                <p className="mt-0.5 text-[11px] text-[#556b63]">یادگیری در ۱۵ دقیقه</p>
              </div>
              <div className="px-2 sm:px-3 text-center lg:text-right">
                <Zap className="mx-auto lg:mx-0 h-4 w-4 text-[#bd8818]" aria-hidden="true" />
                <p className="mt-2 font-display text-xs sm:text-sm font-extrabold text-[#042119]">
                  سرعت فوق‌العاده
                </p>
                <p className="mt-0.5 text-[11px] text-[#556b63]">پایدار در اوج شلوغی</p>
              </div>
              <div className="px-2 sm:px-3 text-center lg:text-right">
                <ShieldCheck className="mx-auto lg:mx-0 h-4 w-4 text-[#0b4738]" aria-hidden="true" />
                <p className="mt-2 font-display text-xs sm:text-sm font-extrabold text-[#042119]">
                  امنیت بانکی
                </p>
                <p className="mt-0.5 text-[11px] text-[#556b63]">بکاپ دوگانه روزانه</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                href="/features"
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full emerald-surface px-7 text-sm font-bold text-white shadow-[0_14px_28px_-12px_rgba(4,33,25,0.55)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>مشاهده امکانات بیشتر</span>
                <ArrowLeft
                  className="h-4 w-4 text-[#f4d67c] transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/demo"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#d9ceb5] bg-white px-6 text-sm font-bold text-[#042119] transition-colors hover:border-[#bd8818] hover:text-[#9b6c0e]"
              >
                تست زنده پیشخوان
              </Link>
            </div>
          </Reveal>

          {/* Left: Interactive Obsidian Desktop Monitor */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[28px] border border-[#d5c7a7]/70 bg-[#0b1b16] p-2.5 sm:p-3.5 shadow-[0_24px_52px_-24px_rgba(4,33,25,0.42)]">
              {/* Monitor Top Chrome with Live Interactive 18K Gold Rate Stepper */}
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-[11px] text-white/80">
                <div className="flex items-center gap-2.5">
                  <span className="font-display font-bold text-[#f4d67c]">پیشخوان زرمیداس</span>
                  <span className="text-white/25">|</span>
                  <span className="font-mono text-[10px] text-white/55 hidden sm:inline">
                    panel.zarmidas.ir
                  </span>
                </div>

                {/* Live Interactive 18K Rate Control */}
                <div className="flex items-center gap-1.5 rounded-full border border-[#e7be4d]/30 bg-white/[0.06] px-2.5 py-1">
                  <span className="text-[10px] text-white/70">نرخ ۱۸ عیار:</span>
                  <button
                    type="button"
                    onClick={() => adjustRate(-50_000)}
                    aria-label="کاهش نرخ لحظه‌ای طلا"
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#e7be4d] hover:text-[#042119] transition-colors cursor-pointer"
                  >
                    <Minus className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <span className="font-bold text-[#f4d67c] tabular-nums min-w-[78px] text-center">
                    {formatToman(goldRate18k)}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustRate(50_000)}
                    aria-label="افزایش نرخ لحظه‌ای طلا"
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#e7be4d] hover:text-[#042119] transition-colors cursor-pointer"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Inner Live Interactive Dashboard App */}
              <div className="overflow-hidden rounded-[20px] bg-[#fcfbf7] grid grid-cols-1 sm:grid-cols-12 min-h-[360px] border border-white/10">
                {/* Right Sidebar inside Monitor (RTL) */}
                <div className="sm:col-span-4 emerald-surface p-3.5 text-white flex flex-col justify-between gap-4">
                  <div>
                    <div className="px-2 pb-3 border-b border-white/10">
                      <p className="font-display text-xs font-extrabold text-[#f4d67c]">
                        گالری طلا و جواهر مهر
                      </p>
                      <p className="mt-0.5 text-[10px] text-white/60">شعبه مرکزی · صندوق ۱</p>
                    </div>
                    <div
                      role="tablist"
                      aria-label="بخش‌های پیش‌نمایش پنل زرمیداس"
                      className="mt-3 flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0"
                    >
                      {PREVIEW_TABS.map(({ id, label, Icon }) => {
                        const isSelected = activeTab === id;
                        return (
                          <button
                            key={id}
                            role="tab"
                            type="button"
                            aria-selected={isSelected}
                            onClick={() => handleTabChange(id)}
                            className={cn(
                              'relative flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer',
                              isSelected ? 'text-[#042119] font-bold' : 'text-white/75 hover:text-white'
                            )}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="platform-monitor-tab"
                                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                className="absolute inset-0 rounded-xl bg-gradient-to-l from-[#fcfbf7] to-[#f4e9cc] shadow-sm"
                              />
                            )}
                            <Icon className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
                            <span className="relative z-10">{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="hidden sm:block rounded-xl border border-[#e7be4d]/25 bg-black/25 p-3 text-[11px]">
                    <div className="flex items-center justify-between text-white/75">
                      <span>ترازو پیشخوان</span>
                      <span className="font-bold text-[#9ef0c9]">متصل</span>
                    </div>
                    <p
                      dir="ltr"
                      className="mt-1.5 text-left font-mono text-xs font-bold text-[#f4d67c] tabular-nums"
                    >
                      3.750 g — RS232
                    </p>
                  </div>
                </div>

                {/* Main Monitor Canvas */}
                <div className="sm:col-span-8 p-4 sm:p-5 flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    {tabLoading ? (
                      <motion.div
                        key={`skeleton-${activeTab}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.12 }}
                      >
                        <MonitorTabSkeleton tab={activeTab} />
                      </motion.div>
                    ) : activeTab === 'dashboard' && (
                      <motion.div
                        key="dashboard"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <div className="rounded-xl border border-[#e6decb] bg-white p-3">
                            <p className="text-[10px] text-[#556b63]">فروش امروز (آنی)</p>
                            <p className="mt-1 font-display text-sm sm:text-[15px] font-black text-[#042119] tabular-nums">
                              <bdi dir="ltr">{formatToman(todayBreakdown.netPayable)}</bdi>
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#0b4738] font-semibold">
                              تومان · ۱۴ فاکتور
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#e6decb] bg-white p-3">
                            <p className="text-[10px] text-[#556b63]">وزن فروش‌رفته</p>
                            <p className="mt-1 font-display text-sm sm:text-[15px] font-black text-[#042119] tabular-nums">
                              <bdi dir="ltr">۶۴٫۸۲۰</bdi> گرم
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#9b6c0e] font-semibold">
                              عیار ۷۵۰ خالص
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#e6decb] bg-white p-3">
                            <p className="text-[10px] text-[#556b63]">سود خالص امروز</p>
                            <p className="mt-1 font-display text-sm sm:text-[15px] font-black text-[#0b4738] tabular-nums">
                              <bdi dir="ltr">{formatToman(todayBreakdown.profitAmount)}</bdi>
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#556b63]">سود ۷٪ قانونی</p>
                          </div>
                        </div>

                        <div className="rounded-xl border border-[#e6decb] bg-white p-4">
                          <div className="flex items-center justify-between mb-3">
                            <p className="font-display text-xs font-extrabold text-[#042119]">
                              روند فروش وزنی هفته جاری (گرم)
                            </p>
                            <span className="text-[11px] font-bold text-[#0b4738]">
                              +۱۸٪ نسبت به هفته قبل
                            </span>
                          </div>
                          <div className="grid grid-cols-6 items-end gap-2.5 h-32 pt-2">
                            {WEEKLY_BARS.map((bar, idx) => (
                              <div
                                key={bar.day}
                                className="flex flex-col items-center gap-1.5 h-full justify-end"
                              >
                                <span className="text-[10px] font-semibold text-[#556b63] tabular-nums hidden sm:inline">
                                  {bar.grams}
                                </span>
                                <div className="w-full max-w-[30px] rounded-t-lg bg-[#f3eee2] h-full flex items-end overflow-hidden">
                                  <motion.div
                                    initial={{ scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{
                                      duration: 0.45,
                                      delay: idx * 0.05,
                                      ease: [0.16, 1, 0.3, 1],
                                    }}
                                    style={{ height: `${bar.value}%`, transformOrigin: 'bottom' }}
                                    className={cn(
                                      'w-full rounded-t-lg',
                                      idx === WEEKLY_BARS.length - 1
                                        ? 'gold-button-surface'
                                        : 'bg-[#073126]'
                                    )}
                                  />
                                </div>
                                <span className="text-[11px] font-bold text-[#294139]">
                                  {bar.day}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {!tabLoading && activeTab === 'sales' && (
                      <motion.div
                        key="sales"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-display text-xs font-extrabold text-[#042119]">
                            آخرین فاکتورهای ثبت‌شده امروز
                          </p>
                          <span className="text-[10px] text-[#9b6c0e] font-semibold">
                            محاسبه بر پایه نرخ انتخابی
                          </span>
                        </div>
                        {SAMPLE_TODAY_SALES.map((row) => {
                          const inv = calculateGoldInvoice({
                            weightGrams: row.weightGrams,
                            karat: 18,
                            goldRate18kToman: goldRate18k,
                            ojratType: 'percent',
                            ojratValue: row.ojratPercent,
                            profitPercent: 7,
                            vatPercent: 9,
                          });
                          return (
                            <div
                              key={row.code}
                              className="flex items-center justify-between rounded-xl border border-[#e6decb] bg-white px-3.5 py-3 text-xs"
                            >
                              <div>
                                <p className="font-display font-bold text-[#042119]">{row.item}</p>
                                <p className="mt-0.5 text-[11px] text-[#556b63] tabular-nums">
                                  کد {row.code} · {row.weightLabel} · ساعت {row.time}
                                </p>
                              </div>
                              <span className="font-display font-black text-[#0b4738] tabular-nums">
                                {formatToman(inv.netPayable)} ت
                              </span>
                            </div>
                          );
                        })}
                      </motion.div>
                    )}

                    {!tabLoading && activeTab === 'inventory' && (
                      <motion.div
                        key="inventory"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <p className="font-display text-xs font-extrabold text-[#042119]">
                          خلاصه موجودی تفکیک‌شده ویترین
                        </p>
                        {[
                          { group: 'گردنبند و سرویس', count: '۴۸ قطعه', weight: '۵۴۲٫۳۰۰ گرم', share: 76 },
                          { group: 'انگشتر و حلقه ست', count: '۹۲ قطعه', weight: '۳۶۸٫۱۵۰ گرم', share: 62 },
                          { group: 'النگو و دستبند', count: '۶۴ قطعه', weight: '۶۱۲٫۸۰۰ گرم', share: 88 },
                        ].map((cat, idx) => (
                          <div
                            key={cat.group}
                            className="rounded-xl border border-[#e6decb] bg-white p-3.5"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-display font-bold text-[#042119]">
                                {cat.group}
                              </span>
                              <span className="tabular-nums font-semibold text-[#556b63]">
                                {cat.count} · {cat.weight}
                              </span>
                            </div>
                            <div className="mt-2 h-2 w-full rounded-full bg-[#efe9dc] overflow-hidden">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.45, delay: idx * 0.06 }}
                                style={{ width: `${cat.share}%`, transformOrigin: 'right' }}
                                className="h-full rounded-full bg-gradient-to-l from-[#073126] to-[#bd8818]"
                              />
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {!tabLoading && activeTab === 'accounting' && (
                      <motion.div
                        key="accounting"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                      >
                        <p className="font-display text-xs font-extrabold text-[#042119]">
                          تراز هم‌زمان ریالی و وزنی (پایه ۱۸ عیار)
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-xl border border-[#e6decb] bg-white p-4">
                            <p className="text-[11px] text-[#556b63]">موجودی طلای کل فروشگاه</p>
                            <p className="mt-1.5 font-display text-lg font-black text-[#042119] tabular-nums">
                              ۱٬۵۲۳٫۲۵۰ گرم
                            </p>
                            <p className="mt-1 text-[11px] text-[#0b4738]">بدون مغایرت انبار</p>
                          </div>
                          <div className="rounded-xl border border-[#e6decb] bg-white p-4">
                            <p className="text-[11px] text-[#556b63]">مانده حساب بنکداران</p>
                            <p className="mt-1.5 font-display text-lg font-black text-[#9b6c0e] tabular-nums">
                              ۴۲٫۶۰۰ گرم
                            </p>
                            <p className="mt-1 text-[11px] text-[#556b63]">
                              قابل تسویه وزنی یا ریالی
                            </p>
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#f2f8f5] border border-[#cfe5da] p-3.5 text-xs text-[#042119] flex items-center justify-between">
                          <span className="font-display font-bold">
                            گزارش سامانه مودیان و مالیات اجرت
                          </span>
                          <span className="font-extrabold text-[#0b4738]">تراز و آماده ارسال</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-4 flex items-center justify-between border-t border-[#e6decb] pt-3 text-xs">
                    <span className="text-[#556b63]">
                      نرخ بالا را تغییر دهید تا کل اعداد زنده محاسبه شوند
                    </span>
                    <Link
                      href="/demo"
                      className="inline-flex items-center gap-1 font-display font-extrabold text-[#042119] hover:text-[#9b6c0e] transition-colors shrink-0"
                    >
                      <span>دموی کامل</span>
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Middle 4 Editorial Architectural Cards Row */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_CARDS.map(({ num, href, title, description, tag, Icon }) => (
              <Link
                key={title}
                href={href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#e6decb] bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d9a528] hover:shadow-[0_24px_48px_-24px_rgba(4,33,25,0.24)]"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-l from-transparent via-[#d9a528] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6decb] bg-[#fcfbf7] text-[#042119] transition-all duration-300 group-hover:border-[#042119] group-hover:bg-[#042119] group-hover:text-[#f4d67c]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="text-left">
                      <span className="block font-display text-lg font-black text-[#d9a528]/55 group-hover:text-[#bd8818] transition-colors tabular-nums">
                        {num}
                      </span>
                      <span className="text-[10px] font-bold text-[#778b84]">{tag}</span>
                    </div>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-extrabold text-[#042119]">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#4f665e]">{description}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#f2ece0] pt-4 text-xs font-bold text-[#042119] group-hover:text-[#9b6c0e]">
                  <span>مشاهده جزئیات</span>
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </Reveal>

        {/* Hardware Connectivity Split ("ابزارهای پیشخوان، کنار زرمیداس") */}
        <Reveal delay={0.06}>
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 rounded-[32px] border border-[#e3d9c3] bg-[#f5f1e6] p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-34px_rgba(4,33,25,0.2)]">
            {/* Right Copy */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-right">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#9b6c0e]">
                <Link2 className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
                <span>اتصال سخت‌افزاری مستقیم بدون واسطه</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-[#042119] leading-[1.28]">
                ابزارهای پیشخوان، در هماهنگی کامل با زرمیداس
              </h3>

              <p className="text-sm sm:text-base leading-8 text-[#3f584f]">
                ترازوهای زرگری، بارکدخوان لیزری و چاپگر لیبل دم‌موشی به‌صورت مستقیم و بدون نیاز به نرم‌افزار جانبی به زرمیداس متصل می‌شوند تا سرعت و دقت پیشخوان شما به اوج برسد.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {[
                  { label: 'اتصال مستقیم ترازو', Icon: Scale },
                  { label: 'خوانش بارکد و QR', Icon: CheckCircle2 },
                  { label: 'چاپ لیبل دم‌موشی', Icon: CheckCircle2 },
                ].map(({ label, Icon }) => (
                  <li
                    key={label}
                    className="flex items-center justify-center lg:justify-start gap-2 rounded-2xl border border-[#e2d8c0] bg-[#fcfbf7] px-3.5 py-3 text-xs font-bold text-[#042119]"
                  >
                    <Icon className="h-4 w-4 text-[#0b4738] shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Left Hardware Studio Photo + Precision Scale Readout Strip */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-[#dcd0b6] bg-[#fcfbf7] shadow-inner">
                <SkeletonImage
                  src={counterHardwareImg}
                  alt="ترازوی دقیق زرگری، بارکدخوان و چاپگر لیبل سازگار با نرم‌افزار زرمیداس"
                  fill
                  quality={78}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#042119] px-4 py-3 text-xs text-white">
                <span className="text-white/80">پشتیبانی از ۹۵٪ تجهیزات بازار ایران (محک، پند، Zebra، TSC)</span>
                <span dir="ltr" className="font-mono text-[11px] font-bold text-[#f4d67c]">
                  RS232 · USB · LAN
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Deep Royal Obsidian-Emerald Conversion Banner */}
        <Reveal delay={0.08}>
          <div className="relative overflow-hidden rounded-[30px] emerald-surface emerald-architectural-grid border border-[#e7be4d]/30 px-6 py-9 sm:px-10 sm:py-10 text-white shadow-[0_20px_44px_-20px_rgba(4,33,25,0.52)]">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-l from-transparent via-[#f4d67c]/75 to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-5 text-center md:text-right">
                <div className="hidden sm:block relative h-20 w-24 overflow-hidden rounded-2xl border border-[#e7be4d]/45 shrink-0 shadow-lg">
                  <SkeletonImage
                    src={footerVelvetImg}
                    alt="جواهرات طلا و زمرد"
                    fill
                    quality={75}
                    sizes="96px"
                    skeletonTone="dark"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-black text-white">
                    آماده‌اید مدیریت گالری خود را به سطح اول بازار برسانید؟
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-white/75">
                    همین حالا برای تجربه دموی زنده و دریافت مشاوره اختصاصی رایگان با کارشناسان زرمیداس اقدام کنید.
                  </p>
                </div>
              </div>

              <Link
                href="/demo#booking"
                className="group inline-flex h-13 items-center justify-center gap-2.5 rounded-full gold-button-surface px-8 text-sm font-extrabold text-[#042119] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>درخواست مشاوره رایگان</span>
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
