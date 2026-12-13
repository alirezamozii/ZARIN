import { NextRequest, NextResponse } from 'next/server';
import {
  normalizeDigits,
  validateIranianMobile,
  validateRequiredText,
} from '@/lib/validation';
import { createDemoLead } from '@/lib/server-store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      fullName?: string;
      galleryName?: string;
      phone?: string;
      city?: string;
      plan?: string;
      preferredTime?: string;
    };

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const galleryName = typeof body.galleryName === 'string' ? body.galleryName.trim() : '';
    const phoneRaw = typeof body.phone === 'string' ? body.phone : '';
    const city = typeof body.city === 'string' ? body.city.trim() : 'تهران';
    const plan = typeof body.plan === 'string' ? body.plan.trim() : 'pro';
    const preferredTime =
      typeof body.preferredTime === 'string' ? body.preferredTime.trim() : '۱۰ تا ۱۴';

    const errors: Record<string, string> = {};
    const nameCheck = validateRequiredText(fullName, 'نام و نام خانوادگی');
    if (!nameCheck.valid) errors.fullName = nameCheck.error!;

    const galCheck = validateRequiredText(galleryName, 'نام گالری یا طلافروشی');
    if (!galCheck.valid) errors.galleryName = galCheck.error!;

    const phoneCheck = validateIranianMobile(phoneRaw);
    if (!phoneCheck.valid) errors.phone = phoneCheck.error!;

    const cityCheck = validateRequiredText(city, 'شهر');
    if (!cityCheck.valid) errors.city = cityCheck.error!;

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: 'لطفاً فیلدهای الزامی را به‌درستی تکمیل کنید.', errors }, { status: 400 });
    }

    const record = createDemoLead({
      fullName,
      galleryName,
      phone: normalizeDigits(phoneRaw).replace(/[\s-]/g, ''),
      city,
      plan,
      preferredTime,
    });

    return NextResponse.json(
      {
        ok: true,
        trackingCode: record.trackingCode,
        createdAt: record.createdAt,
        message: 'درخواست دموی اختصاصی شما با موفقیت ثبت شد.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'خطا در پردازش درخواست دمو.' }, { status: 400 });
  }
}
