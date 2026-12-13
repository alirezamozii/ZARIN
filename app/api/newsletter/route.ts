import { NextRequest, NextResponse } from 'next/server';
import { validateEmail } from '@/lib/validation';
import { saveNewsletter } from '@/lib/server-store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string };
    const email = typeof body.email === 'string' ? body.email : '';
    const check = validateEmail(email);
    if (!check.valid) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }
    const { record, alreadyExists } = saveNewsletter(email);
    return NextResponse.json(
      {
        ok: true,
        alreadyExists,
        email: record.email,
        message: alreadyExists
          ? 'نشانی ایمیل شما پیش‌تر در خبرنامه زرمیداس ثبت شده است.'
          : 'عضویت شما در خبرنامه تخصصی زرمیداس با موفقیت ثبت شد.',
      },
      { status: alreadyExists ? 200 : 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'درخواست نامعتبر است. لطفاً دوباره تلاش کنید.' },
      { status: 400 }
    );
  }
}
