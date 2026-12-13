'use client';

import { useState, useMemo } from 'react';
import { Calculator, RotateCcw, Scale } from 'lucide-react';
import {
  calculateGoldInvoice,
  formatGrams,
  formatToman,
  toPersianDigits,
  type GoldKarat,
  type OjratType,
} from '@/lib/gold-math';
import { cn } from '@/lib/utils';

export function GoldCalculatorWidget() {
  const [weightGrams, setWeightGrams] = useState<number>(6.45);
  const [karat, setKarat] = useState<GoldKarat>(18);
  const [goldRate18k, setGoldRate18k] = useState<number>(5_180_000);
  const [ojratType, setOjratType] = useState<OjratType>('percent');
  const [ojratValue, setOjratValue] = useState<number>(14);
  const [profitPercent, setProfitPercent] = useState<number>(7);
  const [tradeInGrams, setTradeInGrams] = useState<number>(0);

  const breakdown = useMemo(
    () =>
      calculateGoldInvoice({
        weightGrams,
        karat,
        goldRate18kToman: goldRate18k,
        ojratType,
        ojratValue,
        profitPercent,
        vatPercent: 9,
        tradeInGrams,
      }),
    [weightGrams, karat, goldRate18k, ojratType, ojratValue, profitPercent, tradeInGrams]
  );

  const handleReset = () => {
    setWeightGrams(6.45);
    setKarat(18);
    setGoldRate18k(5_180_000);
    setOjratType('percent');
    setOjratValue(14);
    setProfitPercent(7);
    setTradeInGrams(0);
  };

  return (
    <div className="rounded-[28px] border border-[#e6decb] bg-white p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(8,61,47,0.16)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#efe9dc] pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl emerald-surface text-[#f3cf68]">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-[#083d2f]">
              ماشین‌حساب زنده فاکتور رسمی اتحادیه طلا
            </h2>
            <p className="text-xs text-[#556b63]">
              مالیات ۹٪ دقیقاً بر اساس قانون فقط روی اجرت و سود فروشنده محاسبه می‌شود
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6decb] bg-[#faf8f3] px-3.5 py-2 text-xs font-bold text-[#083d2f] transition-colors hover:bg-[#f2ede0] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>بازنشانی اعداد</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="calc-weight" className="block text-xs font-bold text-[#2f473f]">
              وزن قطعه (گرم)
            </label>
            <input
              id="calc-weight"
              type="number"
              step="0.01"
              min="0"
              max="5000"
              dir="ltr"
              value={weightGrams}
              onChange={(e) => setWeightGrams(Math.max(0, parseFloat(e.target.value) || 0))}
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm font-bold text-[#083d2f] tabular-nums focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-bold text-[#2f473f]">عیار طلا</span>
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#faf8f3] p-1 border border-[#dfd5c0]">
              {([18, 21, 24] as GoldKarat[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKarat(k)}
                  className={cn(
                    'h-9 rounded-lg text-xs font-extrabold transition-colors cursor-pointer tabular-nums',
                    karat === k
                      ? 'emerald-surface text-white shadow-sm'
                      : 'text-[#395249] hover:bg-white'
                  )}
                >
                  {toPersianDigits(k)} عیار
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="calc-rate" className="block text-xs font-bold text-[#2f473f]">
              نرخ لحظه‌ای طلای ۱۸ عیار (تومان)
            </label>
            <input
              id="calc-rate"
              type="number"
              step="10000"
              min="100000"
              dir="ltr"
              value={goldRate18k}
              onChange={(e) => setGoldRate18k(Math.max(0, parseInt(e.target.value, 10) || 0))}
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm font-bold text-[#083d2f] tabular-nums focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="calc-profit" className="block text-xs font-bold text-[#2f473f]">
              سود فروشنده (درصد)
            </label>
            <input
              id="calc-profit"
              type="number"
              step="0.5"
              min="0"
              max="30"
              dir="ltr"
              value={profitPercent}
              onChange={(e) => setProfitPercent(Math.max(0, parseFloat(e.target.value) || 0))}
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm font-bold text-[#083d2f] tabular-nums focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="calc-ojrat" className="text-xs font-bold text-[#2f473f]">
                اجرت ساخت ({ojratType === 'percent' ? 'درصدی' : 'تومان بر گرم'})
              </label>
              <button
                type="button"
                onClick={() => {
                  const next = ojratType === 'percent' ? 'fixedPerGram' : 'percent';
                  setOjratType(next);
                  setOjratValue(next === 'percent' ? 14 : 650_000);
                }}
                className="text-[11px] font-bold text-[#c48e1a] hover:underline cursor-pointer"
              >
                تغییر به {ojratType === 'percent' ? 'تومانی' : 'درصدی'}
              </button>
            </div>
            <input
              id="calc-ojrat"
              type="number"
              step={ojratType === 'percent' ? '1' : '50000'}
              min="0"
              dir="ltr"
              value={ojratValue}
              onChange={(e) => setOjratValue(Math.max(0, parseFloat(e.target.value) || 0))}
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm font-bold text-[#083d2f] tabular-nums focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="calc-tradein" className="block text-xs font-bold text-[#2f473f]">
              کسر طلای تعویضی مشتری (گرم ۱۸ عیار)
            </label>
            <input
              id="calc-tradein"
              type="number"
              step="0.01"
              min="0"
              dir="ltr"
              value={tradeInGrams}
              onChange={(e) => setTradeInGrams(Math.max(0, parseFloat(e.target.value) || 0))}
              className="h-11 w-full rounded-xl border border-[#dfd5c0] bg-[#faf8f3] px-3.5 text-sm font-bold text-[#083d2f] tabular-nums focus:border-[#c48e1a] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Live Transparent Invoice Receipt Breakdown */}
        <div
          data-testid="gold-calc-output"
          className="lg:col-span-5 rounded-3xl emerald-surface p-6 text-white flex flex-col justify-between gap-5"
        >
          <div className="space-y-3.5 text-sm">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="inline-flex items-center gap-2 font-bold text-[#f3cf68]">
                <Scale className="h-4 w-4" aria-hidden="true" />
                <span>ریز محاسبه فاکتور</span>
              </span>
              <span className="text-xs text-white/75 tabular-nums">
                {formatGrams(weightGrams)} گرم · {toPersianDigits(karat)} عیار
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-white/80">اصل طلای خام</span>
              <span className="font-bold tabular-nums">{formatToman(breakdown.rawGoldValue)} تومان</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/80">اجرت ساخت</span>
              <span className="font-bold tabular-nums">{formatToman(breakdown.ojratAmount)} تومان</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/80">سود فروشنده ({toPersianDigits(profitPercent)}٪)</span>
              <span className="font-bold tabular-nums">{formatToman(breakdown.profitAmount)} تومان</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/80">مالیات ۹٪ (صرفاً اجرت و سود)</span>
              <span className="font-bold tabular-nums">{formatToman(breakdown.vatAmount)} تومان</span>
            </div>

            {breakdown.tradeInDeduction > 0 && (
              <div className="flex items-center justify-between text-[#ffd17a] border-t border-white/15 pt-2.5">
                <span>کسر طلای تعویضی ({formatGrams(tradeInGrams)} گرم)</span>
                <span className="font-bold tabular-nums">
                  - {formatToman(breakdown.tradeInDeduction)} تومان
                </span>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white/12 border border-[#e7be4d]/35 p-4">
            <p className="text-xs text-white/75">مبلغ خالص قابل پرداخت مشتری</p>
            <p
              data-testid="gold-calc-net-payable"
              className="mt-1 text-2xl sm:text-3xl font-black text-[#f3cf68] tabular-nums"
            >
              {formatToman(breakdown.netPayable)}{' '}
              <span className="text-sm font-bold text-white">تومان</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
