import { NextRequest, NextResponse } from 'next/server';
import { normalizeDigits, validateIranianMobile } from '@/lib/validation';
import { findUserByPhone, issueOtp, verifyOtp } from '@/lib/server-store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      action?: 'send' | 'verify';
      phone?: string;
      code?: string;
    };

    const phoneRaw = typeof body.phone === 'string' ? body.phone : '';
    const phoneCheck = validateIranianMobile(phoneRaw);
    if (!phoneCheck.valid) {
      return NextResponse.json({ error: phoneCheck.error }, { status: 400 });
    }

    const phone = normalizeDigits(phoneRaw).replace(/[\s-]/g, '');

    if (body.action === 'verify') {
      const code = normalizeDigits(typeof body.code === 'string' ? body.code : '').trim();
      if (!/^\d{5}$/.test(code)) {
        return NextResponse.json({ error: 'کد تأیید باید ۵ رقم باشد.' }, { status: 400 });
      }
      const isValid = verifyOtp(phone, code);
      if (!isValid) {
        return NextResponse.json({ error: 'کد تأیید نادرست یا منقضی شده است.' }, { status: 401 });
      }
      const existingUser = findUserByPhone(phone);
      return NextResponse.json(
        {
          ok: true,
          verified: true,
          accountId: existingUser?.accountId ?? `OTP-${phone.slice(-4)}`,
          galleryName: existingUser?.galleryName ?? 'گالری طلا و جواهر شما',
        },
        { status: 200 }
      );
    }

    const { code, expiresInSeconds } = issueOtp(phone);
    return NextResponse.json(
      {
        ok: true,
        sent: true,
        expiresInSeconds,
        previewCode: code,
        message: 'کد تأیید ۵ رقمی با موفقیت صادر شد.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: 'خطا در سرویس ارسال کد پیامکی.' }, { status: 400 });
  }
}
