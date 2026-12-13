'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ChevronDown, ArrowLeft } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/site-data';
import { cn } from '@/lib/utils';

const FAQ_CATEGORIES = [
  { id: 'all', label: 'همه پرسش‌ها' },
  { id: 'setup', label: 'راه‌اندازی و انتقال' },
  { id: 'accounting', label: 'قیمت‌گذاری و حسابداری' },
  { id: 'hardware', label: 'سخت‌افزار و پایداری' },
  { id: 'pricing', label: 'تعرفه و اشتراک' },
  { id: 'security', label: 'امنیت و حریم خصوصی' },
] as const;

export function FaqCenter() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchCat = category === 'all' || item.category === category;
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-[#e6decb] bg-white p-5 sm:p-6 space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7a8d86]"
            aria-hidden="true"
          />
          <label htmlFor="faq-search" className="sr-only">
            جستجو در سوالات متداول زرمیداس
          </label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="سوال خود را جستجو کنید (مثلاً: مودیان، آفلاین، ترازو، تست رایگان)..."
            className="h-12 w-full rounded-2xl border border-[#dfd5c0] bg-[#faf8f3] pr-11 pl-4 text-sm text-[#10241d] focus:border-[#c48e1a] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="دسته‌بندی سوالات متداول">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={category === cat.id}
              onClick={() => setCategory(cat.id)}
              className={cn(
                'rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer',
                category === cat.id
                  ? 'emerald-surface text-white'
                  : 'bg-[#faf8f3] text-[#395249] hover:bg-[#f1ead9]'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#e6decb] bg-white p-10 text-center space-y-3">
          <p className="text-base font-extrabold text-[#083d2f]">
            پاسخی مطابق جستجوی «{query}» پیدا نشد.
          </p>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-2 rounded-full emerald-surface px-6 text-xs font-bold text-white"
          >
            <span>پرسش مستقیم از پشتیبانی ۲۴ ساعته</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={cn(
                  'rounded-2xl border bg-white transition-colors',
                  isOpen ? 'border-[#d9a528]' : 'border-[#e6decb]'
                )}
              >
                <h2>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-right cursor-pointer"
                  >
                    <div>
                      <span className="block text-[11px] font-bold text-[#9d6f0d]">
                        {item.categoryLabel}
                      </span>
                      <span className="mt-0.5 block text-sm sm:text-base font-extrabold text-[#083d2f]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 text-[#083d2f] shrink-0 transition-transform duration-200',
                        isOpen && 'rotate-180 text-[#c48e1a]'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h2>
                {isOpen && (
                  <div className="border-t border-[#f2ece0] px-6 pb-5 pt-4 text-sm leading-8 text-[#465e55]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
