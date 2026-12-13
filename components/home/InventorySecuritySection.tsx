'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  TrendingUp,
  QrCode,
  Boxes,
  Printer,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  Diamond,
  Lock,
} from 'lucide-react';
import { Reveal } from '@/components/motion/MotionProvider';
import jewelryShowcaseImg from '@/src/assets/images/jewelry_showcase_gold_1797101680979.jpg';

const SECONDARY_TILES = [
  {
    num: '۰۳',
    title: 'مدیریت موجودی ویترین',
    description:
      'کنترل لحظه‌ای موجودی قطعات به تفکیک ویترین و گاوصندوق با هشدار خودکار کسری و انبارگردانی ۳۰ دقیقه‌ای.',
    stat: 'تطبیق ۱۰۰٪ وزنی',
    Icon: Boxes,
  },
  {
    num: '۰۴',
    title: 'فاکتور رسمی ۵ ثانیه‌ای',
    description:
      'صدور فاکتور چاپی A5/حرارتی و ارسال هم‌زمان نسخه دیجیتال با لوگوی اختصاصی گالری از طریق پیامک.',
    stat: 'چاپ + پیامک آنی',
    Icon: Printer,
  },
  {
    num: '۰۵',
    title: 'باشگاه و پرونده مشتریان',
    description:
      'ثبت تاریخچه خریدها، تفکیک مانده حساب ریالی و گرمی و یادآوری هوشمند مناسبت‌ها و سررسیدها.',
    stat: 'رشد ۴۸٪ خرید مجدد',
    Icon: Users,
  },
];

export function InventorySecuritySection() {
  return (
    <section className="cv-section relative atelier-pearl-canvas py-20 sm:py-28 px-4 sm:px-6 border-y border-[#e6decb] overflow-x-clip">
      <div className="mx-auto max-w-7xl space-y-12 sm:space-y-16">
        {/* Top Editorial Showcase Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Right Headline */}
          <Reveal x={18} y={0} className="lg:col-span-6 space-y-6 text-center lg:text-right">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#9b6c0e]">
              <Diamond className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
              <span>ویژگی‌های اختصاصی صنعت طلا و جواهر</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-black leading-[1.24] text-[#042119]">
              همه محصولات کد دارند؛
              <span className="block mt-1 gold-text-gradient">همه موجودی دارند!</span>
            </h2>

            <p className="text-base leading-8 text-[#3f584f] max-w-xl mx-auto lg:mx-0">
              با زرمیداس، قیمت هر قطعه در ویترین بر اساس نرخ لحظه‌ای طلا و فرمول رسمی اتحادیه به‌روز می‌شود تا در شلوغ‌ترین ساعات بازار نیز خیالتان از بابت قیمت و موجودی کاملاً راحت باشد.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs font-bold text-[#042119]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#dfd4ba] bg-[#fcfbf7] px-4 py-2">
                <CheckCircle2 className="h-4 w-4 text-[#0b4738]" aria-hidden="true" />
                <span>پشتیبانی از عیار ۱۸، ۲۱ و ۲۴</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#dfd4ba] bg-[#fcfbf7] px-4 py-2">
                <CheckCircle2 className="h-4 w-4 text-[#0b4738]" aria-hidden="true" />
                <span>محاسبه خودکار طلای تعویضی</span>
              </span>
            </div>
          </Reveal>

          {/* Left Luxury Arch Jewelry Showcase Framed in Double Hairline Bevel */}
          <Reveal x={-18} y={0} delay={0.08} className="lg:col-span-6">
            <div className="rounded-[32px] border border-[#d9cca9] bg-[#fcfbf7] p-2.5 shadow-[0_28px_60px_-28px_rgba(4,33,25,0.28)]">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[24px] bg-[#042119]">
                <Image
                  src={jewelryShowcaseImg}
                  alt="نمایش ویترین طلا و جواهر با کدگذاری هوشمند زرمیداس"
                  fill
                  quality={78}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                {/* Crisp Corner Tag Overlay */}
                <div className="absolute bottom-3.5 right-3.5 left-3.5 sm:left-auto flex items-center justify-between sm:justify-start gap-4 rounded-2xl bg-[#042119]/95 border border-[#e7be4d]/35 px-4 py-3 text-white shadow-lg">
                  <div>
                    <p className="text-[10px] text-[#f4d67c] font-bold">کد قطعه ویترین A1</p>
                    <p className="font-display text-xs sm:text-sm font-extrabold mt-0.5">
                      سرویس برلیان ایتالیایی · ۱۵٫۸۴۰ گرم
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-[#9ef0c9] shrink-0">
                    ZM-5091
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* True Asymmetric 12-Column Luxury Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bento Tile 1 (Featured Dark Obsidian-Emerald — 7 Cols) */}
          <Reveal className="lg:col-span-7">
            <div className="h-full relative overflow-hidden rounded-[28px] emerald-surface emerald-architectural-grid border border-[#e7be4d]/30 p-7 sm:p-8 text-white shadow-[0_24px_54px_-24px_rgba(4,33,25,0.52)] flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#e7be4d]/45 bg-[#e7be4d]/10 text-[#f4d67c]">
                  <TrendingUp className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="font-display text-2xl font-black text-[#f4d67c]/35 tabular-nums">
                  ۰۱
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-[1.65rem] font-black text-white">
                  قیمت لحظه‌ای طلا و فرمول رسمی اتحادیه
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-7 text-white/75 max-w-xl">
                  اتصال خودکار به نرخ لحظه‌ای طلای ۱۸، ۲۱، ۲۴ عیار و انواع سکه با محاسبه دقیق اجرت، سود فروشنده و ۹٪ مالیات ارزش افزوده صرفاً بر اجرت و سود.
                </p>
              </div>

              {/* Miniature Live Market Ticker Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3">
                  <p className="text-[11px] text-white/65">طلای ۱۸ عیار (۷۵۰)</p>
                  <p className="mt-1 font-display text-base font-black text-[#f4d67c] tabular-nums">
                    ۵٬۱۸۰٬۰۰۰
                  </p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3">
                  <p className="text-[11px] text-white/65">طلای ۲۴ عیار (۹۹۹)</p>
                  <p className="mt-1 font-display text-base font-black text-white tabular-nums">
                    ۶٬۹۰۶٬۶۶۷
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-2xl border border-[#9ef0c9]/25 bg-[#0b4738]/55 px-4 py-3">
                  <p className="text-[11px] text-[#9ef0c9]">مالیات قانونی</p>
                  <p className="mt-1 font-display text-sm font-extrabold text-white">
                    ۹٪ فقط اجرت و سود
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bento Tile 2 (Sculpted Alabaster Tag Preview — 5 Cols) */}
          <Reveal delay={0.07} className="lg:col-span-5">
            <div className="h-full rounded-[28px] border border-[#dfd5be] bg-[#fcfbf7] p-7 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_18px_40px_-28px_rgba(4,33,25,0.2)]">
              <div className="flex items-start justify-between">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#042119] text-[#f4d67c] border border-[#e7be4d]/40">
                  <QrCode className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="font-display text-2xl font-black text-[#d9a528]/45 tabular-nums">
                  ۰۲
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl sm:text-2xl font-black text-[#042119]">
                  کد محصول هوشمند و لیبل دم‌موشی
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-[#4f665e]">
                  برای هر قطعه یک شناسنامه دیجیتال و بارکد اختصاصی صادر می‌شود تا هنگام فروش، تنها با یک اسکن تمامی مشخصات وزن و اجرت فراخوانی شود.
                </p>
              </div>

              {/* Tactile Miniature Jeweler's Barcode Tag Preview */}
              <div className="rounded-2xl border border-dashed border-[#c9921a]/60 bg-white p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs font-extrabold text-[#042119]">ZM-2088 · 750</p>
                  <p className="mt-1 text-xs font-bold text-[#4f665e] tabular-nums">
                    وزن: ۳٫۷۵۰ گرم · اجرت ۱۸٪
                  </p>
                </div>
                <div className="flex items-center gap-[2px] h-8 px-2.5 rounded-lg bg-[#f5f1e6] border border-[#e6decb]" aria-hidden="true">
                  <span className="w-[2px] h-5 bg-[#042119]" />
                  <span className="w-[1px] h-5 bg-[#042119]" />
                  <span className="w-[3px] h-5 bg-[#042119]" />
                  <span className="w-[1px] h-5 bg-[#042119]" />
                  <span className="w-[2px] h-5 bg-[#042119]" />
                  <span className="w-[3px] h-5 bg-[#042119]" />
                  <span className="w-[1px] h-5 bg-[#042119]" />
                  <span className="w-[2px] h-5 bg-[#042119]" />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bento Row 2: Three Balanced Architectural Tiles (4 Cols Each) */}
          {SECONDARY_TILES.map(({ num, title, description, stat, Icon }, idx) => (
            <Reveal key={title} delay={idx * 0.05} className="lg:col-span-4">
              <div className="group h-full rounded-[26px] border border-[#dfd5be] bg-[#fcfbf7] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#d9a528] hover:shadow-[0_22px_44px_-24px_rgba(4,33,25,0.22)]">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#042119] text-[#f4d67c] border border-[#e7be4d]/40 transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xl font-black text-[#d9a528]/50 tabular-nums">
                      {num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-black text-[#042119]">{title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#4f665e]">{description}</p>
                </div>
                <div className="mt-5 border-t border-[#ece5d5] pt-3.5 text-xs font-extrabold text-[#0b4738]">
                  {stat}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Sculpted Security Guarantee Vault Monolith */}
        <Reveal delay={0.08}>
          <div className="relative overflow-hidden rounded-[30px] border border-[#d5c397] bg-[#fcfbf7] p-6 sm:p-9 lg:p-10 shadow-[0_24px_54px_-28px_rgba(4,33,25,0.24)]">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-right">
                {/* Double-Bezel Sculpted Gold & Emerald Vault Crest */}
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-[26px] emerald-surface border-2 border-[#e7be4d] shadow-[0_18px_36px_-14px_rgba(4,33,25,0.55)]">
                  <ShieldCheck className="h-11 w-11 text-[#f4d67c]" aria-hidden="true" />
                  <span className="absolute -bottom-2 -left-2 flex h-8 w-8 items-center justify-center rounded-full gold-button-surface text-[#042119] border-2 border-[#fcfbf7]">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-black text-[#042119]">
                    خرید مطمئن، بدون نگرانی از خطا یا مغایرت!
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#4f665e] max-w-2xl leading-7">
                    با ثبت غیرقابل‌حذف تمامی تراکنش‌ها، تعریف سطح دسترسی برای هر فروشنده و رمزنگاری استاندارد AES-256، کنترل هر سوت طلای فروشگاه همیشه در دستان شماست.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm font-bold text-[#042119]">
                    {[
                      'رمزنگاری بانکی AES-256',
                      'ردیابی دقیق ویرایش و ابطال',
                      'پشتیبان‌گیری خودکار دوگانه',
                    ].map((point) => (
                      <span key={point} className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-[#bd8818] shrink-0" aria-hidden="true" />
                        <span>{point}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href="/features#security"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full emerald-surface px-7 text-sm font-bold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>جزئیات امنیتی زرمیداس</span>
                <ArrowLeft
                  className="h-4 w-4 text-[#f4d67c] transition-transform duration-200 group-hover:-translate-x-1"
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
