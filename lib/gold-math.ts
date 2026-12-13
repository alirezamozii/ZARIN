export type GoldKarat = 18 | 21 | 24;
export type OjratType = 'percent' | 'fixedPerGram';

export interface GoldInvoiceInput {
  weightGrams: number;
  karat: GoldKarat;
  goldRate18kToman: number;
  ojratType: OjratType;
  ojratValue: number;
  profitPercent: number;
  vatPercent?: number;
  discountToman?: number;
  tradeInGrams?: number;
  tradeInRate18kToman?: number;
}

export interface GoldInvoiceBreakdown {
  adjustedRatePerGram: number;
  rawGoldValue: number;
  ojratAmount: number;
  profitAmount: number;
  discountAmount: number;
  vatBase: number;
  vatAmount: number;
  grossTotal: number;
  tradeInDeduction: number;
  netPayable: number;
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function formatToman(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = new Intl.NumberFormat('en-US').format(rounded);
  return toPersianDigits(formatted);
}

export function formatGrams(weight: number): string {
  const fixed = Number.isFinite(weight) ? weight.toFixed(3) : '0.000';
  return toPersianDigits(fixed.replace('.', '٫'));
}

export function karatMultiplier(karat: GoldKarat): number {
  if (karat === 24) return 24 / 18;
  if (karat === 21) return 21 / 18;
  return 1;
}

/**
 * Calculates an official Iranian jewelry guild invoice:
 * - Gold base = weight * adjustedRatePerGram
 * - Ojrat = percentage of raw gold OR fixed Toman per gram
 * - Dealer profit = profitPercent * (rawGoldValue + ojratAmount)
 * - Discount reduces the VAT base (ojrat + profit) proportionally before VAT is calculated
 * - VAT (9% or 10% configurable) applies strictly to adjusted (ojratAmount + profitAmount), NOT raw gold principal
 * - Trade-in (old gold) deducted from gross total
 */
export function calculateGoldInvoice(input: GoldInvoiceInput): GoldInvoiceBreakdown {
  const weight = Math.max(0, Number.isFinite(input.weightGrams) ? input.weightGrams : 0);
  const rate18k = Math.max(0, Number.isFinite(input.goldRate18kToman) ? input.goldRate18kToman : 0);
  const ojratVal = Math.max(0, Number.isFinite(input.ojratValue) ? input.ojratValue : 0);
  const profitPct = Math.max(0, Number.isFinite(input.profitPercent) ? input.profitPercent : 0);
  const vatPct = Math.max(0, input.vatPercent ?? 9);

  const adjustedRatePerGram = Math.round(rate18k * karatMultiplier(input.karat));
  const rawGoldValue = Math.round(weight * adjustedRatePerGram);

  const ojratAmount =
    input.ojratType === 'percent'
      ? Math.round(rawGoldValue * (ojratVal / 100))
      : Math.round(weight * ojratVal);

  const profitAmount = Math.round((rawGoldValue + ojratAmount) * (profitPct / 100));
  const rawVatBase = ojratAmount + profitAmount;
  const discountAmount = Math.min(
    rawVatBase,
    Math.max(0, Math.round(Number.isFinite(input.discountToman) ? input.discountToman! : 0))
  );

  const vatBase = Math.max(0, rawVatBase - discountAmount);
  const vatAmount = Math.round(vatBase * (vatPct / 100));
  const grossTotal = rawGoldValue + vatBase + vatAmount;

  const tradeInGrams = Math.max(0, input.tradeInGrams ?? 0);
  const tradeInRate = Math.max(0, input.tradeInRate18kToman ?? Math.round(rate18k * 0.985));
  const tradeInDeduction = Math.round(tradeInGrams * tradeInRate);
  const netPayable = Math.max(0, grossTotal - tradeInDeduction);

  return {
    adjustedRatePerGram,
    rawGoldValue,
    ojratAmount,
    profitAmount,
    discountAmount,
    vatBase,
    vatAmount,
    grossTotal,
    tradeInDeduction,
    netPayable,
  };
}

/**
 * Official "تراز" (Taraz) solver: given a desired agreed final total with the customer,
 * computes the required dealer profit amount so that (rawGold + ojrat + profit + VAT(ojrat+profit)) === targetTotal.
 * Returns null if targetTotal is below the minimum (rawGold + ojrat + VAT(ojrat)) where profit would become negative.
 */
export function solveTarazProfit(params: {
  rawGoldValue: number;
  ojratAmount: number;
  vatPercent: number;
  targetGrossTotal: number;
}): { requiredProfit: number; vatAmount: number; minPossibleTotal: number } | null {
  const { rawGoldValue, ojratAmount, vatPercent, targetGrossTotal } = params;
  const vatRate = Math.max(0, vatPercent) / 100;
  const minPossibleTotal = Math.round(rawGoldValue + ojratAmount * (1 + vatRate));

  if (targetGrossTotal < minPossibleTotal) {
    return null;
  }

  const requiredProfit = Math.round((targetGrossTotal - rawGoldValue) / (1 + vatRate) - ojratAmount);
  const vatAmount = Math.round((ojratAmount + requiredProfit) * vatRate);

  return {
    requiredProfit: Math.max(0, requiredProfit),
    vatAmount,
    minPossibleTotal,
  };
}
