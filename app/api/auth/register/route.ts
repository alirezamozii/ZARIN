import { NextRequest, NextResponse } from 'next/server';
import {
  normalizeDigits,
  validateIranianCompanyId,
  validateIranianMobile,
  validateIranianNationalId,
  validateRequiredText,
} from '@/lib/validation';
import { registerUserAccount } from '@/lib/server-store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      entityType?: 'individual' | 'legal';
      fullName?: string;
      galleryName?: string;
      phone?: string;
      nationalOrCompanyId?: string;
      password?: string;
    };

    const entityType = body.entityType === 'legal' ? 'legal' : 'individual';
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const galleryName = typeof body.galleryName === 'string' ? body.galleryName.trim() : '';
    const phoneRaw = typeof body.phone === 'string' ? body.phone : '';
    const idRaw = typeof body.nationalOrCompanyId === 'string' ? body.nationalOrCompanyId : '';
    const password = typeof body.password === 'string' ? body.password : '';

    const errors: Record<string, string> = {};
    const nameCheck = validateRequiredText(fullName, 'نام و نام خانوادگی');
    if (!nameCheck.valid) errors.fullName = nameCheck.error!;

    const galCheck = validateRequiredText(galleryName, 'نام گالری یا شرکت');
    if (!galCheck.valid) errors.galleryName = galCheck.error!;

    const phoneCheck = validateIranianMobile(phoneRaw);
    if (!phoneCheck.valid) errors.phone = phoneCheck.error!;

    const idCheck =
      entityType === 'legal'
        ? validateIranianCompanyId(idRaw)
        : validateIranianNationalId(idRaw);
    if (!idCheck.valid) errors.nationalOrCompanyId = idCheck.error!;

    if (password.length < 6) {
      errors.password = 'رمز عبور باید حداقل ۶ کاراکتر باشد.';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: 'اطلاعات واردشده معتبر نیست.', errors }, { status: 400 });
    }

    const result = registerUserAccount({
      entityType,
      fullName,
      galleryName,
      phone: normalizeDigits(phoneRaw).replace(/[\s-]/g, ''),
      nationalOrCompanyId: normalizeDigits(idRaw).replace(/[\s-]/g, ''),
      password,
    });

    if (result.error || !result.user) {
      return NextResponse.json({ error: result.error ?? 'خطا در ثبت‌نام.' }, { status: 409 });
    }

    return NextResponse.json(
      {
        ok: true,
        accountId: result.user.accountId,
        galleryName: result.user.galleryName,
        entityType: result.user.entityType,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'خطا در ثبت‌نام حساب کاربری.' }, { status: 400 });
  }
}
