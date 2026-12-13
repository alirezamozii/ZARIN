import { NextRequest, NextResponse } from 'next/server';
import {
  normalizeDigits,
  validateEmail,
  validateIranianMobile,
  validateRequiredText,
} from '@/lib/validation';
import { createSupportTicket } from '@/lib/server-store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      phone?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phoneRaw = typeof body.phone === 'string' ? body.phone : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject =
      typeof body.subject === 'string' ? body.subject.trim() : 'پشتیبانی فنی و تجهیزات';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const errors: Record<string, string> = {};
    const nameCheck = validateRequiredText(name, 'نام و نام خانوادگی');
    if (!nameCheck.valid) errors.name = nameCheck.error!;

    const phoneCheck = validateIranianMobile(phoneRaw);
    if (!phoneCheck.valid) errors.phone = phoneCheck.error!;

    if (email) {
      const emailCheck = validateEmail(email);
      if (!emailCheck.valid) errors.email = emailCheck.error!;
    }

    const msgCheck = validateRequiredText(message, 'شرح پیام', 10);
    if (!msgCheck.valid) errors.message = msgCheck.error!;

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: 'لطفاً خطاهای فرم را بررسی کنید.', errors }, { status: 400 });
    }

    const record = createSupportTicket({
      name,
      phone: normalizeDigits(phoneRaw).replace(/[\s-]/g, ''),
      email: email || undefined,
      subject,
      message,
    });

    return NextResponse.json(
      {
        ok: true,
        ticketId: record.ticketId,
        createdAt: record.createdAt,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'خطا در ثبت تیکت پشتیبانی.' }, { status: 400 });
  }
}
