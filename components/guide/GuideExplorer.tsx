'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Cpu,
  Calculator,
  Scale,
  Wallet,
  FileCheck2,
  ArrowLeft,
} from 'lucide-react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { GUIDE_ARTICLES, HARDWARE_COMPATIBILITY } from '@/lib/site-data';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  { id: 'all', label: 'همه راهنماها' },
  { id: 'start', label: 'شروع سریع' },
  { id: 'hardware', label: 'اتصال تجهیزات' },
  { id: 'invoice', label: 'صدور فاکتور' },
  { id: 'accounting', label: 'حسابداری وزنی' },
  { id: 'security', label: 'امنیت و دسترسی' },
] as const;

const FEATURED_TOPICS = [
  {
    articleId: 'fast-invoice-exchange',
    title: 'محاسبه فاکتور طلا',
    desc: 'فرمول دقیق ارزش طلا، اجرت ساخت، سود فروشنده و ۹٪ مالیات ارزش افزوده با مثال عددی.',
    Icon: Calculator,
  },
  {
    articleId: 'dual-weight-accounting',
    title: 'نسیه و اقساط طلایی',
    desc: 'ثبت مانده حساب مشتری به گرم طلای ۱۸ عیار، تسویه به نرخ روز و یادآوری سررسید پیامکی.',
    Icon: Wallet,
  },
  {
    articleId: 'scale-barcode-setup',
    title: 'ترازو و چاپگر لیبل',
    desc: 'راهنمای اتصال مستقیم ترازوهای RS232/USB، بارکدخوان و طراحی برچسب دم‌موشی طلا.',
    Icon: Scale,
  },
  {
    articleId: 'permissions-audit',
    title: 'امنیت و سامانه مودیان',
    desc: 'تفکیک سطح دسترسی فروشندگان، ردیابی ویرایش فاکتور و ساختار قانونی صورتحساب الکترونیک.',
    Icon: FileCheck2,
  },
];

export function GuideExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [activeId, setActiveId] = useState<string>(GUIDE_ARTICLES[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDE_ARTICLES.filter((art) => {
      const matchCat = category === 'all' || art.category === category;
      const matchQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.steps.some((s) => s.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [query, category]);

  const activeArticle =
    filtered.find((a) => a.id === activeId) ?? filtered[0] ?? null;

  const handleSelectFeatured = (articleId: string) => {
    setQuery('');
    setCategory('all');
    setActiveId(articleId);
  };

  return (
    <div className="space-y-12">
      {/* 4 Spotlight Quick-Jump Guild Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURED_TOPICS.map(({ articleId, title, desc, Icon }) => {
          const isSelected = activeArticle?.id === articleId;
          return (
            <button
              key={articleId}
              type="button"
              onClick={() => handleSelectFeatured(articleId)}
              className="text-right cursor-pointer"
            >
              <SpotlightCard
                className={cn(
                  'h-full rounded-[24px] border p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1',
                  isSelected
                    ? 'emerald-surface border-[#e7be4d] text-white shadow-[0_22px_48px_-20px_rgba(4,33,25,0.52)]'
                    : 'border-[#e5dac2] bg-white text-[#052b20] hover:border-[#d9a528] shadow-sm'
                )}
              >
                <div className="relative z-10 space-y-3">
                  <span
                    className={cn(
                      'inline-flex h-11 w-11 items-center justify-center rounded-2xl',
                      isSelected
                        ? 'bg-[#f4d67c]/15 border border-[#f4d67c]/40 text-[#f4d67c]'
                        : 'bg-[#f2f8f5] text-[#052b20] border border-[#dcece4]'
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2
                    className={cn(
                      'font-display text-base font-black',
                      isSelected ? 'text-white' : 'text-[#052b20]'
                    )}
                  >
                    {title}
                  </h2>
                  <p
                    className={cn(
                      'text-xs leading-6',
                      isSelected ? 'text-white/75' : 'text-[#556b63]'
                    )}
                  >
                    {desc}
                  </p>
                </div>
              </SpotlightCard>
            </button>
          );
        })}
      </div>

      {/* Search & Category Filter */}
      <div className="rounded-[26px] border border-[#e5dac2] bg-white p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="relative">
          <Search
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#778b84]"
            aria-hidden="true"
          />
          <label htmlFor="guide-search" className="sr-only">
            جستجو در راهنمای محصول زرمیداس
          </label>
          <input
            id="guide-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در آموزش‌ها (مثلاً: ترازو، لیبل، تعویض طلا، سامانه مودیان)..."
            className="h-12 w-full rounded-full border border-[#dfd5c0] bg-[#fbf8f0] pr-11 pl-4 text-sm text-[#052b20] focus:border-[#bd8818] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="فیلتر موضوع راهنما">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={category === cat.id}
              onClick={() => setCategory(cat.id)}
              className={cn(
                'rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer',
                category === cat.id
                  ? 'emerald-surface text-[#f4d67c] shadow-sm'
                  : 'bg-[#f6f1e4] text-[#395249] hover:bg-[#ede4cf]'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Article Split Reader */}
      {filtered.length === 0 ? (
        <div className="rounded-[28px] border border-[#e5dac2] bg-white p-10 text-center space-y-3">
          <p className="font-display text-base font-extrabold text-[#052b20]">
            مقاله‌ای با عبارت «{query}» یافت نشد.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
            className="inline-flex h-10 items-center rounded-full emerald-surface px-5 text-xs font-bold text-white cursor-pointer"
          >
            نمایش همه راهنماها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Article List */}
          <div className="lg:col-span-5 space-y-3">
            {filtered.map((art) => {
              const selected = activeArticle?.id === art.id;
              return (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => setActiveId(art.id)}
                  className={cn(
                    'w-full rounded-2xl border p-5 text-right transition-all cursor-pointer',
                    selected
                      ? 'border-[#052b20] bg-[#f1f8f5] shadow-sm'
                      : 'border-[#e5dac2] bg-white hover:border-[#d9a528]'
                  )}
                >
                  <div className="flex items-center justify-between text-xs text-[#9b6c0e] font-bold">
                    <span>{art.categoryLabel}</span>
                    <span className="text-[#778b84] font-normal">{art.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-extrabold text-[#052b20]">
                    {art.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-[#556b63]">{art.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Active Article Content */}
          {activeArticle && (
            <article className="lg:col-span-7 rounded-[28px] border border-[#e5dac2] bg-white p-6 sm:p-9 space-y-6 shadow-sm">
              <div className="border-b border-[#efe8d7] pb-5">
                <p className="inline-flex items-center gap-2 text-xs font-bold text-[#9b6c0e]">
                  <BookOpen className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
                  <span>{activeArticle.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </p>
                <h2 className="mt-2.5 font-display text-2xl font-black text-[#052b20] leading-snug">
                  {activeArticle.title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-[#556b63]">{activeArticle.summary}</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-sm font-black text-[#052b20]">مراحل اجرا:</h3>
                <ol className="space-y-3.5">
                  {activeArticle.steps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3.5 rounded-2xl bg-[#fbf8f0] border border-[#ede5d2] p-4 text-sm leading-7 text-[#294139]"
                    >
                      <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full emerald-surface font-display text-xs font-black text-[#f4d67c] shrink-0">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-[#e6d3a0] bg-[#fdfaf2] p-5 flex items-start gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 text-[#bd8818] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-xs font-black text-[#052b20]">
                    نکته تخصصی تیم استقرار زرمیداس
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-7 text-[#465e55]">
                    {activeArticle.tip}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end pt-1">
                <Link
                  href={`/guide/${activeArticle.id}`}
                  className="inline-flex items-center gap-1.5 font-display text-xs font-black text-[#052b20] hover:text-[#9b6c0e] transition-colors"
                >
                  <span>مشاهده صفحه اختصاصی این راهنما</span>
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}
        </div>
      )}

      {/* Hardware Compatibility Matrix */}
      <section className="rounded-[28px] border border-[#e5dac2] bg-white p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl emerald-surface text-[#f4d67c]">
            <Cpu className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-xl font-black text-[#052b20]">
              فهرست تجهیزات فروشگاهی سازگار با زرمیداس
            </h2>
            <p className="text-xs text-[#556b63]">
              بدون نیاز به تعویض سخت‌افزار فعلی فروشگاه شما
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-right text-sm">
            <thead>
              <tr className="border-b border-[#e5dac2] bg-[#fbf8f0]">
                <th className="px-4 py-3.5 font-display font-extrabold text-[#052b20]">نوع تجهیز</th>
                <th className="px-4 py-3.5 font-display font-extrabold text-[#052b20]">برندها و مدل‌های پشتیبانی‌شده</th>
                <th className="px-4 py-3.5 font-display font-extrabold text-[#052b20]">روش اتصال</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe8d7]">
              {HARDWARE_COMPATIBILITY.map((row) => (
                <tr key={row.category} className="hover:bg-[#fdfaf2] transition-colors">
                  <td className="px-4 py-3.5 font-bold text-[#052b20]">{row.category}</td>
                  <td className="px-4 py-3.5 text-[#395249]">{row.brands}</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#0b4738]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{row.connection}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Deep Royal Emerald Bottom Conversion Banner */}
      <section className="rounded-[30px] emerald-surface emerald-architectural-grid border border-[#e7be4d]/30 p-8 sm:p-12 text-center text-white shadow-[0_28px_60px_-24px_rgba(4,33,25,0.55)]">
        <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
          زرمیداس را روی کار فروشگاه خودتان ببینید
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-white/75 max-w-xl mx-auto">
          فاکتور دقیق، حساب وزنی شفاف و اتصال مستقیم ترازو را همین حالا بدون نیاز به نصب تجربه کنید.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/demo"
            className="btn-shimmer inline-flex h-12 items-center gap-2 rounded-full gold-button-surface px-7 text-sm font-black text-[#052b20]"
          >
            <span>تجربه دموی زنده</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/auth"
            className="inline-flex h-12 items-center rounded-full border border-white/25 bg-white/10 px-7 text-sm font-bold text-white hover:bg-white/15 transition-colors"
          >
            ثبت‌نام ۱۴ روز رایگان
          </Link>
        </div>
      </section>
    </div>
  );
}
