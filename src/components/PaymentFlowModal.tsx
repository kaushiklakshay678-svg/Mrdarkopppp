import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ShieldCheck,
  Delete,
  Wallet,
  Landmark,
  Zap,
  Pencil,
  Check,
  Plus,
  X,
  ReceiptText,
} from 'lucide-react';
import type { BankOrWalletAccount, Transaction } from '../types';
import {
  BankBrandBadge,
  MoneyTransferNoteIcon,
  ScallopedCheckBadge,
} from './PaytmIcons';
import { UpiPinModal } from './UpiPinModal';
import { PaytmSuccessAnimation } from './PaytmSuccessAnimation';
import {
  maskUpiId,
  numberToIndianWords,
  playKeyClickTone,
  playPaytmSuccessChime,
  unlockAudioContext,
} from '../utils/soundAndWords';

export interface PaymentIntent {
  recipientName: string;
  recipientUpi: string;
  defaultAmount?: number;
  lockAmount?: boolean;
  category: Transaction['category'];
  note?: string;
  billId?: string;
}

interface PaymentFlowModalProps {
  open: boolean;
  intent: PaymentIntent | null;
  accounts: BankOrWalletAccount[];
  onClose: () => void;
  onSuccess: (payload: {
    transaction: Transaction;
    cashbackWon: number;
    state: unknown;
  }) => void;
  onOpenWalletTopUp: () => void;
  onCheckBalanceFromSuccess: () => void;
  onOpenScannerFromSuccess: () => void;
  onOpenCashbackFromSuccess: () => void;
  onViewReceiptFromSuccess: (txn: Transaction) => void;
}

export function PaymentFlowModal({
  open,
  intent,
  accounts,
  onClose,
  onSuccess,
  onOpenWalletTopUp,
  onCheckBalanceFromSuccess,
  onOpenScannerFromSuccess,
  onOpenCashbackFromSuccess,
  onViewReceiptFromSuccess,
}: PaymentFlowModalProps) {
  const [recipientName, setRecipientName] = useState('');
  const [recipientUpi, setRecipientUpi] = useState('');
  const [editingRecipient, setEditingRecipient] = useState(false);

  const [amountStr, setAmountStr] = useState('0');
  const [selectedTag, setSelectedTag] = useState<'Money Transfer' | 'Personal Expense' | null>(null);
  const [showCustomNote, setShowCustomNote] = useState(false);
  const [note, setNote] = useState('');

  const [sourceSheetOpen, setSourceSheetOpen] = useState(false);
  const [selectedSourceId, setSelectedSourceId] = useState<string>('acc_slice');
  const [sheetBalances, setSheetBalances] = useState<Record<string, number>>({});
  const [pinMode, setPinMode] = useState<'pay' | 'sheet_balance'>('pay');
  const [sheetCheckAcc, setSheetCheckAcc] = useState<BankOrWalletAccount | null>(null);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const [animStage, setAnimStage] = useState<'none' | 'shield' | 'green_burst' | 'summary' | 'failed'>('none');
  const [resultTxn, setResultTxn] = useState<Transaction | null>(null);
  const [cashbackWon, setCashbackWon] = useState(0);

  useEffect(() => {
    if (open && intent) {
      setRecipientName(intent.recipientName);
      setRecipientUpi(intent.recipientUpi);
      setEditingRecipient(false);
      setAmountStr(intent.defaultAmount ? String(intent.defaultAmount) : '0');
      setSelectedTag(null);
      setShowCustomNote(false);
      setNote(intent.note || '');
      setSourceSheetOpen(false);
      setPinModalOpen(false);
      setPinError(null);
      setErrorBanner(null);
      setAnimStage('none');
      setResultTxn(null);
      setCashbackWon(0);

      const wallet = accounts.find((a) => a.id === 'acc_wallet');
      const amt = intent.defaultAmount || 0;
      if (wallet && wallet.balance >= amt && amt > 0) {
        setSelectedSourceId('acc_wallet');
      } else {
        setSelectedSourceId('acc_slice');
      }
    }
  }, [open, intent]);

  if (!open || !intent) return null;

  const selectedAccount = accounts.find((a) => a.id === selectedSourceId) || accounts[0];
  const numericAmount = Number(amountStr || 0);

  const handleKeyPress = (key: string) => {
    if (intent.lockAmount) return;
    unlockAudioContext();
    playKeyClickTone();
    setErrorBanner(null);

    if (key === 'back') {
      setAmountStr((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
      return;
    }
    if (key === '.') {
      if (!amountStr.includes('.')) {
        setAmountStr((prev) => prev + '.');
      }
      return;
    }

    setAmountStr((prev) => {
      if (prev === '0') return key;
      if (prev.includes('.') && prev.split('.')[1].length >= 2) return prev;
      if (prev.replace('.', '').length >= 6) return prev;
      return prev + key;
    });
  };

  const handleInlineSheetBalanceCheck = async (pin: string) => {
    if (!sheetCheckAcc) return;
    try {
      const res = await fetch('/api/accounts/verify-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountId: sheetCheckAcc.id, pin }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPinError(data.error || 'Enter a valid 4-digit UPI PIN');
        return;
      }
      setSheetBalances((prev) => ({ ...prev, [sheetCheckAcc.id]: data.balance }));
      setPinModalOpen(false);
      setSheetCheckAcc(null);
    } catch {
      setPinError('Network error checking balance');
    }
  };

  const executePayment = async (pin?: string) => {
    setErrorBanner(null);
    setPinError(null);
    setPinModalOpen(false);
    setSourceSheetOpen(false);
    setAnimStage('shield');
    unlockAudioContext();

    try {
      const res = await fetch('/api/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientName: recipientName.trim() || intent.recipientName,
          recipientUpi: recipientUpi.trim() || intent.recipientUpi,
          amount: numericAmount,
          sourceAccountId: selectedSourceId,
          pin,
          category: selectedTag === 'Money Transfer' ? 'Money Transfer' : intent.category,
          note: note || selectedTag || undefined,
          billId: intent.billId,
        }),
      });
      const data = await res.json();

      await new Promise((r) => setTimeout(r, 1250));

      if (!res.ok) {
        if (res.status === 401) {
          setAnimStage('none');
          setPinMode('pay');
          setPinError(data.error || 'Enter a valid 4-digit UPI PIN');
          setPinModalOpen(true);
          return;
        }
        if (data.transaction) {
          setResultTxn(data.transaction);
          setAnimStage('failed');
          onSuccess({
            transaction: data.transaction,
            cashbackWon: 0,
            state: data.state,
          });
          return;
        }
        setAnimStage('none');
        setErrorBanner(data.error || 'Payment could not be completed');
        return;
      }

      setResultTxn(data.transaction);
      setCashbackWon(data.cashbackWon || 0);

      setAnimStage('green_burst');
      playPaytmSuccessChime();

      onSuccess({
        transaction: data.transaction,
        cashbackWon: data.cashbackWon || 0,
        state: data.state,
      });

      await new Promise((r) => setTimeout(r, 1750));
      setAnimStage('summary');
    } catch {
      setAnimStage('none');
      setErrorBanner('Network error while processing payment.');
    }
  };

  const handleProceedSecurely = () => {
    unlockAudioContext();
    if (!numericAmount || numericAmount <= 0) {
      setErrorBanner('Enter an amount greater than ₹0.');
      return;
    }
    setSourceSheetOpen(true);
  };

  const handlePayFromSheet = () => {
    if (selectedAccount.type === 'bank') {
      setPinMode('pay');
      setPinError(null);
      setPinModalOpen(true);
    } else {
      executePayment();
    }
  };

  const initials = (recipientName || 'PY')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-40 bg-[#E9EEF5] flex justify-center"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 320 }}
      >
        {animStage !== 'none' ? (
          <PaytmSuccessAnimation
            stage={animStage}
            recipientName={recipientName}
            recipientUpi={recipientUpi}
            amount={numericAmount}
            transaction={resultTxn}
            cashbackWon={cashbackWon}
            onCloseToHome={onClose}
            onCheckBalance={() => {
              onClose();
              onCheckBalanceFromSuccess();
            }}
            onPayAgain={() => {
              setAnimStage('none');
              setResultTxn(null);
            }}
            onOpenScanner={() => {
              onClose();
              onOpenScannerFromSuccess();
            }}
            onOpenCashback={() => {
              onClose();
              onOpenCashbackFromSuccess();
            }}
            onViewReceipt={(txn) => {
              onClose();
              onViewReceiptFromSuccess(txn);
            }}
          />
        ) : (
          <div className="flex-1 flex flex-col justify-between max-w-[430px] mx-auto w-full bg-white shadow-2xl">
            {/* Top Bar + Recipient Identity (01:51) */}
            <div>
              <header className="flex items-center justify-between px-4 pt-3 pb-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-10 h-10 -ml-1 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                  aria-label="Back"
                >
                  <ArrowLeft className="w-5 h-5 text-[#0D1B2A]" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditingRecipient((e) => !e)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F4F7FC] hover:bg-[#EAF4FF] text-xs font-bold text-[#002E6E] cursor-pointer"
                >
                  {editingRecipient ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Done
                    </>
                  ) : (
                    <>
                      <Pencil className="w-3 h-3" /> Edit Name / UPI
                    </>
                  )}
                </button>
              </header>

              <div className="flex flex-col items-center text-center px-4 pt-2">
                <div className="w-12 h-12 rounded-full bg-[#EDE7FE] text-[#4F378B] font-bold text-sm flex items-center justify-center mb-2">
                  {initials}
                </div>

                {editingRecipient ? (
                  <div className="w-full max-w-xs space-y-2 bg-[#F4F7FC] p-3 rounded-2xl">
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Recipient Name"
                      className="w-full h-9 rounded-xl bg-white px-3 text-sm font-bold text-[#0D1B2A] outline-none border border-slate-200 focus:border-[#00B9F1]"
                    />
                    <input
                      type="text"
                      value={recipientUpi}
                      onChange={(e) => setRecipientUpi(e.target.value)}
                      placeholder="UPI ID (e.g. name@okicici)"
                      className="w-full h-9 rounded-xl bg-white px-3 text-xs font-mono-num text-[#0D1B2A] outline-none border border-slate-200 focus:border-[#00B9F1]"
                    />
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-1.5 justify-center">
                      <h2 className="text-[16px] font-bold text-[#0D1B2A]">{recipientName}</h2>
                      <ScallopedCheckBadge variant="blue" size={16} />
                    </div>
                    <p className="text-xs text-[#5A6B82] mt-0.5">{maskUpiId(recipientUpi)}</p>
                  </>
                )}
              </div>
            </div>

            {/* Center Amount Display */}
            <div className="flex flex-col items-center justify-center px-4 my-auto">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-2xl font-bold text-slate-400">₹</span>
                <input
                  type="text"
                  inputMode="decimal"
                  readOnly={intent.lockAmount}
                  value={amountStr}
                  onChange={(e) => {
                    const v = e.target.value.replace(/[^0-9.]/g, '');
                    setAmountStr(v || '0');
                  }}
                  className="w-48 text-center text-[52px] font-extrabold text-[#0D1B2A] tabular-nums bg-transparent outline-none leading-none"
                />
              </div>

              {numericAmount > 0 && (
                <p className="text-xs text-[#5A6B82] mt-1 font-medium">
                  {numberToIndianWords(numericAmount)}
                </p>
              )}

              {showCustomNote && (
                <input
                  type="text"
                  autoFocus
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Type a message..."
                  className="mt-3 text-center text-xs bg-[#F4F7FC] rounded-full px-4 py-1.5 text-[#0D1B2A] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#00B9F1]/40"
                />
              )}

              {errorBanner && (
                <p className="mt-2 text-xs font-semibold text-red-600">{errorBanner}</p>
              )}
            </div>

            {/* Smart Tags Strip + Proceed CTA + Paytm Numeric Keypad (01:51 - 01:53) */}
            <div className="bg-white px-4 pb-4 space-y-3">
              {selectedTag ? (
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setSelectedTag(null)}
                    className="inline-flex items-center gap-2 bg-[#DEF2E6] text-[#111827] text-xs font-semibold px-3.5 py-1.5 rounded-xl cursor-pointer"
                  >
                    <MoneyTransferNoteIcon />
                    <span>{selectedTag}</span>
                    <X className="w-3.5 h-3.5 text-[#5A6B82]" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  <button
                    type="button"
                    onClick={() => setSelectedTag('Money Transfer')}
                    className="shrink-0 inline-flex items-center gap-1.5 bg-[#DEF2E6] text-[#111827] text-xs font-semibold px-3 py-1.5 rounded-xl cursor-pointer"
                  >
                    <MoneyTransferNoteIcon />
                    <span>Money Transfer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTag('Personal Expense')}
                    className="shrink-0 inline-flex items-center gap-1.5 bg-[#EAF4FF] text-[#111827] text-xs font-semibold px-3 py-1.5 rounded-xl cursor-pointer"
                  >
                    <ReceiptText className="w-3.5 h-3.5 text-[#0055B8]" />
                    <span>Personal Expense</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCustomNote((s) => !s)}
                    className="shrink-0 inline-flex items-center gap-1 bg-slate-100 text-[#111827] text-xs font-semibold px-3 py-1.5 rounded-xl cursor-pointer"
                  >
                    <span>+ Type Message</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleProceedSecurely}
                className="w-full h-12 rounded-full bg-[#004A8F] hover:bg-[#003B73] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Proceed Securely</span>
              </button>

              {!intent.lockAmount && (
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => handleKeyPress(d)}
                      className="h-11 rounded-xl bg-[#F4F7FC] hover:bg-[#EAF4FF] active:scale-95 text-lg font-bold text-[#0D1B2A] transition-transform cursor-pointer"
                    >
                      {d}
                    </button>
                  ))}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        const next = numericAmount + 100;
                        setAmountStr(String(next));
                      }}
                      className="h-11 rounded-xl bg-[#F4F7FC] hover:bg-[#EAF4FF] active:scale-95 text-base font-bold text-[#0D1B2A] cursor-pointer"
                      title="Add ₹100"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => handleKeyPress('.')}
                      className="h-11 rounded-xl bg-[#F4F7FC] hover:bg-[#EAF4FF] active:scale-95 text-lg font-bold text-[#0D1B2A] cursor-pointer"
                    >
                      .
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleKeyPress('0')}
                    className="h-11 rounded-xl bg-[#F4F7FC] hover:bg-[#EAF4FF] active:scale-95 text-lg font-bold text-[#0D1B2A] transition-transform cursor-pointer"
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={() => handleKeyPress('back')}
                    className="h-11 rounded-xl bg-[#F4F7FC] hover:bg-[#EAF4FF] active:scale-95 flex items-center justify-center text-[#0D1B2A] transition-transform cursor-pointer"
                    aria-label="Backspace"
                  >
                    <Delete className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Sheet: "Pay ₹X from" (01:54 - 01:55) */}
            <AnimatePresence>
              {sourceSheetOpen && (
                <motion.div
                  className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSourceSheetOpen(false)}
                >
                  <motion.div
                    className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 space-y-3.5 shadow-2xl"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto -mt-1" />
                    <div className="flex items-center justify-between">
                      <h3 className="text-[17px] font-extrabold text-[#0D1B2A] tabular-nums">
                        Pay ₹{numericAmount.toLocaleString('en-IN')} from
                      </h3>
                    </div>

                    <div className="space-y-2 max-h-72 overflow-y-auto">
                      {accounts.map((acc) => {
                        const isSelected = acc.id === selectedSourceId;
                        const disabled = acc.type === 'upi_lite' && !acc.active;
                        const checkedBal = sheetBalances[acc.id];
                        return (
                          <div
                            key={acc.id}
                            onClick={() => !disabled && setSelectedSourceId(acc.id)}
                            className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all ${
                              isSelected
                                ? 'border-[#002E6E] bg-[#EAF4FF]/60'
                                : 'border-slate-100 bg-white hover:bg-slate-50'
                            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                          >
                            <div className="flex items-start gap-3">
                              <div className="w-9 h-9 rounded-full bg-[#F4F7FC] flex items-center justify-center shrink-0 mt-0.5">
                                {acc.type === 'wallet' ? (
                                  <Wallet className="w-4.5 h-4.5 text-[#00B9F1]" />
                                ) : acc.type === 'upi_lite' ? (
                                  <Zap className="w-4.5 h-4.5 text-[#002E6E]" />
                                ) : (
                                  <BankBrandBadge badge={acc.brandBadge} color={acc.brandColor} />
                                )}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-[#0D1B2A]">{acc.name}</p>
                                <p className="text-xs text-[#5A6B82]">
                                  {acc.type === 'wallet'
                                    ? `Wallet Balance: ₹${(acc.balance ?? 0).toLocaleString('en-IN')}`
                                    : acc.type === 'upi_lite'
                                    ? acc.active
                                      ? `UPI Lite: ₹${(acc.balance ?? 0).toLocaleString('en-IN')}`
                                      : 'Inactive'
                                    : acc.accountLabel}
                                </p>
                                {acc.type === 'bank' && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSheetCheckAcc(acc);
                                      setPinMode('sheet_balance');
                                      setPinError(null);
                                      setPinModalOpen(true);
                                    }}
                                    className="text-xs font-bold text-[#0070D2] mt-1 cursor-pointer"
                                  >
                                    {checkedBal !== undefined
                                      ? `Balance: ₹${checkedBal.toLocaleString('en-IN')}`
                                      : 'Check Balance'}
                                  </button>
                                )}
                              </div>
                            </div>
                            <span
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                isSelected ? 'border-[#002E6E] bg-[#002E6E] text-white' : 'border-slate-300'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3" />}
                            </span>
                          </div>
                        );
                      })}

                      <button
                        type="button"
                        onClick={onOpenWalletTopUp}
                        className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 text-left cursor-pointer"
                      >
                        <span className="w-8 h-8 rounded-full bg-[#EAF4FF] text-[#0070D2] flex items-center justify-center">
                          <Plus className="w-4 h-4" />
                        </span>
                        <span className="text-xs font-bold text-[#0070D2]">
                          Add Bank Account / Top-up Wallet
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handlePayFromSheet}
                      className="w-full h-12 rounded-full bg-[#004A8F] hover:bg-[#003B73] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Pay Securely ₹{numericAmount.toLocaleString('en-IN')}</span>
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <UpiPinModal
              open={pinModalOpen}
              title={pinMode === 'sheet_balance' ? sheetCheckAcc?.name || '' : selectedAccount.name}
              subtitle={
                pinMode === 'sheet_balance'
                  ? sheetCheckAcc?.accountLabel || ''
                  : selectedAccount.accountLabel
              }
              amountLabel={
                pinMode === 'pay' && numericAmount > 0
                  ? `₹${numericAmount.toLocaleString('en-IN')}`
                  : undefined
              }
              errorMsg={pinError}
              onClose={() => {
                setPinModalOpen(false);
                setSheetCheckAcc(null);
              }}
              onSubmit={(pin) => {
                if (pinMode === 'sheet_balance') {
                  handleInlineSheetBalanceCheck(pin);
                } else {
                  executePayment(pin);
                }
              }}
            />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
