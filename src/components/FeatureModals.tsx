import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Search,
  Landmark,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Smartphone,
  CreditCard,
  Lightbulb,
  Car,
  Tv,
  Flame,
  Droplets,
  Wifi,
  ShieldCheck,
  Calculator,
  QrCode,
  Bell,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Plus,
  AlertCircle,
  Calendar,
  MoreVertical,
  MapPin,
  ChevronRight,
  Users,
  Share2,
  Settings,
  HelpCircle,
  Moon,
  Repeat,
  ShoppingBag,
  UserCheck,
  Gift,
  Download,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { BankOrWalletAccount, Contact, NotificationItem, Transaction } from '../types';
import type { PaymentIntent } from './PaymentFlowModal';
import {
  BankBrandBadge,
  GiftBoxIllustration,
  GooglePlayIcon,
  MoneyBagIllustration,
  MoneyTransferNoteIcon,
  PaytmUpiFooter,
  PaytmWordmark,
  ScallopedCheckBadge,
  UserSilhouetteAvatar,
} from './PaytmIcons';
import { maskUpiId, numberToIndianWords } from '../utils/soundAndWords';

// 1. Pay Anyone & Contact Search (matching Screenshot_2026-12-03-06-26-31-49 + custom Name/UPI creation)
export function PayContactsModal({
  open,
  contacts,
  transactions,
  onClose,
  onSelectContact,
  onOpenChatThread,
}: {
  open: boolean;
  contacts: Contact[];
  transactions: Transaction[];
  onClose: () => void;
  onSelectContact: (intent: PaymentIntent) => void;
  onOpenChatThread: (contact: { name: string; upiId: string; initials: string; avatarBg: string; avatarText: string }) => void;
}) {
  const [query, setQuery] = useState('');
  const [numericPad, setNumericPad] = useState(false);
  const [customMode, setCustomMode] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customUpi, setCustomUpi] = useState('');
  const [customAmount, setCustomAmount] = useState('');

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.phone.includes(query) ||
      c.upiId.toLowerCase().includes(query.toLowerCase())
  );

  const isMobileOrUpi = query.trim().length >= 3 && filtered.length === 0;

  const handleCustomPay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || !customUpi.trim()) return;
    onSelectContact({
      recipientName: customName.trim(),
      recipientUpi: customUpi.trim(),
      defaultAmount: customAmount ? Number(customAmount) : undefined,
      category: 'Money Transfer',
    });
    setCustomMode(false);
    setCustomName('');
    setCustomUpi('');
    setCustomAmount('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 bg-[#E9EEF5] flex justify-center"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 320 }}
        >
          <div className="max-w-[430px] mx-auto w-full flex-1 flex flex-col bg-[#F5F7FB] shadow-2xl">
            <div className="bg-[#F5F7FB] px-4 pt-3 pb-3 space-y-3">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-9 h-9 -ml-1 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
                  aria-label="Back"
                >
                  <ArrowLeft className="w-5 h-5 text-[#111827]" />
                </button>
                <button
                  type="button"
                  onClick={() => setCustomMode((m) => !m)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827] hover:bg-white px-2.5 py-1.5 rounded-full cursor-pointer"
                >
                  <Settings className="w-4 h-4 text-[#475569]" />
                  <span>{customMode ? 'Close Custom' : 'Settings / + New'}</span>
                </button>
              </div>

              <div>
                <h2 className="text-[26px] font-extrabold text-[#111827] tracking-tight leading-tight">
                  Pay Anyone
                </h2>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className="text-xs font-medium text-[#334155]">
                    Send money to any UPI app
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-black tracking-tight">
                      <span className="text-[#002E6E]">pay</span>
                      <span className="text-[#00B9F1]">tm</span>
                    </span>
                    <span className="w-4 h-4 rounded-full bg-[#5F259F] text-white text-[9px] font-bold flex items-center justify-center">
                      पे
                    </span>
                    <span className="w-4 h-4 rounded-full bg-[#1A73E8] text-white text-[9px] font-bold flex items-center justify-center">
                      G
                    </span>
                    <span className="text-[9.5px] font-black italic text-[#0F172A]">
                      BHIM<span className="text-[#F97316]">›</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex-1 flex items-center gap-2 rounded-full border border-[#C7D2E0] focus-within:border-[#0070D2] px-4 h-11 bg-white">
                  <input
                    type={numericPad ? 'tel' : 'text'}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter Name, Mobile No. or UPI..."
                    className="w-full bg-transparent text-sm outline-none text-[#111827]"
                  />
                  <button
                    type="button"
                    onClick={() => setNumericPad((n) => !n)}
                    className="text-[10.5px] font-extrabold text-[#0070D2] border border-[#0070D2]/30 rounded px-1.5 py-0.5 cursor-pointer shrink-0"
                  >
                    {numericPad ? 'ABC' : '123'}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setCustomMode((m) => !m)}
                  className="flex flex-col items-center justify-center text-[#0055B8] shrink-0 cursor-pointer"
                >
                  <Users className="w-5 h-5" />
                  <span className="text-[10px] font-bold">Contacts</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3.5">
              {customMode && (
                <form onSubmit={handleCustomPay} className="bg-white rounded-3xl p-4 space-y-2.5 shadow-xs border border-slate-100">
                  <p className="text-xs font-extrabold text-[#002E6E]">Pay Custom Name &amp; UPI ID</p>
                  <input
                    type="text"
                    required
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="Recipient Name"
                    className="w-full h-10 rounded-xl bg-[#F4F7FC] px-3 text-sm outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={customUpi}
                    onChange={(e) => setCustomUpi(e.target.value)}
                    placeholder="UPI ID (e.g. name@nyes)"
                    className="w-full h-10 rounded-xl bg-[#F4F7FC] px-3 text-sm font-mono-num outline-none"
                  />
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Amount in ₹ (optional)"
                    className="w-full h-10 rounded-xl bg-[#F4F7FC] px-3 text-sm tabular-nums outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full h-10 rounded-full bg-[#002E6E] text-white text-xs font-bold cursor-pointer"
                  >
                    Proceed to Pay
                  </button>
                </form>
              )}

              {isMobileOrUpi && (
                <button
                  type="button"
                  onClick={() =>
                    onSelectContact({
                      recipientName: query.trim(),
                      recipientUpi: query.includes('@') ? query.trim() : `${query.trim()}@paytm`,
                      category: 'Money Transfer',
                    })
                  }
                  className="w-full bg-[#EAF4FF] border border-[#00B9F1]/40 rounded-2xl p-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-bold text-[#002E6E]">Pay "{query.trim()}"</p>
                    <p className="text-xs text-[#5A6B82]">Instant UPI Transfer</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#002E6E]" />
                </button>
              )}

              {/* Suggestions 4x2 Circular Avatar Grid (Screenshot_2026-12-03-06-26-31-49) */}
              {query.trim().length === 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-[17px] font-extrabold text-[#111827]">Suggestions</h3>
                  <div className="bg-white rounded-[22px] p-4 shadow-[0_2px_10px_rgba(0,46,110,0.04)] grid grid-cols-4 gap-y-4 gap-x-2">
                    {contacts.slice(0, 8).map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() =>
                          onOpenChatThread({
                            name: c.name,
                            upiId: c.upiId,
                            initials: c.initials,
                            avatarBg: c.avatarBg,
                            avatarText: c.avatarText,
                          })
                        }
                        className="flex flex-col items-center gap-1.5 text-center cursor-pointer active:scale-95 transition-transform"
                      >
                        <div
                          className="w-14 h-14 rounded-full flex items-center justify-center text-base font-extrabold shadow-2xs"
                          style={{ backgroundColor: c.avatarBg, color: c.avatarText }}
                        >
                          {c.initials}
                        </div>
                        <span className="text-[11px] font-medium text-[#111827] leading-tight line-clamp-2">
                          {c.name.split(' ').slice(0, 2).join(' ')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Exclusive offer & Split Bills Strip */}
              {query.trim().length === 0 && (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setCustomMode(true)}
                    className="w-full bg-[#DAF1FC] rounded-[20px] px-4 py-3 flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <GiftBoxIllustration size={32} />
                      <div>
                        <p className="text-[14px] font-extrabold text-[#111827]">Exclusive offer for You!</p>
                        <p className="text-xs text-[#334155]">Claim your cashback now</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#111827]" />
                  </button>

                  <div className="bg-[#EAF6F3] rounded-full px-4 py-2.5 flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-medium text-[#1E293B]">
                      Split bills with your friends on Paytm
                    </span>
                    <button
                      type="button"
                      onClick={() => setCustomMode(true)}
                      className="px-3 py-1 rounded-full bg-white border border-[#0055B8] text-[#0055B8] text-[11px] font-bold shrink-0 cursor-pointer"
                    >
                      Try Now ›
                    </button>
                  </div>
                </div>
              )}

              {/* Full Recent Payments List */}
              <div className="bg-white rounded-[22px] px-4 py-1 shadow-[0_2px_10px_rgba(0,46,110,0.04)]">
                {filtered.map((c) => {
                  const lastTxn = transactions.find(
                    (t) => t.title.toLowerCase() === c.name.toLowerCase()
                  );

                  return (
                    <div
                      key={c.id}
                      onClick={() =>
                        onOpenChatThread({
                          name: c.name,
                          upiId: c.upiId,
                          initials: c.initials,
                          avatarBg: c.avatarBg,
                          avatarText: c.avatarText,
                        })
                      }
                      className="w-full py-3 flex items-center justify-between gap-3 border-b border-slate-100 last:border-b-0 hover:bg-slate-50/60 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                          style={{ backgroundColor: c.avatarBg, color: c.avatarText }}
                        >
                          {c.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-bold text-[#0D1B2A] truncate">{c.name}</p>
                          {lastTxn ? (
                            <p className="text-[11px] text-[#5A6B82] flex items-center gap-1 truncate">
                              {lastTxn.status === 'failed' ? (
                                <>
                                  <AlertCircle className="w-3.5 h-3.5 fill-[#E53935] text-white shrink-0" />
                                  <span className="truncate">
                                    Your payment of ₹{lastTxn.amount.toLocaleString('en-IN')} failed
                                  </span>
                                </>
                              ) : (
                                <span className="truncate">
                                  ₹{lastTxn.amount.toLocaleString('en-IN')} Sent · {lastTxn.displayTime}
                                </span>
                              )}
                            </p>
                          ) : (
                            <p className="text-[11px] text-[#5A6B82] truncate">
                              {maskUpiId(c.upiId)}
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectContact({
                            recipientName: c.name,
                            recipientUpi: c.upiId,
                            category: 'Money Transfer',
                          });
                        }}
                        className="px-4 py-1.5 rounded-full bg-[#EAF4FF] hover:bg-[#D5EAFF] text-[#0055B8] text-xs font-bold shrink-0 cursor-pointer"
                      >
                        Pay
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <PaytmUpiFooter />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 1B. Paytm Chat-Style Payment Thread Screen (matching Video WA0011 01:49 - 01:50)
export function ChatThreadModal({
  contact,
  transactions,
  onClose,
  onPaySecurely,
  onOpenReceipt,
}: {
  contact: { name: string; upiId: string; initials: string; avatarBg: string; avatarText: string } | null;
  transactions: Transaction[];
  onClose: () => void;
  onPaySecurely: (intent: PaymentIntent) => void;
  onOpenReceipt: (txn: Transaction) => void;
}) {
  if (!contact) return null;

  const threadTxns = transactions
    .filter((t) => t.title.toLowerCase() === contact.name.toLowerCase())
    .slice()
    .reverse();

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-40 bg-[#E9EEF5] flex justify-center"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 320 }}
      >
        <div className="max-w-[430px] mx-auto w-full flex-1 flex flex-col bg-[#F4F7FC] shadow-2xl">
          {/* Header */}
          <header className="bg-white px-4 py-3 flex items-center justify-between border-b border-slate-100">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 -ml-1 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5 text-[#0D1B2A]" />
              </button>
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                style={{ backgroundColor: contact.avatarBg, color: contact.avatarText }}
              >
                {contact.initials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0D1B2A] truncate">{contact.name}</p>
                <p className="text-[11px] text-[#5A6B82] truncate">{maskUpiId(contact.upiId)}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0 text-[#0D1B2A]">
              <button type="button" className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center">
                <Calendar className="w-4.5 h-4.5" />
              </button>
              <button type="button" className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center">
                <MoreVertical className="w-4.5 h-4.5" />
              </button>
            </div>
          </header>

          {/* Chat Bubbles */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {threadTxns.length === 0 ? (
              <div className="text-center py-12 text-xs text-[#5A6B82]">
                Start paying {contact.name} securely via UPI or Paytm Wallet.
              </div>
            ) : (
              threadTxns.map((txn, idx) => {
                const dateLabel = txn.displayTime.startsWith('Today')
                  ? 'Today'
                  : txn.displayTime.split(',')[0];
                const prevTxn = idx > 0 ? threadTxns[idx - 1] : null;
                const prevDateLabel = prevTxn
                  ? prevTxn.displayTime.startsWith('Today')
                    ? 'Today'
                    : prevTxn.displayTime.split(',')[0]
                  : null;
                const showDivider = dateLabel !== prevDateLabel;

                return (
                  <React.Fragment key={txn.id}>
                    {showDivider && (
                      <div className="flex justify-center">
                        <span className="bg-white/90 text-[#5A6B82] text-[10.5px] font-semibold px-3 py-1 rounded-full shadow-2xs">
                          {dateLabel}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-col items-end space-y-1">
                      <button
                        type="button"
                        onClick={() => onOpenReceipt(txn)}
                        className={`w-64 rounded-2xl p-3.5 text-left shadow-xs border transition-transform active:scale-[0.98] cursor-pointer ${
                          txn.status === 'failed'
                            ? 'bg-[#FFEAEA] border-red-200'
                            : 'bg-[#DCEEFF] border-[#BBDDFB]'
                        }`}
                      >
                        {txn.status === 'failed' ? (
                          <>
                            <p className="text-xs font-bold text-[#D93025]">Failed</p>
                            <p className="text-[11px] text-slate-700 mt-0.5">
                              Your payment of ₹{txn.amount.toLocaleString('en-IN')} failed.
                            </p>
                            <p className="text-[10px] text-[#5A6B82] text-right mt-1.5">
                              {txn.displayTime.split(',')[1]?.trim() || txn.displayTime}
                            </p>
                          </>
                        ) : (
                          <>
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2">
                                <span className="text-2xl font-extrabold text-[#0D1B2A] tabular-nums">
                                  ₹{txn.amount.toLocaleString('en-IN')}
                                </span>
                                <ScallopedCheckBadge variant="green" size={20} animated={true} delay={0.08} />
                              </div>
                              <span className="text-[11px] font-extrabold opacity-30 text-[#002E6E]">
                                paytm
                              </span>
                            </div>

                            <p className="text-xs font-semibold text-[#0D1B2A]">
                              Sent to Bank A/c
                            </p>
                            <div className="flex items-center justify-between mt-1.5">
                              <span className="text-[10px] text-[#5A6B82]">
                                {txn.displayTime.split(',')[1]?.trim() || txn.displayTime}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#002E6E]" />
                            </div>
                          </>
                        )}
                      </button>
                    </div>
                  </React.Fragment>
                );
              })
            )}

            <div className="bg-white rounded-2xl p-3.5 border border-slate-100 space-y-1">
              <p className="text-xs font-medium text-[#0D1B2A]">
                {contact.name} is not on Paytm. 😉
              </p>
              <p className="text-[11.5px] text-[#5A6B82]">
                Refer them and win exciting rewards
              </p>
              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onPaySecurely({
                      recipientName: contact.name,
                      recipientUpi: contact.upiId,
                      category: 'Money Transfer',
                    })
                  }
                  className="text-xs font-bold text-[#0070D2] cursor-pointer"
                >
                  Refer Them ›
                </button>
                <span className="text-[10px] text-slate-400">7:34 PM</span>
              </div>
            </div>
          </div>

          {/* Bottom Pay Securely CTA */}
          <div className="p-4 bg-white border-t border-slate-100">
            <button
              type="button"
              onClick={() =>
                onPaySecurely({
                  recipientName: contact.name,
                  recipientUpi: contact.upiId,
                  category: 'Money Transfer',
                })
              }
              className="w-full h-12 rounded-full bg-[#004A8F] hover:bg-[#003B73] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Pay Securely</span>
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// 2. Bank Transfer & Self Account Transfer Sheet
// 2. Bank Transfers Full Screen (matching Screenshot_2026-12-03-06-26-35-48)
export function BankSelfTransferModal({
  open,
  accounts,
  onClose,
  onStartPayment,
}: {
  open: boolean;
  accounts: BankOrWalletAccount[];
  onClose: () => void;
  onStartPayment: (intent: PaymentIntent) => void;
}) {
  const [activeMode, setActiveMode] = useState<'hub' | 'account' | 'upi' | 'self'>('hub');
  const [holderName, setHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [upiInput, setUpiInput] = useState('');
  const [beneficiaryQuery, setBeneficiaryQuery] = useState('');

  const handleBankSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!holderName.trim() || !accountNumber.trim()) return;
    onStartPayment({
      recipientName: holderName.trim(),
      recipientUpi: `A/c **${accountNumber.slice(-4)} · ${ifsc.toUpperCase() || 'IFSC'}`,
      category: 'Money Transfer',
    });
    setActiveMode('hub');
  };

  const handleUpiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!upiInput.trim()) return;
    const cleaned = upiInput.trim();
    onStartPayment({
      recipientName: cleaned.split('@')[0] || cleaned,
      recipientUpi: cleaned.includes('@') ? cleaned : `${cleaned}@paytm`,
      category: 'Money Transfer',
    });
    setUpiInput('');
    setActiveMode('hub');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 bg-[#E9EEF5] flex justify-center"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 320 }}
        >
          <div className="w-full max-w-[430px] h-full bg-[#F5F7FB] overflow-y-auto flex flex-col shadow-2xl">
            <header className="px-4 pt-3 pb-2">
              <button
                type="button"
                onClick={() => (activeMode === 'hub' ? onClose() : setActiveMode('hub'))}
                className="w-9 h-9 -ml-1 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
                aria-label="Back"
              >
                <ArrowLeft className="w-5 h-5 text-[#111827]" />
              </button>
              <h2 className="text-[26px] font-extrabold text-[#111827] tracking-tight mt-1">
                {activeMode === 'account'
                  ? 'Transfer to Account'
                  : activeMode === 'upi'
                  ? 'Transfer to UPI ID'
                  : activeMode === 'self'
                  ? 'Self Transfer'
                  : 'Bank Transfers'}
              </h2>
            </header>

            <div className="px-4 py-2 space-y-3.5 flex-1">
              {activeMode === 'hub' && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveMode('account')}
                    className="w-full bg-white rounded-[22px] p-4 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex items-center justify-between gap-3 text-left cursor-pointer active:scale-[0.99] transition-transform"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-12 h-12 rounded-full bg-[#EAF4FF] flex items-center justify-center shrink-0">
                        <Landmark className="w-6 h-6 text-[#002E6E]" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[16px] font-extrabold text-[#111827]">Transfer to Account</p>
                        <p className="text-xs text-[#5A6B82]">Send money to any Bank instantly</p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#111827] shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveMode('upi')}
                    className="w-full bg-white rounded-[22px] p-4 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex items-center justify-between gap-3 text-left cursor-pointer active:scale-[0.99] transition-transform"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-[#EAF4FF] grid grid-cols-2 gap-0.5 p-2 place-items-center shrink-0">
                        <span className="w-3.5 h-3.5 rounded-full bg-[#5F259F] text-white text-[7px] font-bold flex items-center justify-center">पे</span>
                        <span className="w-3.5 h-3.5 rounded-full bg-[#F97316] text-white text-[7px] font-bold flex items-center justify-center">B</span>
                        <span className="w-3.5 h-3.5 rounded-full bg-[#00B9F1] text-white text-[7px] font-bold flex items-center justify-center">P</span>
                        <span className="w-3.5 h-3.5 rounded-full bg-[#1A73E8] text-white text-[7px] font-bold flex items-center justify-center">G</span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[16px] font-extrabold text-[#111827]">Transfer to UPI ID</p>
                        <p className="text-xs text-[#5A6B82] leading-snug">
                          Send money to Gpay, Phonepe, Bhim or any UPI app
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#111827] shrink-0" />
                  </button>

                  <div className="bg-white rounded-[22px] overflow-hidden shadow-[0_2px_10px_rgba(0,46,110,0.04)]">
                    <div className="p-4 space-y-4">
                      <div className="flex items-center gap-3.5">
                        <span className="w-12 h-12 rounded-full bg-[#EAF4FF] flex items-center justify-center shrink-0">
                          <UserCheck className="w-6 h-6 text-[#002E6E]" />
                        </span>
                        <div>
                          <p className="text-[16px] font-extrabold text-[#111827]">Self Transfer</p>
                          <p className="text-xs text-[#5A6B82]">
                            Select A/c where you want to send money
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-center">
                        <button
                          type="button"
                          onClick={() => setActiveMode('self')}
                          className="h-10 px-6 rounded-full bg-[#003B95] hover:bg-[#002E6E] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" /> Self Transfer / Bank A/c
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#EEF2F7] px-4 py-2.5 flex items-center gap-2.5 text-[11.5px] text-[#334155]">
                      <AlertCircle className="w-4 h-4 text-[#5A6B82] shrink-0" />
                      <span>
                        Transfer instantly between your {accounts.filter((a) => a.type === 'bank').length} linked bank accounts &amp; Wallet
                      </span>
                    </div>
                  </div>

                  <div className="bg-white rounded-[22px] p-4 shadow-[0_2px_10px_rgba(0,46,110,0.04)] space-y-3">
                    <p className="text-[15px] font-extrabold text-[#111827]">
                      Recents &amp; Saved Beneficiaries
                    </p>
                    <div className="flex items-center gap-2.5 h-11 rounded-full border border-slate-300 px-3.5">
                      <Search className="w-4 h-4 text-[#0070D2]" />
                      <input
                        type="text"
                        value={beneficiaryQuery}
                        onChange={(e) => setBeneficiaryQuery(e.target.value)}
                        placeholder="Search Name, Mobile, UPI ID ..."
                        className="w-full text-sm outline-none bg-transparent"
                      />
                    </div>
                    {beneficiaryQuery.trim().length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          onStartPayment({
                            recipientName: beneficiaryQuery.trim(),
                            recipientUpi: beneficiaryQuery.includes('@')
                              ? beneficiaryQuery.trim()
                              : `${beneficiaryQuery.trim()}@paytm`,
                            category: 'Money Transfer',
                          })
                        }
                        className="w-full p-3 rounded-2xl bg-[#EAF4FF] flex items-center justify-between text-xs font-bold text-[#002E6E] cursor-pointer"
                      >
                        <span>Pay "{beneficiaryQuery.trim()}"</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </>
              )}

              {activeMode === 'account' && (
                <form onSubmit={handleBankSubmit} className="bg-white rounded-[22px] p-4 space-y-3 shadow-xs">
                  <input
                    type="text"
                    required
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                    placeholder="Account Holder Name"
                    className="w-full h-11 rounded-xl bg-[#F4F7FC] px-3.5 text-sm outline-none focus:ring-2 focus:ring-[#00B9F1]"
                  />
                  <input
                    type="text"
                    required
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="Bank Account Number"
                    className="w-full h-11 rounded-xl bg-[#F4F7FC] px-3.5 text-sm font-mono-num outline-none focus:ring-2 focus:ring-[#00B9F1]"
                  />
                  <input
                    type="text"
                    required
                    value={ifsc}
                    onChange={(e) => setIfsc(e.target.value.toUpperCase())}
                    placeholder="IFSC Code (e.g. SBIN0001234)"
                    className="w-full h-11 rounded-xl bg-[#F4F7FC] px-3.5 text-sm font-mono-num uppercase outline-none focus:ring-2 focus:ring-[#00B9F1]"
                  />
                  <button
                    type="submit"
                    className="w-full h-12 rounded-full bg-[#002E6E] text-white font-bold text-sm cursor-pointer"
                  >
                    Proceed to Pay
                  </button>
                </form>
              )}

              {activeMode === 'upi' && (
                <form onSubmit={handleUpiSubmit} className="bg-white rounded-[22px] p-4 space-y-3 shadow-xs">
                  <input
                    type="text"
                    required
                    value={upiInput}
                    onChange={(e) => setUpiInput(e.target.value)}
                    placeholder="Enter UPI ID (e.g. rahul@okicici)"
                    className="w-full h-11 rounded-xl bg-[#F4F7FC] px-3.5 text-sm outline-none focus:ring-2 focus:ring-[#00B9F1]"
                  />
                  <button
                    type="submit"
                    className="w-full h-12 rounded-full bg-[#002E6E] text-white font-bold text-sm cursor-pointer"
                  >
                    Verify &amp; Pay
                  </button>
                </form>
              )}

              {activeMode === 'self' && (
                <div className="space-y-2.5">
                  {accounts
                    .filter((a) => a.type === 'wallet' || a.type === 'bank')
                    .map((acc) => (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() =>
                          onStartPayment({
                            recipientName: `Self · ${acc.name}`,
                            recipientUpi: acc.type === 'wallet' ? 'self-wallet' : acc.upiId || acc.accountLabel,
                            category: 'Money Transfer',
                          })
                        }
                        className="w-full bg-white rounded-2xl p-4 flex items-center justify-between shadow-2xs text-left cursor-pointer hover:bg-[#EAF4FF]/40"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#EAF4FF] flex items-center justify-center text-[#002E6E]">
                            <Landmark className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#0D1B2A]">{acc.name}</p>
                            <p className="text-xs text-[#5A6B82]">{acc.accountLabel}</p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#002E6E]" />
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 3. Recharge & Bills Utility Modal
export type UtilityServiceId =
  | 'mobile'
  | 'credit_card'
  | 'electricity'
  | 'fastag'
  | 'dth'
  | 'gas'
  | 'water'
  | 'broadband'
  | 'google_play';

const UTILITY_CONFIG: Record<
  UtilityServiceId,
  { title: string; label: string; placeholder: string; presets: number[]; category: Transaction['category'] }
> = {
  mobile: {
    title: 'Mobile Recharge',
    label: '10-Digit Mobile Number',
    placeholder: '9876543210',
    presets: [239, 299, 666, 719],
    category: 'Recharge',
  },
  credit_card: {
    title: 'Credit Card Bill',
    label: 'Last 4 Digits / Card Number',
    placeholder: '4321',
    presets: [1500, 3200, 5000, 10000],
    category: 'Bill Payment',
  },
  electricity: {
    title: 'Electricity Bill',
    label: 'Consumer Number',
    placeholder: '2192990893',
    presets: [850, 1167, 1840, 2500],
    category: 'Bill Payment',
  },
  fastag: {
    title: 'FASTag Recharge',
    label: 'Vehicle Registration Number',
    placeholder: 'DL 01 AB 4321',
    presets: [200, 500, 1000, 2000],
    category: 'Recharge',
  },
  dth: {
    title: 'DTH Recharge',
    label: 'Subscriber ID',
    placeholder: '1049283711',
    presets: [250, 350, 499, 999],
    category: 'Recharge',
  },
  gas: {
    title: 'Piped Gas Bill',
    label: 'BP Number',
    placeholder: '4000192837',
    presets: [450, 780, 1200],
    category: 'Bill Payment',
  },
  water: {
    title: 'Water Bill',
    label: 'KNO / Consumer ID',
    placeholder: '991827364',
    presets: [320, 640, 950],
    category: 'Bill Payment',
  },
  broadband: {
    title: 'Broadband & Fiber',
    label: 'Account / Landline ID',
    placeholder: '0114928371',
    presets: [599, 799, 999, 1499],
    category: 'Bill Payment',
  },
  google_play: {
    title: 'Google Play Recharge',
    label: 'Recipient Email / Mobile',
    placeholder: 'dev@gmail.com',
    presets: [100, 250, 500, 1000],
    category: 'Recharge',
  },
};

export function UtilityBillModal({
  service,
  onClose,
  onProceed,
}: {
  service: UtilityServiceId | null;
  onClose: () => void;
  onProceed: (intent: PaymentIntent) => void;
}) {
  const [identifier, setIdentifier] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedFastagBank, setSelectedFastagBank] = useState('ICICI Bank');

  if (!service) return null;
  const cfg = UTILITY_CONFIG[service];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const idVal = identifier.trim() || cfg.placeholder;
    const amt = Number(amount || cfg.presets[0]);
    onProceed({
      recipientName: service === 'fastag' ? `${selectedFastagBank} FASTag · ${idVal}` : `${cfg.title} · ${idVal}`,
      recipientUpi: `${service}@bharatbillpay`,
      defaultAmount: amt,
      category: cfg.category,
      note: cfg.title,
    });
    setIdentifier('');
    setAmount('');
  };

  // Dedicated Full-Screen FASTag UI matching Screenshot_2026-12-03-06-26-50-53
  if (service === 'fastag') {
    const fastagBanks = [
      { name: 'IDFC First Bank', short: 'IDFC', bg: '#991B1B' },
      { name: 'ICICI Bank', short: 'i', bg: '#EA580C' },
      { name: 'HDFC Bank', short: 'HDFC', bg: '#002E6E' },
      { name: 'Bajaj Pay', short: 'B', bg: '#0066D6' },
      { name: 'SBI - State Bank of...', short: 'SBI', bg: '#0EA5E9' },
      { name: 'Airtel Payments..', short: 'airtel', bg: '#DC2626' },
      { name: 'Axis Bank', short: 'A', bg: '#9D174D' },
    ];

    return (
      <AnimatePresence>
        <motion.div
          className="fixed inset-0 z-40 bg-[#E9EEF5] flex justify-center"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 320 }}
        >
          <div className="w-full max-w-[430px] h-full bg-[#F5F7FB] overflow-y-auto flex flex-col shadow-2xl">
            <header className="px-4 py-3 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 -ml-1 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5 text-[#111827]" />
              </button>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <span className="font-extrabold text-sm">paytm</span>
                <span>|</span>
                <span className="text-[11px] font-bold">Bharat Connect</span>
              </div>
            </header>

            <div className="px-4 pb-6 space-y-4">
              <div>
                <h2 className="text-[22px] font-extrabold text-[#111827] leading-tight">
                  FASTag: Check Balance &amp; Recharge
                </h2>
                <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-slate-200/80 text-[11px] font-bold text-[#334155] tabular-nums">
                  ₹0
                </span>
              </div>

              <div className="bg-[#DCF5E8] rounded-full px-3.5 py-2 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#14532D]">
                  🪙 Assured 10,000 Gold Coins every month
                </span>
                <span className="text-xs font-bold text-[#0070D2] shrink-0">View All ›</span>
              </div>

              <div className="bg-white rounded-[22px] p-4 shadow-2xs space-y-3.5">
                <h3 className="text-[16px] font-extrabold text-[#111827]">Select your FASTag Bank</h3>
                <div className="grid grid-cols-4 gap-y-4 gap-x-2 text-center">
                  {fastagBanks.map((b) => (
                    <button
                      key={b.name}
                      type="button"
                      onClick={() => setSelectedFastagBank(b.name)}
                      className="flex flex-col items-center gap-1.5 cursor-pointer"
                    >
                      <span
                        className={`w-12 h-12 rounded-full text-white text-[11px] font-extrabold flex items-center justify-center transition-transform ${
                          selectedFastagBank === b.name ? 'ring-3 ring-[#00B9F1] scale-105' : ''
                        }`}
                        style={{ backgroundColor: b.bg }}
                      >
                        {b.short}
                      </span>
                      <span className="text-[11px] font-medium text-[#111827] leading-tight line-clamp-2">
                        {b.name}
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedFastagBank('Paytm Payments Bank')}
                    className="flex flex-col items-center gap-1.5 cursor-pointer"
                  >
                    <span className="w-12 h-12 rounded-full border border-[#0070D2]/30 bg-[#F4F8FF] text-[#0055B8] flex items-center justify-center">
                      <ArrowRight className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-medium text-[#111827]">View All</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 px-2">
                <span className="h-[1px] flex-1 bg-slate-200" />
                <span className="text-xs font-bold text-[#5A6B82]">OR</span>
                <span className="h-[1px] flex-1 bg-slate-200" />
              </div>

              <form onSubmit={handleSubmit} className="bg-white rounded-[22px] p-4 shadow-2xs space-y-3.5">
                <h3 className="text-[16px] font-extrabold text-[#111827]">Find your FASTag Bank</h3>
                <div className="flex items-stretch rounded-xl border border-slate-300 overflow-hidden">
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value.toUpperCase())}
                    placeholder="Enter Vehicle Number"
                    className="flex-1 px-3.5 py-3 text-sm font-semibold uppercase outline-none"
                  />
                  <div className="bg-[#002E6E] text-white px-3 flex flex-col items-center justify-center text-[10px] font-extrabold">
                    <span className="w-3 h-3 rounded-full bg-white/30 mb-0.5" />
                    IND
                  </div>
                </div>
                <p className="text-[11px] text-[#5A6B82]">
                  We will automatically detect your FASTag bank ({selectedFastagBank}). Your Vehicle Number is all we need.
                </p>

                <div className="flex flex-wrap gap-2">
                  {cfg.presets.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setAmount(String(p))}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold tabular-nums cursor-pointer ${
                        Number(amount || cfg.presets[0]) === p
                          ? 'bg-[#002E6E] text-white'
                          : 'bg-[#EAF4FF] text-[#002E6E]'
                      }`}
                    >
                      ₹{p}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full h-11 rounded-full bg-[#002E6E] text-white font-bold text-sm cursor-pointer"
                >
                  Proceed to Recharge FASTag
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 backdrop-blur-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 shadow-2xl space-y-4"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#0D1B2A]">{cfg.title}</h3>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-[#5A6B82] block mb-1.5">
                {cfg.label}
              </label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={cfg.placeholder}
                className="w-full h-11 rounded-xl bg-[#F4F7FC] px-3.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#00B9F1]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#5A6B82] block mb-1.5">
                Select Plan / Amount (₹)
              </label>
              <div className="flex flex-wrap gap-2 mb-2.5">
                {cfg.presets.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAmount(String(p))}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold tabular-nums cursor-pointer transition-colors ${
                      Number(amount) === p
                        ? 'bg-[#002E6E] text-white'
                        : 'bg-[#EAF4FF] text-[#002E6E]'
                    }`}
                  >
                    ₹{p}
                  </button>
                ))}
              </div>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={String(cfg.presets[0])}
                className="w-full h-11 rounded-xl bg-[#F4F7FC] px-3.5 text-sm font-bold tabular-nums outline-none focus:ring-2 focus:ring-[#00B9F1]"
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-full bg-[#002E6E] text-white font-bold text-sm cursor-pointer"
            >
              Proceed to Pay
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// 4. View All Recharge & Bills Directory
export function AllBillsModal({
  open,
  onClose,
  onSelectService,
}: {
  open: boolean;
  onClose: () => void;
  onSelectService: (id: UtilityServiceId) => void;
}) {
  const items: { id: UtilityServiceId; label: string; icon: React.ReactNode }[] = [
    { id: 'mobile', label: 'Mobile Recharge', icon: <Smartphone className="w-6 h-6 text-[#0055B8]" /> },
    { id: 'credit_card', label: 'Credit Card Bill', icon: <CreditCard className="w-6 h-6 text-[#0055B8]" /> },
    { id: 'electricity', label: 'Electricity Bill', icon: <Lightbulb className="w-6 h-6 text-[#0055B8]" /> },
    { id: 'fastag', label: 'FASTag Recharge', icon: <Car className="w-6 h-6 text-[#0055B8]" /> },
    { id: 'dth', label: 'DTH Recharge', icon: <Tv className="w-6 h-6 text-[#0055B8]" /> },
    { id: 'gas', label: 'Piped Gas', icon: <Flame className="w-6 h-6 text-[#0055B8]" /> },
    { id: 'water', label: 'Water Bill', icon: <Droplets className="w-6 h-6 text-[#0055B8]" /> },
    { id: 'broadband', label: 'Broadband', icon: <Wifi className="w-6 h-6 text-[#0055B8]" /> },
    { id: 'google_play', label: 'Google Play', icon: <GooglePlayIcon /> },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 shadow-2xl"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#0D1B2A]">All Recharge &amp; Bills</h3>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3 pb-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectService(item.id);
                  }}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-[#F4F7FC] hover:bg-[#EAF4FF] transition-colors cursor-pointer"
                >
                  {item.icon}
                  <span className="text-[11px] font-semibold text-center text-[#0D1B2A] leading-tight">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 5. Exclusive Cashback Scratch Card Modal
export function CashbackOfferModal({
  open,
  claimed,
  onClose,
  onClaimed,
}: {
  open: boolean;
  claimed: boolean;
  onClose: () => void;
  onClaimed: (state: unknown) => void;
}) {
  const [claiming, setClaiming] = useState(false);
  const [reward, setReward] = useState<number | null>(claimed ? 51 : null);

  const handleClaim = async () => {
    if (claimed || claiming) return;
    setClaiming(true);
    try {
      const res = await fetch('/api/cashback/claim', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        setReward(data.reward);
        onClaimed(data.state);
      }
    } finally {
      setClaiming(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-sm bg-white rounded-3xl p-6 text-center shadow-2xl space-y-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {reward ? (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gradient-to-br from-[#002E6E] to-[#00B9F1] text-white rounded-3xl p-6 space-y-2"
              >
                <Sparkles className="w-10 h-10 mx-auto text-amber-300" />
                <p className="text-xs uppercase tracking-wider font-bold text-sky-100">
                  Cashback Credited!
                </p>
                <p className="text-4xl font-extrabold tabular-nums">₹{reward}</p>
                <p className="text-xs text-sky-100">Added directly to your Paytm Wallet</p>
              </motion.div>
            ) : (
              <div className="bg-gradient-to-br from-[#DFF3FF] to-[#EAF4FF] rounded-3xl p-6 space-y-3">
                <div className="flex justify-center">
                  <GiftBoxIllustration size={56} />
                </div>
                <h3 className="text-lg font-extrabold text-[#002E6E]">
                  Exclusive Cashback Unlocked!
                </h3>
                <p className="text-xs text-[#5A6B82]">
                  Tap below to scratch &amp; credit instant cashback to your Paytm Wallet.
                </p>
                <button
                  type="button"
                  disabled={claiming}
                  onClick={handleClaim}
                  className="w-full h-11 rounded-full bg-[#002E6E] text-white font-bold text-sm cursor-pointer"
                >
                  {claiming ? 'Revealing...' : 'Scratch & Claim Now'}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 6. Paytm Postpaid & Instant Loan Modal
export function CreditProductModal({
  mode,
  postpaidActive,
  onClose,
  onPostpaidActivated,
}: {
  mode: 'postpaid' | 'loan' | null;
  postpaidActive: boolean;
  onClose: () => void;
  onPostpaidActivated: (state: unknown) => void;
}) {
  const [loanAmount, setLoanAmount] = useState(250000);
  const [tenureMonths, setTenureMonths] = useState(12);
  const [activating, setActivating] = useState(false);

  if (!mode) return null;

  const monthlyEmi = Math.round((loanAmount * (1 + 0.13 * (tenureMonths / 12))) / tenureMonths);

  const handleActivatePostpaid = async () => {
    setActivating(true);
    try {
      const res = await fetch('/api/postpaid/activate', { method: 'POST' });
      const data = await res.json();
      if (res.ok) onPostpaidActivated(data.state);
    } finally {
      setActivating(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 backdrop-blur-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 shadow-2xl space-y-4"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#0D1B2A]">
              {mode === 'postpaid' ? 'Paytm Postpaid' : 'Instant Personal Loan'}
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {mode === 'postpaid' ? (
            <div className="space-y-4">
              <div className="bg-[#EAF4FF] rounded-2xl p-4 space-y-1">
                <p className="text-xs font-bold text-[#002E6E] uppercase">Approved Credit Line</p>
                <p className="text-3xl font-extrabold text-[#002E6E] tabular-nums">₹1,00,000</p>
                <p className="text-xs text-[#5A6B82]">
                  0% interest for 30 days · Pay anywhere on Paytm &amp; UPI merchants
                </p>
              </div>
              {postpaidActive ? (
                <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 rounded-2xl p-4 text-sm font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                  Paytm Postpaid is Active (₹1,00,000 available)
                </div>
              ) : (
                <button
                  type="button"
                  disabled={activating}
                  onClick={handleActivatePostpaid}
                  className="w-full h-12 rounded-full bg-[#002E6E] text-white font-bold text-sm cursor-pointer"
                >
                  {activating ? 'Activating...' : 'Activate Free Now'}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-emerald-50 rounded-2xl p-4">
                <MoneyBagIllustration />
                <div>
                  <p className="text-xs font-semibold text-emerald-800">Pre-approved Limit</p>
                  <p className="text-xl font-extrabold text-emerald-900">Up to ₹15,00,000</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Loan Amount</span>
                  <span className="tabular-nums">₹{loanAmount.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min={50000}
                  max={1500000}
                  step={25000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full accent-[#002E6E]"
                />
              </div>
              <div className="flex gap-2">
                {[6, 12, 24, 36].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTenureMonths(m)}
                    className={`flex-1 h-9 rounded-full text-xs font-bold cursor-pointer ${
                      tenureMonths === m ? 'bg-[#002E6E] text-white' : 'bg-[#F4F7FC] text-slate-700'
                    }`}
                  >
                    {m}M
                  </button>
                ))}
              </div>
              <div className="bg-[#F4F7FC] rounded-2xl p-4 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#5A6B82]">
                  <Calculator className="w-4 h-4" /> Estimated Monthly EMI
                </span>
                <span className="text-xl font-extrabold text-[#002E6E] tabular-nums">
                  ₹{monthlyEmi.toLocaleString('en-IN')}/mo
                </span>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// 7. Full "Sent Successfully" Receipt Screen matching Screenshot WA0010 pixel-for-pixel
export function TransactionReceiptModal({
  transaction,
  onClose,
  onPayAgain,
  onOpenViewHistory,
  onEditClick,
  onActivatePostpaid,
}: {
  transaction: Transaction | null;
  onClose: () => void;
  onPayAgain: (txn: Transaction) => void;
  onOpenViewHistory: (txn: Transaction) => void;
  onEditClick: (txn: Transaction) => void;
  onActivatePostpaid: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);

  if (!transaction) return null;

  const copyRef = () => {
    navigator.clipboard?.writeText(transaction.upiRefId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Format Slice Small Finance Bank Ltd - 0732 cleanly onto two lines if long
  const sourceLabel = transaction.sourceLabel || 'Slice Small Finance Bank Ltd - 0732';

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-[#E9EEF5] flex justify-center"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 320 }}
      >
        <div className="max-w-[430px] mx-auto w-full h-full bg-[#F4F7FA] overflow-y-auto flex flex-col justify-between shadow-2xl">
          <div>
            {/* Top Bar */}
            <header className="bg-[#F4F7FA] px-4 pt-3 pb-3 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-9 h-9 -ml-1 rounded-full hover:bg-white flex items-center justify-center cursor-pointer"
                  aria-label="Back"
                >
                  <ArrowLeft className="w-5 h-5 text-[#111827]" />
                </button>
                <h2 className="text-[19px] font-bold text-[#111827] tracking-tight">
                  {transaction.status === 'success' ? 'Sent Successfully' : 'Payment Failed'}
                </h2>
              </div>
              <div className="flex items-center gap-5 text-[14px] font-semibold text-[#0070D2]">
                <button type="button" onClick={copyRef} className="cursor-pointer">
                  Share
                </button>
                <button type="button" onClick={onClose} className="cursor-pointer">
                  Help
                </button>
              </div>
            </header>

            <div className="px-4 space-y-3 pb-4">
              {/* Unified White Receipt Card matching WA0010 */}
              <div className="bg-white rounded-[20px] border border-[#E5ECF4] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.02)]">
                {/* Amount Block */}
                <div className="pb-4">
                  <p className="text-[13.5px] font-semibold text-[#111827]">Amount</p>
                  <div className="flex items-center gap-2.5 mt-1">
                    <span className="text-[36px] font-extrabold text-[#111827] tabular-nums leading-none">
                      ₹{transaction.amount.toLocaleString('en-IN')}
                    </span>
                    {transaction.status === 'success' ? (
                      <ScallopedCheckBadge variant="green" size={26} animated={true} delay={0.12} />
                    ) : (
                      <XCircle className="w-6 h-6 fill-[#E53935] text-white" />
                    )}
                  </div>
                  <p className="text-[13.5px] text-[#374151] mt-1.5">
                    {numberToIndianWords(transaction.amount)}
                  </p>

                  {/* Mint Category Pill + Edit link */}
                  <div className="flex items-center gap-3 mt-3.5">
                    <span className="inline-flex items-center gap-2 bg-[#DEF2E6] text-[#111827] text-[13px] font-semibold px-3 py-1.5 rounded-full">
                      <MoneyTransferNoteIcon />
                      <span>{transaction.category}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onEditClick(transaction)}
                      className="text-[13.5px] font-semibold text-[#0070D2] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <div className="border-t border-[#EEF2F6] my-1" />

                {/* To Block */}
                <div className="py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-[#111827]">To</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <p className="text-[19px] font-bold text-[#111827] leading-snug truncate">
                          {transaction.title}
                        </p>
                        <ScallopedCheckBadge variant="blue" size={18} animated={true} delay={0.18} />
                      </div>
                      <p className="text-[13.5px] text-[#374151] mt-1">
                        UPI ID: {maskUpiId(transaction.subtitle)}
                      </p>
                    </div>
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-[15px] font-bold shrink-0 mt-1"
                      style={{ backgroundColor: transaction.avatarBg, color: transaction.avatarText }}
                    >
                      {transaction.initials}
                    </div>
                  </div>

                  {/* Outlined Pill Buttons matching WA0010 */}
                  <div className="flex items-center gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onPayAgain(transaction);
                      }}
                      className="px-5 h-9 rounded-full border border-[#2C5B9E] bg-white hover:bg-[#F4F8FF] text-[13.5px] font-semibold text-[#0A3875] cursor-pointer transition-colors"
                    >
                      Pay Again
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenViewHistory(transaction);
                      }}
                      className="px-5 h-9 rounded-full border border-[#2C5B9E] bg-white hover:bg-[#F4F8FF] text-[13.5px] font-semibold text-[#0A3875] cursor-pointer transition-colors"
                    >
                      View History
                    </button>
                  </div>
                </div>

                <div className="border-t border-[#EEF2F6] my-1" />

                {/* From Block */}
                <div className="pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-[#111827]">From</p>
                      <p className="text-[19px] font-bold text-[#111827] mt-1 leading-snug">
                        {transaction.senderName || 'Dev Sahaneeya'}
                      </p>
                      <p className="text-[13.5px] text-[#374151] mt-1">
                        UPI ID: {transaction.senderUpiId || 'dev.sahaneeya@ptyes'}
                      </p>
                      <p className="text-[13.5px] text-[#374151] mt-0.5 leading-snug">
                        {sourceLabel}
                      </p>
                    </div>
                    <div className="mt-1">
                      <UserSilhouetteAvatar size={48} />
                    </div>
                  </div>

                  <div className="mt-5 space-y-1 text-[13.5px] text-[#374151]">
                    <p>
                      Paid at{' '}
                      {(() => {
                        const d = new Date(transaction.timestamp);
                        if (Number.isNaN(d.getTime())) return transaction.displayTime;
                        const time = d
                          .toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true,
                            timeZone: 'Asia/Kolkata',
                          })
                          .toUpperCase();
                        const date = d.toLocaleDateString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          timeZone: 'Asia/Kolkata',
                        });
                        return `${time}, ${date}`;
                      })()}
                    </p>
                    <div className="flex items-center gap-2">
                      <span>
                        UPI Ref No: <span className="tabular-nums">{transaction.upiRefId}</span>
                      </span>
                      <button
                        type="button"
                        onClick={copyRef}
                        className="text-[#0070D2] font-semibold cursor-pointer"
                      >
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  {/* Expandable Payment Details (collapsed by default matching WA0010) */}
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => setDetailsOpen((d) => !d)}
                      className="inline-flex items-center gap-1 text-[14px] font-bold text-[#0070D2] cursor-pointer"
                    >
                      Payment Details
                      {detailsOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>

                    {detailsOpen && (
                      <div className="mt-3 space-y-2.5 text-[13px] text-[#111827]">
                        <div className="flex items-start gap-2.5">
                          <ScallopedCheckBadge variant="green" size={16} />
                          <span>Payment Started by {transaction.senderName || 'Dev Sahaneeya'}</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <ScallopedCheckBadge variant="green" size={16} />
                          <span>
                            Money transferred from {transaction.senderName || 'Dev Sahaneeya'}&apos;s{' '}
                            {sourceLabel}
                          </span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          {transaction.status === 'success' ? (
                            <ScallopedCheckBadge variant="green" size={16} />
                          ) : (
                            <XCircle className="w-4 h-4 fill-[#E53935] text-white shrink-0 mt-0.5" />
                          )}
                          <span>
                            {transaction.status === 'success'
                              ? `Payment received by ${transaction.title}`
                              : `Failed: ${transaction.note || 'Transaction declined'}`}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Subtle Bottom Promo Card peeking below just like WA0010 & Video 00:41 */}
              <button
                type="button"
                onClick={onActivatePostpaid}
                className="w-full bg-white rounded-[20px] border border-[#E5ECF4] p-3.5 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-[#EAF4FF] rounded-xl p-2">
                    <PaytmWordmark size="sm" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111827]">Salary ka wait kyun!</p>
                    <p className="text-[11px] font-semibold text-[#0070D2]">
                      Get Up to ₹1 Lakh credit · Activate Now →
                    </p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-[#002E6E] bg-[#EAF4FF] px-2.5 py-1 rounded-full">
                  ₹1 Lakh
                </span>
              </button>

              {/* View Payment Location Card matching Video 00:41 & 00:44 */}
              <button
                type="button"
                onClick={() => setLocationOpen((l) => !l)}
                className="w-full bg-white rounded-[20px] border border-[#E5ECF4] px-4 py-3.5 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#EAF4FF] flex items-center justify-center text-[#0055B8]">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#111827]">
                    View Payment Location
                  </span>
                </div>
                <ChevronRight className="w-4.5 h-4.5 text-[#5A6B82]" />
              </button>

              {locationOpen && (
                <div className="bg-white rounded-[20px] border border-[#E5ECF4] p-4 space-y-1.5 text-xs text-[#374151]">
                  <p className="font-bold text-[#111827]">Verified Device &amp; UPI Location</p>
                  <p>Payment processed securely via NPCI UPI Switch · India (IST)</p>
                  <p className="font-mono-num text-[11px] text-[#5A6B82]">
                    Ref: {transaction.upiRefId} · {transaction.sourceLabel}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white/95 border-t border-slate-100 sticky bottom-0">
            <PaytmUpiFooter withYesBank={true} />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// 7B. Add or Edit Transaction Modal (Name, UPI ID, Amount, Sender, Category, Status)
export function TransactionEditorModal({
  open,
  editingTxn,
  accounts,
  onClose,
  onSaved,
}: {
  open: boolean;
  editingTxn: Transaction | null;
  accounts: BankOrWalletAccount[];
  onClose: () => void;
  onSaved: (state: unknown, updatedTxn?: Transaction) => void;
}) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [amount, setAmount] = useState('');
  const [senderName, setSenderName] = useState('Dev Sahaneeya');
  const [senderUpiId, setSenderUpiId] = useState('dev.sahaneeya@ptyes');
  const [category, setCategory] = useState<Transaction['category']>('Money Transfer');
  const [direction, setDirection] = useState<'debit' | 'credit'>('debit');
  const [status, setStatus] = useState<'success' | 'failed'>('success');
  const [sourceAccountId, setSourceAccountId] = useState('acc_slice');
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setErr(null);
      if (editingTxn) {
        setTitle(editingTxn.title);
        setSubtitle(editingTxn.subtitle);
        setAmount(String(editingTxn.amount));
        setSenderName(editingTxn.senderName || 'Dev Sahaneeya');
        setSenderUpiId(editingTxn.senderUpiId || 'dev.sahaneeya@ptyes');
        setCategory(editingTxn.category);
        setDirection(editingTxn.direction);
        setStatus(editingTxn.status);
        setSourceAccountId(editingTxn.sourceAccountId);
      } else {
        setTitle('');
        setSubtitle('');
        setAmount('100');
        setSenderName('Dev Sahaneeya');
        setSenderUpiId('dev.sahaneeya@ptyes');
        setCategory('Money Transfer');
        setDirection('debit');
        setStatus('success');
        setSourceAccountId('acc_slice');
      }
    }
  }, [open, editingTxn]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErr(null);
    try {
      const url = editingTxn ? `/api/transactions/${editingTxn.id}` : '/api/transactions';
      const method = editingTxn ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          subtitle,
          amount: Number(amount),
          senderName,
          senderUpiId,
          category,
          direction,
          status,
          sourceAccountId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data.error || 'Could not save transaction');
        setSaving(false);
        return;
      }
      setSaving(false);
      onSaved(data.state, data.transaction);
      onClose();
    } catch {
      setErr('Network error saving transaction');
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#0D1B2A]">
                {editingTxn ? 'Edit Transaction' : 'Add New Transaction'}
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {err && (
              <div className="bg-red-50 text-red-700 text-xs font-semibold rounded-xl px-3 py-2">
                {err}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-[#5A6B82] block mb-1">
                  Recipient / Party Name
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Ramesh Chand Meena"
                  className="w-full h-11 rounded-xl bg-[#F4F7FC] px-3.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-[#00B9F1]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#5A6B82] block mb-1">
                  UPI ID
                </label>
                <input
                  type="text"
                  required
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="e.g. ramesh@nyes"
                  className="w-full h-11 rounded-xl bg-[#F4F7FC] px-3.5 text-sm font-mono-num outline-none focus:ring-2 focus:ring-[#00B9F1]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#5A6B82] block mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="100"
                    className="w-full h-11 rounded-xl bg-[#F4F7FC] px-3.5 text-sm font-extrabold tabular-nums outline-none focus:ring-2 focus:ring-[#00B9F1]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#5A6B82] block mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Transaction['category'])}
                    className="w-full h-11 rounded-xl bg-[#F4F7FC] px-3 text-xs font-bold outline-none"
                  >
                    <option value="Money Transfer">Money Transfer</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Bill Payment">Bill Payment</option>
                    <option value="Recharge">Recharge</option>
                    <option value="Wallet Top-up">Wallet Top-up</option>
                    <option value="Cashback">Cashback</option>
                    <option value="Gold">Gold</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#5A6B82] block mb-1">
                    Sender Name
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full h-10 rounded-xl bg-[#F4F7FC] px-3 text-xs font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#5A6B82] block mb-1">
                    Sender UPI ID
                  </label>
                  <input
                    type="text"
                    value={senderUpiId}
                    onChange={(e) => setSenderUpiId(e.target.value)}
                    className="w-full h-10 rounded-xl bg-[#F4F7FC] px-3 text-xs font-mono-num outline-none"
                  />
                </div>
              </div>

              {!editingTxn && (
                <div>
                  <label className="text-xs font-bold text-[#5A6B82] block mb-1">
                    Account / Wallet
                  </label>
                  <select
                    value={sourceAccountId}
                    onChange={(e) => setSourceAccountId(e.target.value)}
                    className="w-full h-10 rounded-xl bg-[#F4F7FC] px-3 text-xs font-bold outline-none"
                  >
                    {accounts.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name} ({a.accountLabel})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                {!editingTxn && (
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#F4F7FC] rounded-xl">
                    <button
                      type="button"
                      onClick={() => setDirection('debit')}
                      className={`h-8 rounded-lg text-xs font-bold cursor-pointer ${
                        direction === 'debit' ? 'bg-[#002E6E] text-white' : 'text-slate-600'
                      }`}
                    >
                      Paid
                    </button>
                    <button
                      type="button"
                      onClick={() => setDirection('credit')}
                      className={`h-8 rounded-lg text-xs font-bold cursor-pointer ${
                        direction === 'credit' ? 'bg-[#002E6E] text-white' : 'text-slate-600'
                      }`}
                    >
                      Received
                    </button>
                  </div>
                )}

                <div className={`grid grid-cols-2 gap-1 p-1 bg-[#F4F7FC] rounded-xl ${editingTxn ? 'col-span-2' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setStatus('success')}
                    className={`h-8 rounded-lg text-xs font-bold cursor-pointer ${
                      status === 'success' ? 'bg-[#00A850] text-white' : 'text-slate-600'
                    }`}
                  >
                    Success
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus('failed')}
                    className={`h-8 rounded-lg text-xs font-bold cursor-pointer ${
                      status === 'failed' ? 'bg-[#D93025] text-white' : 'text-slate-600'
                    }`}
                  >
                    Failed
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full h-12 rounded-full bg-[#002E6E] hover:bg-[#014296] text-white font-bold text-sm cursor-pointer"
              >
                {saving ? 'Saving...' : editingTxn ? 'Save Changes' : 'Add Transaction'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 8. Profile & My QR Screen sliding in from LEFT (matching Video WA0011 00:12 - 00:18)
export function ProfileQrModal({
  open,
  user,
  accounts,
  onClose,
  onOpenHistory,
  onOpenCashback,
}: {
  open: boolean;
  user: { name: string; phone: string; upiId: string; kycVerified: boolean };
  accounts?: BankOrWalletAccount[];
  onClose: () => void;
  onOpenHistory?: () => void;
  onOpenCashback?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [allowAllUpi, setAllowAllUpi] = useState(true);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const banks = (accounts || []).filter((a) => a.type === 'bank');
  const [bankIdx, setBankIdx] = useState(0);
  const activeBank = banks[bankIdx] || {
    name: 'Slice Small Finance Bank Ltd',
    last4: '0732',
    brandBadge: 'slice',
    brandColor: '#7C3AED',
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 bg-[#E9EEF5] flex justify-center"
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 320 }}
        >
          <div className="max-w-[430px] mx-auto w-full h-full bg-[#F4F7FC] overflow-y-auto flex flex-col shadow-2xl">
            <header className="bg-white px-4 py-3 flex items-center justify-between sticky top-0 z-10 border-b border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 -ml-1 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                aria-label="Back"
              >
                <ArrowLeft className="w-5 h-5 text-[#0D1B2A]" />
              </button>
              <PaytmWordmark size="md" />
              <div className="w-9" />
            </header>

            <div className="p-4 space-y-4">
              {/* Main QR Card matching 00:13 - 00:16 */}
              <div className="bg-white rounded-3xl p-4 shadow-2xs space-y-4">
                <div className="flex items-center gap-3">
                  <UserSilhouetteAvatar size={46} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-[16px] font-extrabold text-[#0D1B2A] truncate">
                        {user.name}
                      </h3>
                      <ScallopedCheckBadge variant="blue" size={16} />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(user.upiId);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1500);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#5A6B82] mt-0.5 cursor-pointer"
                    >
                      <span>UPI ID: {user.upiId}</span>
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#0070D2]" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Receive money banner */}
                <div className="bg-[#F4F7FC] rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[10px] font-extrabold text-[#002E6E] shrink-0">
                      ₹
                    </span>
                    <span className="text-[11.5px] font-medium text-[#0D1B2A] leading-snug">
                      Receive money on Paytm from all UPI apps
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAllowAllUpi((a) => !a)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold shrink-0 cursor-pointer ${
                      allowAllUpi ? 'bg-[#0D1B2A] text-white' : 'bg-white text-[#0D1B2A] border border-slate-200'
                    }`}
                  >
                    {allowAllUpi ? 'Allowed' : 'Allow'}
                  </button>
                </div>

                {/* Cyan Framed QR Code */}
                <div className="mx-auto w-60 h-60 rounded-3xl border-[6px] border-[#00B9F1] bg-white p-3 flex items-center justify-center shadow-sm">
                  <QrCode className="w-48 h-48 text-[#0D1B2A]" strokeWidth={1.6} />
                </div>

                {/* Bank Selector + Share / Add QR */}
                <div className="pt-1 space-y-3">
                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <BankBrandBadge badge={activeBank.brandBadge} color={activeBank.brandColor} />
                      <span className="text-xs font-bold text-[#0D1B2A] truncate">
                        {activeBank.name} - {activeBank.last4}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBankIdx((i) => (i + 1) % Math.max(1, banks.length))}
                      className="text-xs font-bold text-[#0070D2] shrink-0 cursor-pointer"
                    >
                      Change Bank
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(user.upiId);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1500);
                      }}
                      className="h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-[#0D1B2A] flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" /> {copied ? 'Copied!' : 'Share'}
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-[#0D1B2A] flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add QR to Home
                    </button>
                  </div>
                </div>
              </div>

              {/* Settings List matching 00:15 */}
              <div className="space-y-2">
                <h4 className="text-[15px] font-extrabold text-[#0D1B2A] px-1">Settings</h4>
                <div className="bg-white rounded-3xl divide-y divide-slate-100 shadow-2xs overflow-hidden">
                  {[
                    {
                      title: 'UPI & Payment Settings',
                      sub: 'UPI PIN, Bank Accounts & more',
                      icon: <Settings className="w-4.5 h-4.5 text-[#002E6E]" />,
                      onClick: () => {
                        onClose();
                        onOpenHistory?.();
                      },
                    },
                    {
                      title: 'Pocket Money',
                      sub: 'Help your family pay, even without a bank account',
                      badge: 'UPI Circle',
                      icon: <Users className="w-4.5 h-4.5 text-[#002E6E]" />,
                      onClick: onClose,
                    },
                    {
                      title: 'Automatic Payments',
                      sub: 'Manage all your UPI Automatic Payments',
                      icon: <Repeat className="w-4.5 h-4.5 text-[#002E6E]" />,
                      onClick: () => {
                        onClose();
                        onOpenHistory?.();
                      },
                    },
                    {
                      title: 'Orders & Bookings',
                      sub: 'Travel, Recharge & Bill Payments',
                      icon: <ShoppingBag className="w-4.5 h-4.5 text-[#002E6E]" />,
                      onClick: () => {
                        onClose();
                        onOpenHistory?.();
                      },
                    },
                    {
                      title: 'Profile',
                      sub: 'Privacy, Notification & Language',
                      icon: <UserCheck className="w-4.5 h-4.5 text-[#002E6E]" />,
                      onClick: onClose,
                    },
                    {
                      title: 'Refer & Win',
                      sub: 'Get Assured ₹500 Cashback',
                      icon: <Gift className="w-4.5 h-4.5 text-[#002E6E]" />,
                      onClick: () => {
                        onClose();
                        onOpenCashback?.();
                      },
                    },
                    {
                      title: 'App Theme',
                      sub: 'Experience dark/light mode on your favourite app',
                      icon: <Moon className="w-4.5 h-4.5 text-[#002E6E]" />,
                      onClick: onClose,
                    },
                    {
                      title: 'Help & Support',
                      sub: 'Customer Support, Queries & FAQs',
                      icon: <HelpCircle className="w-4.5 h-4.5 text-[#002E6E]" />,
                      onClick: onClose,
                    },
                    ...(!isInstalled
                      ? [
                          {
                            title: isInstallable ? 'Install Paytm App' : 'Install on Mobile (Android / iOS)',
                            sub: isInstallable
                              ? 'Add standalone app icon to your Home Screen'
                              : 'Add to Home Screen or package APK via PWABuilder',
                            badge: 'App',
                            icon: <Smartphone className="w-4.5 h-4.5 text-[#0070D2]" />,
                            onClick: async () => {
                              if (isInstallable) {
                                const accepted = await install();
                                if (!accepted) setShowInstallGuide(true);
                              } else {
                                setShowInstallGuide(true);
                              }
                            },
                          },
                        ]
                      : []),
                    {
                      title: 'Download Android APK (.apk)',
                      sub: 'Installable signed Android package (Paytm.apk)',
                      badge: 'APK',
                      icon: <Smartphone className="w-4.5 h-4.5 text-[#0070D2]" />,
                      onClick: () => {
                        const a = document.createElement('a');
                        a.href = '/api/download-apk';
                        a.download = 'Paytm.apk';
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                      },
                    },
                    {
                      title: 'Download Source Code (.zip)',
                      sub: 'Full React + Express code & APK build guide',
                      badge: 'ZIP',
                      icon: <Download className="w-4.5 h-4.5 text-[#002E6E]" />,
                      onClick: () => {
                        const a = document.createElement('a');
                        a.href = '/api/download-source';
                        a.download = 'paytm-app-source.zip';
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                      },
                    },
                  ].map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={item.onClick}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-[#F4F7FC] flex items-center justify-center shrink-0">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-[13.5px] font-bold text-[#0D1B2A]">{item.title}</p>
                            {item.badge && (
                              <span className="bg-[#FACC15] text-[#0D1B2A] text-[9px] font-extrabold px-1.5 py-0.5 rounded">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#5A6B82] truncate">{item.sub}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {showInstallGuide && (
              <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[16px] font-extrabold text-[#0D1B2A]">
                      {isIOS ? 'Install on iPhone / iPad' : 'Install on Android / Get APK'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowInstallGuide(false)}
                      className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4 text-[#0D1B2A]" />
                    </button>
                  </div>
                  {isIOS ? (
                    <p className="text-xs text-[#5A6B82] leading-relaxed">
                      1. Tap the <strong>Share</strong> icon in Safari.<br />
                      2. Scroll down and tap <strong>Add to Home Screen</strong>.
                    </p>
                  ) : (
                    <p className="text-xs text-[#5A6B82] leading-relaxed">
                      1. Open the app URL in <strong>Chrome on Android</strong>.<br />
                      2. Tap the <strong>⋮ menu → Install app</strong> (or Add to Home screen) to install it as a standalone full-screen app.<br />
                      3. Or download the <strong>Source Code (.zip)</strong> and build an APK via Capacitor or PWABuilder.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowInstallGuide(false)}
                    className="w-full h-10 rounded-full bg-[#002E6E] text-white text-xs font-bold cursor-pointer"
                  >
                    Got it
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function NotificationsModal({
  open,
  notifications,
  onClose,
  onMarkAllRead,
}: {
  open: boolean;
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 shadow-2xl space-y-3"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0D1B2A] flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#002E6E]" /> Notifications
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="text-xs font-bold text-[#0088FF] cursor-pointer"
                >
                  Mark read
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-3.5 rounded-2xl border ${
                    n.read ? 'bg-slate-50 border-slate-100' : 'bg-[#EAF4FF]/60 border-[#00B9F1]/30'
                  }`}
                >
                  <div className="flex justify-between items-center mb-0.5">
                    <p className="text-xs font-bold text-[#0D1B2A]">{n.title}</p>
                    <span className="text-[11px] text-[#5A6B82]">{n.time}</span>
                  </div>
                  <p className="text-xs text-[#5A6B82]">{n.message}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
