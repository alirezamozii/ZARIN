'use client';

import { useEffect, useState } from 'react';
import {
  Star,
  ChevronRight,
  ChevronLeft,
  Diamond,
  Crown,
  Quote,
  Award,
  Gem,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Reveal } from '@/components/motion/MotionProvider';
import { TESTIMONIALS } from '@/lib/site-data';
import { cn } from '@/lib/utils';

const SEAL_ICONS = [Gem, Crown, Diamond, Award, ShieldCheck, Sparkles];

export function TestimonialsSection() {
  const [featuredIndex, setFeaturedIndex] = useState(1);
  const [paused, setPaused] = useState(false);

  const total = TESTIMONIALS.length;
  const visibleIndices = [
    (featuredIndex - 1 + total) % total,
    featuredIndex,
    (featuredIndex + 1) % total,
    (featuredIndex + 2) % total,
  ];

  const handleNext = () => setFeaturedIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setFeaturedIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="cv-section relative bg-[#fcfbf7] py-20 sm:py-28 px-4 sm:px-6 overflow-x-clip"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 55% at 50% 10%, rgba(236, 198, 92, 0.14) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#9b6c0e]">
            <Diamond className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
            <span>نظرات مشتریان و گالری‌داران</span>
          </div>

          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-black leading-[1.24] text-[#042119]">
            آنچه طلافروشان درباره{' '}
            <span className="gold-text-gradient">زرمیداس</span> می‌گویند
          </h2>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm text-[#4f665e]">
            <div className="flex items-center gap-0.5 text-[#d9a528]" aria-label="امتیاز ۴٫۹ از ۵">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <bdi dir="ltr" className="font-display font-extrabold text-[#042119] tabular-nums">
              ۴٫۹ از ۵
            </bdi>
            <span className="text-[#c5b99d]">|</span>
            <span>اعتماد بیش از ۵٬۲۴۰ طلافروش فعال در سراسر کشور</span>
          </div>
        </Reveal>

        {/* Interactive Auto-Advancing Carousel Grid */}
        <div className="relative mt-14 sm:mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {visibleIndices.map((dataIdx, slotIdx) => {
              const item = TESTIMONIALS[dataIdx];
              const isFeatured = slotIdx === 1;
              const SealIcon = SEAL_ICONS[dataIdx % SEAL_ICONS.length];

              return (
                <article
                  key={`${item.id}-${slotIdx}`}
                  onClick={() => setFeaturedIndex(dataIdx)}
                  className={cn(
                    'relative cursor-pointer rounded-[26px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300',
                    isFeatured
                      ? 'emerald-surface text-white border-2 border-[#e7be4d]/65 shadow-[0_22px_46px_-20px_rgba(4,33,25,0.52)] lg:-translate-y-3'
                      : 'bg-white border border-[#e3d9c3] text-[#042119] hover:border-[#d9a528] shadow-sm'
                  )}
                >
                  <div>
                    {/* Top Row: Sculpted Gallery Seal + Inline Crown / Quote */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={cn(
                            'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 shadow-sm',
                            isFeatured
                              ? 'border-[#f4d67c] bg-white/10 text-[#f4d67c]'
                              : 'border-[#e3d2a6] emerald-surface text-[#f4d67c]'
                          )}
                          aria-hidden="true"
                        >
                          <SealIcon className="h-5 w-5" />
                        </div>

                        <div>
                          <h3
                            className={cn(
                              'font-display text-base font-black',
                              isFeatured ? 'text-white' : 'text-[#042119]'
                            )}
                          >
                            {item.name}
                          </h3>
                          <p
                            className={cn(
                              'mt-0.5 text-xs font-bold',
                              isFeatured ? 'text-[#f4d67c]' : 'text-[#0b4738]'
                            )}
                          >
                            {item.gallery}
                          </p>
                          <p
                            className={cn(
                              'text-[11px]',
                              isFeatured ? 'text-white/65' : 'text-[#778b84]'
                            )}
                          >
                            {item.city}
                          </p>
                        </div>
                      </div>

                      {isFeatured ? (
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl gold-button-surface text-[#042119] shadow-sm"
                          aria-hidden="true"
                        >
                          <Crown className="h-4 w-4" />
                        </span>
                      ) : (
                        <Quote
                          className="h-6 w-6 shrink-0 text-[#d9a528]/35"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {/* 5 Stars */}
                    <div
                      className="mt-5 flex items-center gap-0.5 text-[#e6b325]"
                      aria-label={`امتیاز ${item.rating} از ۵`}
                    >
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star key={star} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>

                    {/* Authentic Quote */}
                    <p
                      className={cn(
                        'mt-3.5 text-sm leading-7',
                        isFeatured ? 'text-white/90' : 'text-[#3f584f]'
                      )}
                    >
                      «{item.quote}»
                    </p>
                  </div>

                  {/* Verified Outcome Footer */}
                  <div
                    className={cn(
                      'mt-6 flex items-center gap-2 border-t pt-4 text-xs font-extrabold',
                      isFeatured
                        ? 'border-white/15 text-[#f4d67c]'
                        : 'border-[#efe8d7] text-[#0b4738]'
                    )}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.metric}</span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Crisp Navigation Controls */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="نظر قبلی"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d9ceb5] bg-white text-[#042119] shadow-sm transition-all hover:border-[#bd8818] hover:bg-[#042119] hover:text-[#f4d67c] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="انتخاب نظر مشتری">
              {TESTIMONIALS.map((t, idx) => {
                const active = idx === featuredIndex;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`نمایش نظر ${t.name}`}
                    onClick={() => setFeaturedIndex(idx)}
                    className={cn(
                      'h-2.5 rounded-full transition-all duration-200 cursor-pointer',
                      active
                        ? 'w-9 bg-[#042119]'
                        : 'w-2.5 bg-[#d6ccb5] hover:bg-[#bd8818]'
                    )}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="نظر بعدی"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d9ceb5] bg-white text-[#042119] shadow-sm transition-all hover:border-[#bd8818] hover:bg-[#042119] hover:text-[#f4d67c] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
