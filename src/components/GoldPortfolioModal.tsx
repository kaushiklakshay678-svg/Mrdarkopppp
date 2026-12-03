import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ChevronRight,
  Coins,
  Info,
  QrCode,
  Receipt,
  ShieldCheck,
  Sparkles,
  TrainFront,
  UserRound,
  X,
} from 'lucide-react';
import type { BankOrWalletAccount } from '../types';
import { GoldCoinIllustration } from './PaytmIcons';
import { UpiPinModal } from './UpiPinModal';

interface GoldPortfolioModalProps {
  open: boolean;
  gold: { coins: number; grams: number; pricePerGram: number };
  accounts: BankOrWalletAccount[];
  onClose: () => void;
  onUpdated: (state: unknown) => void;
}

export function GoldPortfolioModal({
  open,
  gold,
  accounts,
  onClose,
  onUpdated,
}: GoldPortfolioModalProps) {
  const [tab, setTab] = useState<'savings' | 'buy' | 'sell'>('savings');
  const [frequency, setFrequency] = useState<'Every Day' | 'Every Week' | 'Every Month'>('Every Day');
  const [amount, setAmount] = useState('51');
  const [sourceId, setSourceId] = useState('acc_wallet');
  const [pinOpen, setPinOpen] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [convertSheetOpen, setConvertSheetOpen] = useState(false);
  const [slideProgress, setSlideProgress] = useState(0);

  const numericAmount = Number(amount || 0);
  const estGrams = (numericAmount / gold.pricePerGram).toFixed(4);
  const portfolioValue = (gold.grams * gold.pricePerGram).toFixed(2);
  const coinValueInr = Math.max(1, Math.round(gold.coins / 100));
  const selectedAccount = accounts.find((a) => a.id === sourceId);

  const executeTrade = async (pin?: string) => {
    setLoading(true);
    setPinError(null);
    setFeedback(null);
    const tradeAction = tab === 'sell' ? 'sell' : 'buy';
    try {
      const res = await fetch('/api/gold/trade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: tradeAction,
          amount: numericAmount,
          sourceAccountId: sourceId,
          pin,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          setPinError(data.error || 'Incorrect UPI PIN');
          setLoading(false);
          return;
        }
        setPinOpen(false);
        setLoading(false);
        setFeedback({ ok: false, msg: data.error || 'Gold trade failed' });
        return;
      }
      setPinOpen(false);
      setLoading(false);
      setFeedback({
        ok: true,
        msg:
          tradeAction === 'buy'
            ? `Saved ${estGrams}g 24K Pure Gold (₹${numericAmount})!`
            : `Sold ${estGrams}g Gold · ₹${numericAmount} credited to Paytm Wallet!`,
      });
      onUpdated(data.state);
    } catch {
      setLoading(false);
      setPinOpen(false);
      setFeedback({ ok: false, msg: 'Network error trading gold.' });
    }
  };

  const handleSubmit = () => {
    if (numericAmount < 10) {
      setFeedback({ ok: false, msg: 'Minimum amount is ₹10.' });
      return;
    }
    if (tab !== 'sell' && selectedAccount?.type === 'bank') {
      setPinError(null);
      setPinOpen(true);
    } else {
      executeTrade();
    }
  };

  const handleSliderTrigger = () => {
    setSlideProgress(100);
    setTimeout(() => {
      setConvertSheetOpen(true);
      setSlideProgress(0);
    }, 220);
  };

  const coinsRemaining = Math.max(0, 500 - gold.coins);
  const progressPct = Math.min(100, Math.round((gold.coins / 500) * 100));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 bg-[#E9EEF5] flex justify-center"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 310 }}
        >
          <div className="w-full max-w-[430px] h-full bg-[#F5F6FA] flex flex-col shadow-2xl relative overflow-hidden">
            {/* Golden-Cream Header (Record 00:39 - 00:46) */}
            <div className="bg-gradient-to-b from-[#FAF3DF] via-[#FBF7EB] to-[#F5F6FA] px-4 pt-3 pb-4">
              <header className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-9 h-9 -ml-1 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
                  aria-label="Back"
                >
                  <ArrowLeft className="w-5 h-5 text-[#111827]" />
                </button>
                <div className="flex flex-col items-center leading-none">
                  <span className="font-extrabold text-[17px] tracking-tight">
                    <span className="text-[#002E6E]">pay</span>
                    <span className="text-[#00B9F1]">tm</span>
                  </span>
                  <span className="text-[9.5px] font-black tracking-wider text-[#B45309] uppercase mt-0.5">
                    GOLD COINS
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setConvertSheetOpen(true)}
                  className="w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
                  aria-label="Info"
                >
                  <Info className="w-4.5 h-4.5 text-[#475569]" />
                </button>
              </header>

              <p className="text-center text-[17px] font-extrabold text-[#111827] leading-snug">
                Every payment<br />earns you Gold Coins
              </p>

              {/* Main Gold Coins Balance Card */}
              <div className="mt-4 bg-white rounded-[22px] p-4 shadow-[0_4px_18px_rgba(180,83,9,0.08)] border border-[#F5E6C4] space-y-3.5 text-center">
                <p className="text-xs font-bold text-[#5A6B82]">Gold Coins Balance</p>

                <div className="flex items-center justify-center gap-2">
                  <GoldCoinIllustration />
                  <span className="text-[36px] font-black text-[#111827] tabular-nums leading-none">
                    {gold.coins}
                  </span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <span className="h-[1px] w-10 bg-slate-200" />
                  <span className="text-xs font-bold text-[#334155]">
                    Are worth <span className="text-[#0D1B2A]">₹{coinValueInr} Real Gold</span>
                  </span>
                  <span className="h-[1px] w-10 bg-slate-200" />
                </div>

                {/* Interactive Slide to Convert Bar */}
                <button
                  type="button"
                  onClick={handleSliderTrigger}
                  className="w-full h-12 rounded-full bg-gradient-to-r from-[#DCEEFF] via-[#EAF4FF] to-[#F3F8FF] border border-[#CFE4FA] p-1 flex items-center relative overflow-hidden cursor-pointer group"
                >
                  <motion.span
                    animate={{ x: slideProgress > 0 ? 220 : 0 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className="w-10 h-10 rounded-full bg-[#0070D2] text-white flex items-center justify-center shadow-sm shrink-0 z-10"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.span>
                  <span className="flex-1 text-center text-[13px] font-bold text-[#003B95] pr-6">
                    Slide to convert to Real Gold
                  </span>
                </button>
              </div>

              {/* Quick Row: Save Silver Daily | View History */}
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                <button
                  type="button"
                  onClick={() => setTab('buy')}
                  className="bg-white rounded-2xl px-3.5 py-2.5 shadow-2xs border border-slate-100 flex items-center justify-center gap-2 text-xs font-bold text-[#111827] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-slate-500" /> Save Silver Daily
                </button>
                <button
                  type="button"
                  onClick={() => setConvertSheetOpen(true)}
                  className="bg-white rounded-2xl px-3.5 py-2.5 shadow-2xs border border-slate-100 flex items-center justify-center gap-2 text-xs font-bold text-[#111827] cursor-pointer tabular-nums"
                >
                  <Coins className="w-4 h-4 text-amber-500" /> View History {gold.coins}
                </button>
              </div>
            </div>

            {/* Scrollable Save In Gold Section */}
            <div className="flex-1 overflow-y-auto px-4 pb-20 space-y-3.5">
              <div className="text-center pt-1">
                <h3 className="text-[17px] font-extrabold text-[#111827]">Save In Gold</h3>
                <p className="text-[11.5px] font-medium text-[#5A6B82]">
                  Gold value has grown over{' '}
                  <span className="text-[#16A34A] font-bold">128%</span> in last 2 years
                </p>
              </div>

              {feedback && (
                <div
                  className={`rounded-2xl px-4 py-3 text-xs font-semibold ${
                    feedback.ok
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {feedback.msg}
                </div>
              )}

              <div className="bg-white rounded-[22px] p-4 shadow-xs border border-slate-100 space-y-4">
                <div className="grid grid-cols-3 gap-1 p-1 bg-[#F4F7FC] rounded-full">
                  {[
                    { id: 'savings' as const, label: 'Savings Plan' },
                    { id: 'buy' as const, label: 'Buy Gold' },
                    { id: 'sell' as const, label: 'Sell Gold' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTab(item.id)}
                      className={`h-8 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                        tab === item.id ? 'bg-white text-[#111827] shadow-xs' : 'text-[#5A6B82]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1 flex items-center border-b-2 border-[#C5962C] pb-1.5">
                    <span className="text-2xl font-extrabold text-[#111827] mr-1">₹</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full text-2xl font-extrabold tabular-nums outline-none text-[#111827]"
                    />
                  </div>
                  {tab === 'savings' ? (
                    <select
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value as typeof frequency)}
                      className="h-10 rounded-xl bg-[#F4F7FC] px-3 text-xs font-bold text-[#111827] outline-none cursor-pointer"
                    >
                      <option>Every Day</option>
                      <option>Every Week</option>
                      <option>Every Month</option>
                    </select>
                  ) : (
                    <span className="text-xs font-bold text-amber-700 tabular-nums shrink-0">
                      ≈ {estGrams} gm
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  {[51, 101, 501, 1001].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setAmount(String(v))}
                      className={`px-3 py-1 rounded-full text-xs font-bold tabular-nums cursor-pointer ${
                        Number(amount) === v
                          ? 'bg-[#FFF3CC] text-[#92400E] border border-[#F59E0B]/40'
                          : 'bg-[#F4F7FC] text-[#334155]'
                      }`}
                    >
                      ₹{v}
                    </button>
                  ))}
                </div>

                {tab !== 'sell' && (
                  <div className="grid grid-cols-3 gap-2">
                    {accounts
                      .filter((a) => a.type !== 'upi_lite')
                      .map((a) => (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => setSourceId(a.id)}
                          className={`p-2 rounded-xl border text-left text-[11px] font-bold cursor-pointer ${
                            sourceId === a.id
                              ? 'border-[#B45309] bg-[#FFFBEB]'
                              : 'border-slate-200'
                          }`}
                        >
                          <div className="truncate">{a.shortName}</div>
                          <div className="text-[10px] font-normal text-[#5A6B82]">
                            {a.type === 'wallet' ? `₹${a.balance}` : a.last4}
                          </div>
                        </button>
                      ))}
                  </div>
                )}

                <button
                  type="button"
                  disabled={loading}
                  onClick={handleSubmit}
                  className="w-full h-12 rounded-full bg-gradient-to-r from-[#C89328] to-[#9E6E14] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer active:scale-[0.99] transition-transform"
                >
                  {loading
                    ? 'Processing...'
                    : tab === 'savings'
                    ? 'Start Gold Savings'
                    : tab === 'buy'
                    ? `Buy ₹${numericAmount.toLocaleString('en-IN')} Gold`
                    : `Sell ₹${numericAmount.toLocaleString('en-IN')} Gold`}
                </button>
              </div>

              <div className="flex items-center justify-center gap-3 text-[10px] font-semibold text-[#5A6B82] pt-1">
                <span>Backed by MMTC - PAMP</span>
                <span>|</span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" /> 100% Safe
                </span>
                <span>|</span>
                <span>24K Pure Gold</span>
              </div>
            </div>

            {/* Bottom Gold Savings Sticky Strip */}
            <div className="bg-white border-t border-slate-200 px-4 py-3 flex items-center justify-between text-xs font-bold text-[#111827]">
              <span className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-amber-500" /> Gold Savings
              </span>
              <span className="tabular-nums text-[#002E6E]">
                {gold.grams}g · ₹{Number(portfolioValue).toLocaleString('en-IN')}
              </span>
            </div>

            {/* Earn more Gold Coins Bottom Sheet (Record 00:51 - 00:57) */}
            <AnimatePresence>
              {convertSheetOpen && (
                <motion.div
                  className="absolute inset-0 z-20 bg-black/50 backdrop-blur-xs flex items-end"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setConvertSheetOpen(false)}
                >
                  <motion.div
                    className="w-full bg-white rounded-t-3xl p-5 space-y-4 shadow-2xl"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-[17px] font-extrabold text-[#111827] leading-snug">
                          {coinsRemaining > 0
                            ? `Earn ${coinsRemaining} more Gold Coins to convert to Real Gold`
                            : 'Ready to Convert 500+ Gold Coins!'}
                        </h4>
                        <p className="text-xs text-[#5A6B82] mt-0.5">
                          Min. 500 Gold Coins required to convert
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setConvertSheetOpen(false)}
                        className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-[#F59E0B] rounded-full transition-all"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <p className="text-right text-xs font-bold text-[#111827] tabular-nums">
                        {gold.coins}/500
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[#5A6B82]">Collect more gold coins</p>
                      <div className="bg-[#F8FAFC] rounded-2xl divide-y divide-slate-100">
                        {[
                          { label: 'Scan and Pay', icon: <QrCode className="w-4 h-4 text-[#002E6E]" /> },
                          { label: 'Send Money to contact', icon: <UserRound className="w-4 h-4 text-[#002E6E]" /> },
                          { label: 'Book travel tickets', icon: <TrainFront className="w-4 h-4 text-[#002E6E]" /> },
                          { label: 'Make bill payment', icon: <Receipt className="w-4 h-4 text-[#002E6E]" /> },
                        ].map((row) => (
                          <button
                            key={row.label}
                            type="button"
                            onClick={() => {
                              setConvertSheetOpen(false);
                              onClose();
                            }}
                            className="w-full px-3.5 py-3 flex items-center justify-between text-left text-xs font-bold text-[#111827] hover:bg-slate-100/70 cursor-pointer"
                          >
                            <span className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center">
                                {row.icon}
                              </span>
                              {row.label}
                            </span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <UpiPinModal
              open={pinOpen}
              title={selectedAccount?.name || 'Bank Account'}
              subtitle="Paytm Digital Gold Purchase"
              amountLabel={`₹${numericAmount.toLocaleString('en-IN')}`}
              errorMsg={pinError}
              loading={loading}
              onClose={() => setPinOpen(false)}
              onSubmit={executeTrade}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
