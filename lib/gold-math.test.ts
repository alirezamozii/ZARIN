import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateGoldInvoice,
  formatGrams,
  formatToman,
  karatMultiplier,
  toPersianDigits,
} from './gold-math';
import {
  normalizeDigits,
  validateEmail,
  validateIranianCompanyId,
  validateIranianMobile,
  validateIranianNationalId,
  validateRequiredText,
} from './validation';
import { calculateBundleEstimate, getEffectiveMonthlyPrice } from './pricing-calc';

test('toPersianDigits and formatters convert numerals accurately', () => {
  assert.equal(toPersianDigits('12345'), '۱۲۳۴۵');
  assert.equal(formatToman(4850000), '۴,۸۵۰,۰۰۰');
  assert.equal(formatGrams(3.75), '۳٫۷۵۰');
});

test('karatMultiplier adjusts 21K and 24K rates relative to 18K', () => {
  assert.equal(karatMultiplier(18), 1);
  assert.equal(karatMultiplier(24), 24 / 18);
  assert.equal(karatMultiplier(21), 21 / 18);
});

test('calculateGoldInvoice applies Iranian guild formula (9% VAT only on ojrat + profit)', () => {
  const result = calculateGoldInvoice({
    weightGrams: 10,
    karat: 18,
    goldRate18kToman: 5_000_000,
    ojratType: 'percent',
    ojratValue: 10,
    profitPercent: 7,
    vatPercent: 9,
  });

  assert.equal(result.rawGoldValue, 50_000_000);
  assert.equal(result.ojratAmount, 5_000_000);
  assert.equal(result.profitAmount, 3_850_000);
  assert.equal(result.vatAmount, 796_500);
  assert.equal(result.grossTotal, 59_646_500);
  assert.equal(result.netPayable, 59_646_500);
});

test('calculateGoldInvoice supports fixed per-gram ojrat and old-gold trade-in deduction', () => {
  const result = calculateGoldInvoice({
    weightGrams: 5,
    karat: 18,
    goldRate18kToman: 5_000_000,
    ojratType: 'fixedPerGram',
    ojratValue: 400_000,
    profitPercent: 7,
    vatPercent: 9,
    tradeInGrams: 2,
    tradeInRate18kToman: 4_900_000,
  });

  assert.equal(result.rawGoldValue, 25_000_000);
  assert.equal(result.ojratAmount, 2_000_000);
  assert.equal(result.tradeInDeduction, 9_800_000);
  assert.equal(result.netPayable, result.grossTotal - 9_800_000);
});

test('validation helpers normalize Persian digits and validate Iranian mobile & email', () => {
  assert.equal(normalizeDigits('۰۹۱۲۳۴۵۶۷۸۹'), '09123456789');
  assert.equal(validateIranianMobile('۰۹۱۲۳۴۵۶۷۸۹').valid, true);
  assert.equal(validateIranianMobile('0912345').valid, false);
  assert.equal(validateEmail('ali@zarmidas.ir').valid, true);
  assert.equal(validateEmail('not-an-email').valid, false);
  assert.equal(validateRequiredText('', 'نام').valid, false);
  assert.equal(validateRequiredText('علی کریمی', 'نام').valid, true);
});

test('pricing calculator applies 20% annual discount and hardware bundle add-ons', () => {
  assert.equal(getEffectiveMonthlyPrice(2_000_000, 'monthly'), 2_000_000);
  assert.equal(getEffectiveMonthlyPrice(2_000_000, 'annual'), 1_600_000);

  const estimate = calculateBundleEstimate({
    tierId: 'pro',
    billingCycle: 'annual',
    extraBranches: 1,
    includeScaleSetup: true,
    includeLabelPrinterSetup: false,
  });

  assert.equal(estimate.annualDiscountPercent, 20);
  assert.equal(estimate.hardwareOneTimeToman, 1_800_000);
  assert.ok(estimate.annualSavingsToman > 0);
  assert.equal(
    estimate.grandTotalFirstPeriodToman,
    estimate.softwareTotalToman + estimate.extraBranchesCostToman + estimate.hardwareOneTimeToman
  );
});

test('validateIranianNationalId enforces modulo-11 checksum and rejects repeating digits', () => {
  assert.equal(validateIranianNationalId('0010350829').valid, true);
  assert.equal(validateIranianNationalId('۰۰۱۰۳۵۰۸۲۹').valid, true);
  assert.equal(validateIranianNationalId('1111111111').valid, false);
  assert.equal(validateIranianNationalId('0010350821').valid, false);
});

test('validateIranianCompanyId validates 11-digit legal entity IDs', () => {
  assert.equal(validateIranianCompanyId('14008912345').valid, true);
  assert.equal(validateIranianCompanyId('۱۴۰۰۸۹۱۲۳۴۵').valid, true);
  assert.equal(validateIranianCompanyId('140089').valid, false);
  assert.equal(validateIranianCompanyId('00000000000').valid, false);
});
