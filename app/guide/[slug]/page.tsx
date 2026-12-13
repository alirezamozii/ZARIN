import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowLeft, BookOpen, CheckCircle2, Lightbulb } from 'lucide-react';
import { GUIDE_ARTICLES } from '@/lib/site-data';

const SLUG_TO_ARTICLE_ID: Record<string, string> = {
  'gold-invoice-calculation': 'fast-invoice-exchange',
  'gold-credit-installments': 'dual-weight-accounting',
  'scale-label-printer-setup': 'scale-barcode-setup',
  'moadian-security-permissions': 'permissions-audit',
  'quick-start-5min': 'quick-start-5min',
};

function findArticle(slug: string) {
  const mappedId = SLUG_TO_ARTICLE_ID[slug] ?? slug;
  return GUIDE_ARTICLES.find((a) => a.id === mappedId) ?? null;
}

export function generateStaticParams() {
  return Object.keys(SLUG_TO_ARTICLE_ID).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) {
    return { title: 'مقاله یافت نشد' };
  }
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/guide/${slug}` },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) {
    notFound();
  }

  return (
    <div className="atelier-silk-canvas py-14 sm:py-20 px-4 sm:px-6">
      <article className="mx-auto max-w-4xl space-y-10">
        <div className="space-y-4">
          <Link
            href="/guide"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#9b6c0e] hover:text-[#052b20] transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>بازگشت به مرکز راهنمای محصول</span>
          </Link>

          <p className="inline-flex items-center gap-2 text-xs font-bold text-[#9b6c0e]">
            <BookOpen className="h-4 w-4 text-[#bd8818]" aria-hidden="true" />
            <span>{article.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </p>

          <h1 className="font-display text-3xl sm:text-4xl font-black text-[#052b20] leading-snug">
            {article.title}
          </h1>
          <p className="text-base leading-8 text-[#465e55]">{article.summary}</p>
        </div>

        <section className="rounded-[28px] border border-[#e5dac2] bg-white p-6 sm:p-9 space-y-5 shadow-sm">
          <h2 className="font-display text-lg font-black text-[#052b20]">
            مراحل گام‌به‌گام اجرا در زرمیداس
          </h2>
          <ol className="space-y-4">
            {article.steps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-2xl border border-[#ede5d2] bg-[#fbf8f0] p-4 sm:p-5 text-sm sm:text-[15px] leading-8 text-[#294139]"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full emerald-surface font-display text-xs font-black text-[#f4d67c]">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="rounded-2xl border border-[#e6d3a0] bg-[#fdfaf2] p-5 flex items-start gap-3.5">
            <Lightbulb className="mt-0.5 h-5 w-5 text-[#bd8818] shrink-0" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-display text-xs font-black text-[#052b20]">
                نکته تخصصی تیم استقرار زرمیداس
              </p>
              <p className="text-sm leading-7 text-[#465e55]">{article.tip}</p>
            </div>
          </div>
        </section>

        <section className="rounded-[28px] emerald-surface border border-[#e7be4d]/30 p-7 sm:p-9 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-right">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f4d67c]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>آماده تجربه عملی هستید؟</span>
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-black text-white">
              همین الان در پیشخوان زنده زرمیداس امتحان کنید
            </h2>
          </div>
          <Link
            href="/demo"
            className="btn-shimmer inline-flex h-12 items-center gap-2 rounded-full gold-button-surface px-7 text-sm font-black text-[#052b20] whitespace-nowrap shrink-0"
          >
            <span>ورود به دموی زنده</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </article>
    </div>
  );
}
