export type BillingCycle = 'monthly' | 'annual';

export interface PricingTier {
  id: 'starter' | 'pro' | 'enterprise';
  name: string;
  subtitle: string;
  monthlyPriceToman: number;
  featured?: boolean;
  badgeText?: string;
  maxUsers: string;
  maxBranches: string;
  features: string[];
  ctaLabel: string;
}

export interface BundleSelection {
  tierId: PricingTier['id'];
  billingCycle: BillingCycle;
  extraBranches: number;
  includeScaleSetup: boolean;
  includeLabelPrinterSetup: boolean;
}

export interface BundleEstimate {
  baseMonthlyEffective: number;
  annualDiscountPercent: number;
  softwareTotalToman: number;
  extraBranchesCostToman: number;
  hardwareOneTimeToman: number;
  grandTotalFirstPeriodToman: number;
  annualSavingsToman: number;
}

export const ANNUAL_DISCOUNT_RATE = 0.2;
export const EXTRA_BRANCH_MONTHLY_TOMAN = 1_150_000;
export const SCALE_SETUP_ONETIME_TOMAN = 1_800_000;
export const LABEL_PRINTER_SETUP_ONETIME_TOMAN = 1_450_000;

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'پلن پایه',
    subtitle: 'مناسب طلافروشی‌های تک‌شعبه و شروع حرفه‌ای',
    monthlyPriceToman: 1_950_000,
    maxUsers: 'تا ۲ کاربر هم‌زمان',
    maxBranches: '۱ شعبه',
    features: [
      'صدور فاکتور فروش و تعویض طلا در ۵ ثانیه',
      'همگام‌سازی خودکار نرخ لحظه‌ای طلای ۱۸ عیار و سکه',
      'مدیریت موجودی تا ۵٬۰۰۰ قطعه با کد اختصاصی',
      'حسابداری پایه ریالی و وزنی روزانه',
      'پشتیبان‌گیری خودکار ابری روزانه',
      'پشتیبانی تیکتی و تلفنی در ساعات کاری',
    ],
    ctaLabel: 'انتخاب پلن پایه',
  },
  {
    id: 'pro',
    name: 'پلن حرفه‌ای',
    subtitle: 'محبوب‌ترین انتخاب گالری‌های طلا و جواهر',
    monthlyPriceToman: 3_450_000,
    featured: true,
    badgeText: 'پرفروش‌ترین',
    maxUsers: 'تا ۶ کاربر با سطح دسترسی تفکیک‌شده',
    maxBranches: 'تا ۲ شعبه',
    features: [
      'تمامی امکانات پلن پایه به همراه موجودی نامحدود',
      'اتصال مستقیم به ترازو، بارکدخوان و چاپگر لیبل',
      'حسابداری پیشرفته ریالی و وزنی + گزارش سود واقعی',
      'باشگاه مشتریان و ارسال پیامک خودکار فاکتور و مناسبت',
      'مدیریت فروش اعتباری، چک‌ها و سررسید مشتریان',
      'عملکرد آفلاین هوشمند هنگام قطعی اینترنت',
      'پشتیبانی تخصصی ۲۴ ساعته و نصب حضوری/ریموت',
    ],
    ctaLabel: 'شروع ۱۴ روز تست رایگان',
  },
  {
    id: 'enterprise',
    name: 'پلن سازمانی',
    subtitle: 'ویژه گالری‌های چندشعبه، بنکداران و کارگاه‌ها',
    monthlyPriceToman: 5_900_000,
    maxUsers: 'کاربران نامحدود با گزارش فعالیت لحظه‌ای',
    maxBranches: 'شعب نامحدود (همگام‌سازی لحظه‌ای)',
    features: [
      'تمامی امکانات پلن حرفه‌ای با داشبورد تجمیعی مدیرعامل',
      'انتقال موجودی بین شعب و انبارگردانی با اسکنر',
      'مدیریت کارگاه، آب‌شده، بنکداری و حساب سازندگان',
      'اتصال به سامانه مودیان و خروجی استاندارد مالیاتی',
      'API اختصاصی اتصال به فروشگاه آنلاین طلا و جواهر',
      'مدیر پشتیبانی اختصاصی و آموزش کامل پرسنل',
    ],
    ctaLabel: 'درخواست مشاوره سازمانی',
  },
];

export function getEffectiveMonthlyPrice(monthlyPrice: number, cycle: BillingCycle): number {
  if (cycle === 'annual') {
    return Math.round(monthlyPrice * (1 - ANNUAL_DISCOUNT_RATE));
  }
  return monthlyPrice;
}

export function calculateBundleEstimate(selection: BundleSelection): BundleEstimate {
  const tier = PRICING_TIERS.find((t) => t.id === selection.tierId) ?? PRICING_TIERS[1];
  const months = selection.billingCycle === 'annual' ? 12 : 1;
  const baseMonthlyEffective = getEffectiveMonthlyPrice(tier.monthlyPriceToman, selection.billingCycle);
  const extraBranches = Math.max(0, Math.min(20, Math.floor(selection.extraBranches)));
  const branchMonthlyEffective = getEffectiveMonthlyPrice(EXTRA_BRANCH_MONTHLY_TOMAN, selection.billingCycle);

  const softwareTotalToman = baseMonthlyEffective * months;
  const extraBranchesCostToman = extraBranches * branchMonthlyEffective * months;
  const hardwareOneTimeToman =
    (selection.includeScaleSetup ? SCALE_SETUP_ONETIME_TOMAN : 0) +
    (selection.includeLabelPrinterSetup ? LABEL_PRINTER_SETUP_ONETIME_TOMAN : 0);

  const fullAnnualWithoutDiscount = (tier.monthlyPriceToman + extraBranches * EXTRA_BRANCH_MONTHLY_TOMAN) * 12;
  const annualSavingsToman =
    selection.billingCycle === 'annual'
      ? Math.round(fullAnnualWithoutDiscount * ANNUAL_DISCOUNT_RATE)
      : 0;

  return {
    baseMonthlyEffective,
    annualDiscountPercent: selection.billingCycle === 'annual' ? 20 : 0,
    softwareTotalToman,
    extraBranchesCostToman,
    hardwareOneTimeToman,
    grandTotalFirstPeriodToman: softwareTotalToman + extraBranchesCostToman + hardwareOneTimeToman,
    annualSavingsToman,
  };
}
