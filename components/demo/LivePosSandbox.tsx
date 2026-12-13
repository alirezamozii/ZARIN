'use client';

import { useState, useMemo } from 'react';
import {
  Scale,
  ReceiptText,
  CheckCircle2,
  QrCode,
  Sparkles,
  RotateCcw,
  Plus,
  Minus,
  Printer,
  Send,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SEED_INVENTORY, type InventoryPiece } from '@/lib/site-data';
import {
  calculateGoldInvoice,
  formatGrams,
  formatToman,
  toPersianDigits,
} from '@/lib/gold-math';
import { cn } from '@/lib/utils';

interface IssuedInvoice {
  id: string;
  customerName: string;
  pieceName: string;
  pieceCode: string;
  weightGrams: number;
  karat: number;
  rawGoldValue: number;
  ojratAmount: number;
  profitAmount: number;
  vatAmount: number;
  tradeInDeduction: number;
  netPayable: number;
  issuedAt: string;
}

export function LivePosSandbox() {
  const [inventory, setInventory] = useState<InventoryPiece[]>(SEED_INVENTORY);
  const [selectedCode, setSelectedCode] = useState<string>(SEED_INVENTORY[1].code);
  const [goldRate18k, setGoldRate18k] = useState<number>(5_180_000);
  const [scaleWeight, setScaleWeight] = useState<number>(SEED_INVENTORY[1].weightGrams);
  const [tradeInGrams, setTradeInGrams] = useState<number>(0);
  const [customerName, setCustomerName] = useState<string>('خانم سارا محمدی');
  const [scalePulse, setScalePulse] = useState(false);
  const [smsNotice, setSmsNotice] = useState<string | null>(null);

  const [issuedInvoices, setIssuedInvoices] = useState<IssuedInvoice[]>([
    {
      id: 'ZM-1405-881',
      customerName: 'خانم مهسا شریفی',
      pieceName: 'گردنبند کارتیه کلاسیک',
      pieceCode: 'ZM-1042',
      weightGrams: 11.45,
      karat: 18,
      rawGoldValue: 59_311_000,
      ojratAmount: 8_303_540,
      profitAmount: 4_733_018,
      vatAmount: 1_173_290,
      tradeInDeduction: 0,
      netPayable: 73_520_848,
      issuedAt: '۱۱:۲۰',
    },
  ]);

  const selectedPiece =
    inventory.find((item) => item.code === selectedCode) ?? inventory[0];

  const handleSelectPiece = (piece: InventoryPiece) => {
    setSelectedCode(piece.code);
    setScaleWeight(piece.weightGrams);
  };

  const handleSimulateScaleRead = () => {
    setScalePulse(true);
    const microOffset = Number(((Math.random() - 0.5) * 0.04).toFixed(3));
    const nextWeight = Math.max(0.2, Number((selectedPiece.weightGrams + microOffset).toFixed(3)));
    setScaleWeight(nextWeight);
    setTimeout(() => setScalePulse(false), 420);
  };

  const adjustRate = (delta: number) => {
    setGoldRate18k((prev) => Math.min(9_000_000, Math.max(3_000_000, prev + delta)));
  };

  const breakdown = useMemo(
    () =>
      calculateGoldInvoice({
        weightGrams: scaleWeight,
        karat: selectedPiece.karat,
        goldRate18kToman: goldRate18k,
        ojratType: 'percent',
        ojratValue: selectedPiece.ojratPercent,
        profitPercent: selectedPiece.profitPercent,
        vatPercent: 9,
        tradeInGrams,
      }),
    [scaleWeight, selectedPiece, goldRate18k, tradeInGrams]
  );

  const handleIssueInvoice = () => {
    if (selectedPiece.stock <= 0) return;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    const newInvoice: IssuedInvoice = {
      id: `ZM-1405-${882 + issuedInvoices.length}`,
      customerName: customerName.trim() || 'مهمان پیشخوان',
      pieceName: selectedPiece.name,
      pieceCode: selectedPiece.code,
      weightGrams: scaleWeight,
      karat: selectedPiece.karat,
      rawGoldValue: breakdown.rawGoldValue,
      ojratAmount: breakdown.ojratAmount,
      profitAmount: breakdown.profitAmount,
      vatAmount: breakdown.vatAmount,
      tradeInDeduction: breakdown.tradeInDeduction,
      netPayable: breakdown.netPayable,
      issuedAt: toPersianDigits(`${hh}:${mm}`),
    };

    setIssuedInvoices((prev) => [newInvoice, ...prev]);
    setInventory((prev) =>
      prev.map((item) =>
        item.code === selectedPiece.code
          ? { ...item, stock: Math.max(0, item.stock - 1) }
          : item
      )
    );
    setTradeInGrams(0);
    setSmsNotice(`فاکتور ${newInvoice.id} صادر شد و آماده ارسال پیامکی است.`);
    setTimeout(() => setSmsNotice(null), 4000);
  };

  const handleResetDemo = () => {
    setInventory(SEED_INVENTORY);
    setSelectedCode(SEED_INVENTORY[1].code);
    setScaleWeight(SEED_INVENTORY[1].weightGrams);
    setTradeInGrams(0);
    setGoldRate18k(5_180_000);
    setSmsNotice(null);
    setIssuedInvoices([
      {
        id: 'ZM-1405-881',
        customerName: 'خانم مهسا شریفی',
        pieceName: 'گردنبند کارتیه کلاسیک',
        pieceCode: 'ZM-1042',
        weightGrams: 11.45,
        karat: 18,
        rawGoldValue: 59_311_000,
        ojratAmount: 8_303_540,
        profitAmount: 4_733_018,
        vatAmount: 1_173_290,
        tradeInDeduction: 0,
        netPayable: 73_520_848,
        issuedAt: '۱۱:۲۰',
      },
    ]);
  };

  const totalDailyRevenue = issuedInvoices.reduce((sum, inv) => sum + inv.netPayable, 0);
  const totalDailyGrams = issuedInvoices.reduce((sum, inv) => sum + inv.weightGrams, 0);

  return (
    <section className="overflow-hidden rounded-[32px] border border-[#dfd2b5] bg-white shadow-[0_32px_76px_-28px_rgba(4,33,25,0.28)]">
      {/* Obsidian-Emerald Flagship POS Top Header with Digital LED Scale Readout */}
      <div className="emerald-surface emerald-architectural-grid p-5 sm:p-7 text-white border-b border-[#e7be4d]/30">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f4d67c]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>شبیه‌ساز زنده پیشخوان فروش ۵ ثانیه‌ای زرمیداس</span>
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-black text-white">
              صدور فاکتور واقعی با خوانش مستقیم ترازو
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Glowing LED Digital Scale Readout */}
            <div
              className={cn(
                'flex items-center gap-3 rounded-2xl border px-4 py-2.5 transition-all duration-300',
                scalePulse
                  ? 'border-[#f4d67c] bg-[#f4d67c]/20 shadow-[0_0_24px_rgba(244,214,124,0.45)]'
                  : 'border-white/15 bg-black/35'
              )}
            >
              <Scale className="h-5 w-5 text-[#f4d67c] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[10px] text-white/65">ترازوی زرگری (RS232)</p>
                <p dir="ltr" className="font-mono text-sm font-black text-[#9ef0c9] tabular-nums">
                  {scaleWeight.toFixed(3)} g
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-bold text-white hover:bg-white/15 cursor-pointer transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#f4d67c]" aria-hidden="true" />
              <span>بازنشانی دمو</span>
            </button>
          </div>
        </div>

        {/* Live Daily Revenue Telemetry Bar */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/12 text-xs">
          <div className="rounded-xl bg-white/[0.06] border border-white/10 px-4 py-2.5 flex items-center justify-between">
            <span className="text-white/70">جمع فروش ثبت‌شده</span>
            <strong data-testid="pos-daily-revenue" className="font-display text-sm font-black text-[#f4d67c] tabular-nums">
              {formatToman(totalDailyRevenue)} تومان
            </strong>
          </div>
          <div className="rounded-xl bg-white/[0.06] border border-white/10 px-4 py-2.5 flex items-center justify-between">
            <span className="text-white/70">تعداد و وزن فروش‌رفته</span>
            <strong data-testid="pos-invoice-count" className="font-display text-sm font-black text-white tabular-nums">
              {toPersianDigits(issuedInvoices.length)} فاکتور · {formatGrams(totalDailyGrams)} گرم
            </strong>
          </div>
          <div className="rounded-xl bg-white/[0.06] border border-white/10 px-4 py-2.5 flex items-center justify-between">
            <span className="text-white/70">نرخ لحظه‌ای ۱۸ عیار</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => adjustRate(-50_000)}
                aria-label="کاهش نرخ طلا"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 hover:bg-[#f4d67c] hover:text-[#052b20] cursor-pointer"
              >
                <Minus className="h-3 w-3" />
              </button>
              <strong className="font-display text-sm font-black text-[#f4d67c] tabular-nums">
                {formatToman(goldRate18k)}
              </strong>
              <button
                type="button"
                onClick={() => adjustRate(50_000)}
                aria-label="افزایش نرخ طلا"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 hover:bg-[#f4d67c] hover:text-[#052b20] cursor-pointer"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 bg-[#fbf8f0]">
        {/* Right Column (4 cols): Showcase Barcode Picker */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-black text-[#052b20]">
              ۱. اسکن کد قطعه از ویترین
            </h3>
            <span className="text-[11px] font-bold text-[#9b6c0e]">۶ قطعه آماده</span>
          </div>

          <div className="space-y-2.5">
            {inventory.map((piece) => {
              const active = piece.code === selectedPiece.code;
              return (
                <button
                  key={piece.code}
                  type="button"
                  onClick={() => handleSelectPiece(piece)}
                  className={cn(
                    'w-full flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-right transition-all duration-200 cursor-pointer',
                    active
                      ? 'emerald-surface border-[#e7be4d] text-white shadow-[0_14px_30px_-14px_rgba(4,33,25,0.55)]'
                      : 'border-[#e5dac2] bg-white text-[#052b20] hover:border-[#d9a528]'
                  )}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <QrCode
                        className={cn('h-4 w-4 shrink-0', active ? 'text-[#f4d67c]' : 'text-[#bd8818]')}
                        aria-hidden="true"
                      />
                      <span className="font-display text-xs sm:text-sm font-extrabold">
                        {piece.name}
                      </span>
                    </div>
                    <p
                      className={cn(
                        'mt-1 text-[11px] tabular-nums',
                        active ? 'text-white/75' : 'text-[#556b63]'
                      )}
                    >
                      <span className="font-mono">{piece.code}</span> · {formatGrams(piece.weightGrams)} گرم · اجرت {toPersianDigits(piece.ojratPercent)}٪
                    </p>
                  </div>

                  <span
                    className={cn(
                      'shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums',
                      piece.stock > 0
                        ? active
                          ? 'bg-[#f4d67c] text-[#052b20]'
                          : 'bg-[#edf7f2] text-[#0b4738]'
                        : 'bg-[#fceaea] text-[#b93232]'
                    )}
                  >
                    {piece.stock > 0 ? `${toPersianDigits(piece.stock)} عدد` : 'ناموجود'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center/Left Column (8 cols): Scale Controls + Live Official Invoice Preview */}
        <div className="lg:col-span-8 space-y-5">
          {/* Controls Panel */}
          <div className="rounded-[26px] border border-[#e3d7be] bg-white p-5 sm:p-6 space-y-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-sm font-black text-[#052b20]">
                ۲. خوانش وزن، طلای تعویضی و صدور فاکتور
              </h3>
              <button
                type="button"
                onClick={handleSimulateScaleRead}
                className="btn-shimmer inline-flex items-center gap-2 rounded-full emerald-surface px-4 py-2 text-xs font-extrabold text-white shadow-sm cursor-pointer active:scale-95"
              >
                <Scale className="h-4 w-4 text-[#f4d67c]" aria-hidden="true" />
                <span>خوانش وزن از ترازو</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                className={cn(
                  'rounded-2xl border p-3.5 transition-colors',
                  scalePulse
                    ? 'border-[#d9a528] bg-[#fdfaf2]'
                    : 'border-[#e5dac2] bg-[#fbf8f0]'
                )}
              >
                <label htmlFor="pos-weight" className="block text-[11px] font-bold text-[#556b63]">
                  وزن ترازو (گرم)
                </label>
                <input
                  id="pos-weight"
                  type="number"
                  step="0.01"
                  min="0.1"
                  dir="ltr"
                  value={scaleWeight}
                  onChange={(e) => setScaleWeight(Math.max(0.1, parseFloat(e.target.value) || 0.1))}
                  className="mt-1 w-full bg-transparent font-display text-lg font-black text-[#052b20] tabular-nums focus:outline-none"
                />
              </div>

              <div className="rounded-2xl border border-[#e5dac2] bg-[#fbf8f0] p-3.5">
                <label htmlFor="pos-tradein" className="block text-[11px] font-bold text-[#556b63]">
                  طلای تعویضی مشتری (گرم)
                </label>
                <input
                  id="pos-tradein"
                  type="number"
                  step="0.1"
                  min="0"
                  dir="ltr"
                  value={tradeInGrams}
                  onChange={(e) => setTradeInGrams(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="mt-1 w-full bg-transparent font-display text-lg font-black text-[#052b20] tabular-nums focus:outline-none"
                />
              </div>

              <div className="rounded-2xl border border-[#e5dac2] bg-[#fbf8f0] p-3.5">
                <label htmlFor="pos-customer" className="block text-[11px] font-bold text-[#556b63]">
                  نام خریدار روی فاکتور
                </label>
                <input
                  id="pos-customer"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="mt-1 w-full bg-transparent text-sm font-extrabold text-[#052b20] focus:outline-none"
                />
              </div>
            </div>

            {/* Live Official Guild Invoice Breakdown Preview */}
            <div className="rounded-2xl border border-[#e3d2a6] bg-gradient-to-b from-[#fffdf7] to-[#faf4e4] p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#e8dcc0] pb-2.5 text-xs">
                <span className="font-display font-black text-[#052b20]">
                  پیش‌نمایش رسمی فاکتور اتحادیه ({selectedPiece.name})
                </span>
                <span className="font-mono font-bold text-[#9b6c0e]">
                  عیار {toPersianDigits(selectedPiece.karat)}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <span className="block text-[11px] text-[#556b63]">ارزش طلای خام</span>
                  <strong className="font-display font-extrabold text-[#052b20] tabular-nums">
                    {formatToman(breakdown.rawGoldValue)}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-[#556b63]">
                    اجرت ({toPersianDigits(selectedPiece.ojratPercent)}٪)
                  </span>
                  <strong className="font-display font-extrabold text-[#052b20] tabular-nums">
                    {formatToman(breakdown.ojratAmount)}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-[#556b63]">
                    سود فروشنده ({toPersianDigits(selectedPiece.profitPercent)}٪)
                  </span>
                  <strong className="font-display font-extrabold text-[#052b20] tabular-nums">
                    {formatToman(breakdown.profitAmount)}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-[#556b63]">۹٪ مالیات (اجرت+سود)</span>
                  <strong className="font-display font-extrabold text-[#0b4738] tabular-nums">
                    {formatToman(breakdown.vatAmount)}
                  </strong>
                </div>
              </div>

              {breakdown.tradeInDeduction > 0 && (
                <div className="flex items-center justify-between rounded-xl bg-[#edf7f2] px-3 py-2 text-xs font-bold text-[#0b4738]">
                  <span>کسر طلای تعویضی ({formatGrams(tradeInGrams)} گرم)</span>
                  <span className="tabular-nums">- {formatToman(breakdown.tradeInDeduction)} تومان</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-2xl emerald-surface px-4 py-3.5 text-white">
                <div>
                  <p className="text-[11px] text-white/75">مبلغ خالص قابل پرداخت</p>
                  <p className="font-display text-xl font-black text-[#f4d67c] tabular-nums">
                    {formatToman(breakdown.netPayable)} تومان
                  </p>
                </div>
                <button
                  type="button"
                  disabled={selectedPiece.stock <= 0}
                  onClick={handleIssueInvoice}
                  className="btn-shimmer inline-flex h-11 items-center justify-center gap-2 rounded-full gold-button-surface px-6 text-xs sm:text-sm font-black text-[#052b20] disabled:opacity-50 cursor-pointer whitespace-nowrap active:scale-[0.98]"
                >
                  <ReceiptText className="h-4 w-4" aria-hidden="true" />
                  <span>ثبت، چاپ و پیامک فاکتور</span>
                </button>
              </div>
            </div>

            <AnimatePresence>
              {smsNotice && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#bde0d0] bg-[#eef8f3] px-4 py-2.5 text-xs font-bold text-[#052b20]"
                >
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0e5c47]" aria-hidden="true" />
                    <span>{smsNotice}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#0b4738]">
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Issued Invoices Live Log */}
          <div className="rounded-[26px] border border-[#e3d7be] bg-white p-5 sm:p-6 space-y-3 shadow-sm">
            <h3 className="font-display text-sm font-black text-[#052b20]">
              فاکتورهای صادرشده در این نشست
            </h3>
            <ul className="divide-y divide-[#efe8d7]" data-testid="pos-invoice-list">
              {issuedInvoices.map((inv) => (
                <li
                  key={inv.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0e5c47] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-display font-bold text-[#052b20]">
                        {inv.pieceName}{' '}
                        <span className="font-normal text-[#556b63]">— {inv.customerName}</span>
                      </p>
                      <p className="text-[11px] text-[#778b84] tabular-nums">
                        شماره {inv.id} · کد {inv.pieceCode} · {formatGrams(inv.weightGrams)} گرم · ساعت {inv.issuedAt}
                      </p>
                    </div>
                  </div>
                  <span className="font-display font-black text-[#052b20] tabular-nums">
                    {formatToman(inv.netPayable)} تومان
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
