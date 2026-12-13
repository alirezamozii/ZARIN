import { NextRequest, NextResponse } from 'next/server';
import { normalizeDigits, validateIranianMobile } from '@/lib/validation';
import { authenticateUser, findUserByPhone } from '@/lib/server-store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { phone?: string; password?: string };
    const phoneRaw = typeof body.phone === 'string' ? body.phone : '';
    const password = typeof body.password === 'string' ? body.password : '';

    const phoneCheck = validateIranianMobile(phoneRaw);
    if (!phoneCheck.valid) {
      return NextResponse.json({ error: phoneCheck.error }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'رمز عبور باید حداقل ۶ کاراکتر باشد.' }, { status: 400 });
    }

    const phone = normalizeDigits(phoneRaw).replace(/[\s-]/g, '');
    const existing = findUserByPhone(phone);

    if (existing) {
      const authed = authenticateUser(phone, password);
      if (!authed) {
        return NextResponse.json(
          { error: 'رمز عبور واردشده برای این شماره موبایل نادرست است.' },
          { status: 401 }
        );
      }
      return NextResponse.json(
        {
          ok: true,
          accountId: authed.accountId,
          galleryName: authed.galleryName,
        },
        { status: 200 }
      );
    }

    // Allow seamless demo login for newly visiting gallery owners who haven't registered yet
    return NextResponse.json(
      {
        ok: true,
        accountId: `DEMO-${phone.slice(-4)}`,
        galleryName: 'گالری طلا و جواهر زرمیداس (حالت دمو)',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: 'خطا در ورود به حساب کاربری.' }, { status: 400 });
  }
}
