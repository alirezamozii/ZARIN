'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Check, Loader2 } from 'lucide-react';
import {
  validateEmail,
  validateIranianMobile,
  validateRequiredText,
} from '@/lib/validation';

export function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('پشتیبانی فنی و تجهیزات');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Record<string, string> = {};

    const nameCheck = validateRequiredText(name, 'نام و نام خانوادگی');
    if (!nameCheck.valid) next.name = nameCheck.error!;

    const phoneCheck = validateIranianMobile(phone);
    if (!phoneCheck.valid) next.phone = phoneCheck.error!;

    if (email.trim()) {
      const emailCheck = validateEmail(email);
      if (!emailCheck.valid) next.email = emailCheck.error!;
    }

    const msgCheck = validateRequiredText(message, 'متن پیام', 10);
    if (!msgCheck.valid) next.message = msgCheck.error!;

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });
      const data = (await res.json()) as {
        ticketId?: string;
        error?: string;
        errors?: Record<string, string>;
      };
      if (!res.ok) {
        setErrors(data.errors ?? { message: data.error ?? 'خطا در ثبت پیام.' });
        return;
      }
      setTicketId(data.ticketId ?? 'SUP-14040');
    } catch {
      setErrors({ message: 'ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (ticketId) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-[#cde6db] bg-[#f2f9f6] p-8 text-center space-y-4"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full emerald-surface text-[#f3cf68]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-black text-[#083d2f]">پیام شما با موفقیت ثبت شد</h2>
        <p className="text-sm leading-7 text-[#395249]">
          شماره تیکت پشتیبانی شما <strong className="font-mono text-[#b57f10]">{ticketId}</strong> است. همکاران ما در کمتر از ۱۵ دقیقه با شما تماس می‌گیرند.
        </p>
        <button
          type="button"
          onClick={() => {
            setTicketId(null);
            setName('');
            setPhone('');
            setEmail('');
            setMessage('');
          }}
          className="inline-flex h-10 items-center rounded-full border border-[#083d2f] px-6 text-xs font-bold text-[#083d2f] cursor-pointer"
        >
          ارسال پیام جدید
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#e6decb] bg-white p-6 sm:p-8 space-y-4"
    >
      <h2 className="text-xl font-black text-[#083d2f]">ارسال پیام به تیم پشتیبانی و فروش</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-bold text-[#2f473f]">
            نام و نام خانوادگی *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm focus:border-[#c48e1a] focus:bg-white focus:outline-none"
          />
          {errors.name && <p role="alert" className="text-xs text-[#c9413b]">{errors.name}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="block text-xs font-bold text-[#2f473f]">
            شماره موبایل *
          </label>
          <input
            id="contact-phone"
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09123456789"
            className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm tabular-nums focus:border-[#c48e1a] focus:bg-white focus:outline-none"
          />
          {errors.phone && <p role="alert" className="text-xs text-[#c9413b]">{errors.phone}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-bold text-[#2f473f]">
            ایمیل (اختیاری)
          </label>
          <input
            id="contact-email"
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@gallery.ir"
            className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm focus:border-[#c48e1a] focus:bg-white focus:outline-none"
          />
          {errors.email && <p role="alert" className="text-xs text-[#c9413b]">{errors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-subject" className="block text-xs font-bold text-[#2f473f]">
            واحد مربوطه
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm font-semibold text-[#083d2f] focus:border-[#c48e1a] focus:bg-white focus:outline-none"
          >
            <option>پشتیبانی فنی و تجهیزات</option>
            <option>مشاوره خرید و تعرفه سازمانی</option>
            <option>انتقال اطلاعات از نرم‌افزار قبلی</option>
            <option>همکاری و نمایندگی استان‌ها</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-bold text-[#2f473f]">
          شرح پیام *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="سوال یا نیاز فروشگاه خود را بنویسید..."
          className="w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] p-3.5 text-sm focus:border-[#c48e1a] focus:bg-white focus:outline-none"
        />
        {errors.message && <p role="alert" className="text-xs text-[#c9413b]">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-shimmer inline-flex h-12 w-full items-center justify-center gap-2 rounded-full emerald-surface text-sm font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 disabled:opacity-70 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-[#f4d67c]" aria-hidden="true" />
            <span>در حال ارسال پیام...</span>
          </>
        ) : (
          <span>ارسال پیام به پشتیبانی ۲۴ ساعته</span>
        )}
      </button>
    </form>
  );
}

export function CopyInfoButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`کپی ${label}`}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e6decb] bg-white text-[#083d2f] hover:border-[#c48e1a] cursor-pointer"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[#0e634d]" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
