'use client';

import {
  Box,
  Scale,
  Calculator,
  FileText,
  Wallet,
  BarChart3,
  Diamond,
  Headphones,
  Zap,
  ShieldCheck,
} from 'lucide-react';
import { Reveal } from '@/components/motion/MotionProvider';
import { WORKFLOW_STEPS } from '@/lib/site-data';
import { cn } from '@/lib/utils';

const STEP_ICONS = {
  box: Box,
  scale: Scale,
  calculator: Calculator,
  fileText: FileText,
  wallet: Wallet,
  barChart: BarChart3,
};

const SYSTEM_PILLARS = [
  { title: 'رابط کاربری مدرن و فارسی', subtitle: 'طراحی‌شده ویژه گالری‌داران', Icon: Diamond },
  { title: 'پشتیبانی تخصصی ۲۴ ساعته', subtitle: 'همراه شما حتی روزهای تعطیل', Icon: Headphones },
  { title: 'سرعت فوق‌العاده و پایداری', subtitle: 'عملکرد آفلاین و آنلاین بدون وقفه', Icon: Zap },
  { title: 'امنیت بانکی و بکاپ دوگانه', subtitle: 'حفاظت کامل از سرمایه و داده‌ها', Icon: ShieldCheck },
];

export function WorkflowTimelineSection() {
  return (
    <section className="cv-section relative atelier-pearl-canvas py-20 sm:py-28 px-4 sm:px-6 border-y border-[#e6decb] overflow-x-clip">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#9b6c0e]">
            <Diamond className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
            <span>فرایند کار با زرمیداس</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-black leading-[1.24] text-[#042119]">
            یک مسیر ساده، برای مدیریت حرفه‌ای{' '}
            <span className="gold-text-gradient">فروش</span>
          </h2>
          <p className="mt-3.5 text-base leading-8 text-[#3f584f]">
            از ثبت اولیه کالا و چاپ لیبل تا وزن‌کشی روی ترازو، صدور فاکتور رسمی و تحلیل سود خالص در شش گام شفاف.
          </p>
        </Reveal>

        {/* Golden Spine Zigzag Timeline (Strictly 1 DOM Node Per Step) */}
        <div className="relative mt-16 sm:mt-20">
          {/* Desktop Center Spine */}
          <div
            className="hidden md:block absolute right-1/2 top-4 bottom-4 w-[2px] translate-x-1/2 bg-gradient-to-b from-[#0b4738] via-[#d9a528] to-[#042119]"
            aria-hidden="true"
          />

          <ol className="space-y-6 md:space-y-9">
            {WORKFLOW_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[step.icon];
              const isRightCard = idx % 2 === 0; // In RTL, column 1 is Right, column 3 is Left

              return (
                <li key={step.number}>
                  <Reveal
                    x={isRightCard ? 20 : -20}
                    y={12}
                    delay={idx * 0.04}
                    className="grid grid-cols-1 md:grid-cols-[1fr_92px_1fr] items-center gap-4 md:gap-0"
                  >
                    {/* Single Step Card — Ordered Right on Even Steps, Left on Odd Steps */}
                    <div
                      className={cn(
                        'order-2',
                        isRightCard
                          ? 'md:order-1 md:pl-8'
                          : 'md:order-3 md:pr-8'
                      )}
                    >
                      <div className="group relative overflow-hidden rounded-[24px] border border-[#dfd5be] bg-[#fcfbf7] p-5 sm:p-6 shadow-[0_18px_40px_-28px_rgba(4,33,25,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d9a528] hover:shadow-[0_24px_48px_-24px_rgba(4,33,25,0.28)]">
                        <div
                          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-l from-transparent via-[#d9a528] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                        <div className="flex items-start gap-4">
                          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl emerald-surface text-[#f4d67c] border border-[#e7be4d]/45 shadow-sm transition-transform duration-200 group-hover:scale-105">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="md:hidden inline-flex h-6 w-6 items-center justify-center rounded-full gold-button-surface font-display text-[11px] font-black text-[#042119] tabular-nums">
                                {step.number}
                              </span>
                              <h3 className="font-display text-base sm:text-lg font-black text-[#042119]">
                                {step.title}
                              </h3>
                            </div>
                            <p className="mt-2 text-sm leading-7 text-[#4f665e]">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Desktop Center Double-Bezel Emerald-Gold Medallion */}
                    <div className="hidden md:flex md:order-2 flex-col items-center justify-center relative z-10">
                      <div className="flex h-13 w-13 items-center justify-center rounded-full border-2 border-[#d9a528] bg-[#042119] font-display text-sm font-black text-[#f4d67c] shadow-[0_10px_24px_-8px_rgba(4,33,25,0.5)] tabular-nums">
                        {step.number}
                      </div>
                    </div>

                    {/* Opposite Empty Balance Column on Desktop */}
                    <div
                      className={cn(
                        'hidden md:block',
                        isRightCard ? 'md:order-3' : 'md:order-1'
                      )}
                      aria-hidden="true"
                    />
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Bottom Deep Royal Obsidian-Emerald Architectural Pillar Bar */}
        <Reveal delay={0.08} className="mt-16 sm:mt-20">
          <div className="relative overflow-hidden rounded-[30px] emerald-surface emerald-architectural-grid border border-[#e7be4d]/30 p-7 sm:p-10 text-white shadow-[0_28px_60px_-24px_rgba(4,33,25,0.55)]">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-l from-transparent via-[#f4d67c]/75 to-transparent"
              aria-hidden="true"
            />
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="font-display text-xl sm:text-2xl font-black text-white">
                یک سیستم یکپارچه، برای رشد پایدار کسب‌وکار شما
              </h3>
              <p className="mt-2 text-sm text-white/75">
                زرمیداس، همراه مطمئن طلافروشان برای مدیریت هوشمندانه، شفاف و بدون دغدغه
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-5 border-t border-white/12 pt-8">
              {SYSTEM_PILLARS.map(({ title, subtitle, Icon }) => (
                <div key={title} className="flex flex-col items-center text-center gap-2.5 px-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e7be4d]/40 bg-white/[0.06] text-[#f4d67c]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs sm:text-sm font-extrabold text-white">
                    {title}
                  </span>
                  <span className="text-[11px] text-white/65 leading-5">{subtitle}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
