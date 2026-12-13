'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronDown,
  Package,
  TrendingUp,
  ShieldCheck,
  Users,
  Lock,
  ArrowLeft,
  Diamond,
  BookOpen,
} from 'lucide-react';
import { Reveal } from '@/components/motion/MotionProvider';
import { FAQ_ITEMS } from '@/lib/site-data';
import { cn } from '@/lib/utils';
import faqGuideImg from '@/src/assets/images/faq_gold_guide_1797101682287.jpg';

const FAQ_ICONS = {
  package: Package,
  trending: TrendingUp,
  shield: ShieldCheck,
  users: Users,
  lock: Lock,
};

export function FaqSection() {
  const homeFaqs = FAQ_ITEMS.slice(0, 5);
  const [openId, setOpenId] = useState<string>(homeFaqs[0].id);

  return (
    <section className="cv-section relative atelier-pearl-canvas pt-20 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 border-t border-[#e6decb] overflow-x-clip">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#9b6c0e]">
            <Diamond className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
            <span>پاسخ شفاف به پرسش‌های شما</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-black leading-[1.24] text-[#042119]">
            سوالات متداول درباره{' '}
            <span className="gold-text-gradient">زرمیداس</span>
          </h2>
          <p className="mt-3.5 text-base leading-8 text-[#3f584f]">
            پاسخ مهم‌ترین سوالات درباره انتقال اطلاعات، اتصال ترازو، محاسبه مالیات اتحادیه و امنیت داده‌های فروشگاه شما.
          </p>
        </Reveal>

        {/* Two-Column FAQ Layout */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-10">
          {/* Right Column: Bespoke Emerald-Gold Guide Frame + Direct Links */}
          <Reveal x={18} y={0} className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[30px] border border-[#dfd4ba] bg-[#fcfbf7] p-5 sm:p-6 shadow-[0_24px_54px_-28px_rgba(4,33,25,0.22)]">
              <div className="relative aspect-square w-full max-w-[340px] mx-auto overflow-hidden rounded-[22px] border border-[#e6decb] bg-[#f8f4ea]">
                <Image
                  src={faqGuideImg}
                  alt="دفترچه راهنمای تخصصی نرم‌افزار طلافروشی زرمیداس"
                  fill
                  quality={78}
                  sizes="(min-width: 1024px) 340px, 90vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <div className="mt-6 text-center space-y-2.5">
                <h3 className="font-display text-lg font-black text-[#042119]">
                  پرسش تخصصی دیگری دارید؟
                </h3>
                <p className="text-sm leading-7 text-[#4f665e]">
                  تمامی پاسخ‌های تکمیلی و آموزش‌های گام‌به‌گام اتصال تجهیزات در مرکز راهنمای زرمیداس آماده است.
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/faq"
                    className="group inline-flex h-11 items-center justify-center gap-2 rounded-full emerald-surface px-5 text-xs sm:text-sm font-bold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span>همه سوالات متداول</span>
                    <ArrowLeft
                      className="h-4 w-4 text-[#f4d67c] transition-transform duration-200 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/guide"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#d9ceb5] bg-white px-5 text-xs sm:text-sm font-bold text-[#042119] transition-colors hover:border-[#bd8818] hover:text-[#9b6c0e]"
                  >
                    <BookOpen className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
                    <span>راهنمای محصول</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Left Column: Zero-Jank CSS Grid-Row Accordion List */}
          <Reveal x={-18} y={0} delay={0.06} className="lg:col-span-7 space-y-3.5">
            {homeFaqs.map((item, idx) => {
              const Icon = FAQ_ICONS[item.icon];
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  className={cn(
                    'rounded-[22px] border bg-[#fcfbf7] transition-all duration-300',
                    isOpen
                      ? 'border-[#d9a528] bg-white shadow-[0_22px_44px_-26px_rgba(4,33,25,0.24)]'
                      : 'border-[#dfd5be] hover:border-[#ccb98c]'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-6 text-right cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors duration-200',
                          isOpen
                            ? 'emerald-surface text-[#f4d67c] border border-[#e7be4d]/45'
                            : 'bg-[#f5f1e6] text-[#042119] border border-[#e6decb]'
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-[11px] font-bold text-[#9b6c0e]">
                          {item.categoryLabel} · ۰{idx + 1}
                        </span>
                        <span className="mt-0.5 block font-display text-sm sm:text-base font-extrabold text-[#042119] leading-7">
                          {item.question}
                        </span>
                      </div>
                    </div>

                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 text-[#778b84] transition-transform duration-200',
                        isOpen && 'rotate-180 text-[#042119]'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    className="accordion-grid"
                    data-open={isOpen ? 'true' : 'false'}
                  >
                    <div className="accordion-inner">
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pr-[4.75rem] sm:pr-[5.25rem] text-sm leading-8 text-[#3f584f]">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
