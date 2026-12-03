import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Copy,
  Check,
  Zap,
  Home,
  ScanLine,
  Gift,
  AlertCircle,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import type { Transaction } from '../types';
import {
  PaytmSecurityShield,
  PaytmUpiFooter,
  PaytmWordmark,
  ScallopedCheckBadge,
  ScallopedSuccessBadge,
} from './PaytmIcons';
import { maskUpiId } from '../utils/soundAndWords';

interface PaytmSuccessAnimationProps {
  stage: 'shield' | 'green_burst' | 'summary' | 'failed';
  recipientName: string;
  recipientUpi: string;
  amount: number;
  transaction: Transaction | null;
  cashbackWon: number;
  onCloseToHome: () => void;
  onCheckBalance: () => void;
  onPayAgain: () => void;
  onOpenScanner: () => void;
  onOpenCashback: () => void;
  onViewReceipt: (txn: Transaction) => void;
}

export function PaytmSuccessAnimation({
  stage,
  recipientName,
  recipientUpi,
  amount,
  transaction,
  cashbackWon,
  onCloseToHome,
  onCheckBalance,
  onPayAgain,
  onOpenScanner,
  onOpenCashback,
  onViewReceipt,
}: PaytmSuccessAnimationProps) {
  const [copied, setCopied] = useState(false);
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  useEffect(() => {
    setCopied(false);
  }, [stage]);

  const handleCopyRef = () => {
    if (!transaction) return;
    navigator.clipboard?.writeText(transaction.upiRefId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#E9EEF5] flex justify-center">
      <div className="w-full max-w-[430px] h-full bg-white flex flex-col relative shadow-2xl overflow-hidden">
        <AnimatePresence mode="wait">
          {/* STAGE 1: White Paying Securely Shield Screen (Video 1 00:02-00:04) */}
          {stage === 'shield' && (
            <motion.div
              key="stage-shield"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col justify-between w-full px-5 pt-4 pb-6 bg-white"
            >
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 flex items-center justify-center">
                <ArrowLeft className="w-5 h-5 text-slate-400" />
              </div>
              <PaytmWordmark size="md" />
              <div className="w-9" />
            </div>

            <div className="flex flex-col items-center text-center my-auto space-y-2">
              <p className="text-sm text-[#475569] font-medium">Paying securely to</p>
              <h2 className="text-[19px] font-extrabold text-[#0D1B2A] leading-snug max-w-xs">
                {recipientName}
              </h2>
              <p className="text-[36px] font-extrabold text-[#0D1B2A] tabular-nums pt-1 pb-6">
                ₹{amount.toLocaleString('en-IN')}
              </p>

              <PaytmSecurityShield />
            </div>

            <PaytmUpiFooter withYesBank={true} />
          </motion.div>
        )}

        {/* STAGE 2: Full-Screen Green Scalloped Checkmark Burst (Video 1 00:05-00:06) */}
        {stage === 'green_burst' && (
          <motion.div
            key="stage-green"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="flex-1 flex flex-col justify-between bg-[#0AA64B] text-white px-5 pt-6 pb-6"
          >
            <div className="max-w-lg mx-auto w-full flex-1 flex flex-col justify-between">
              <div className="flex flex-col items-center text-center pt-4 space-y-2">
                <PaytmWordmark size="md" inverted={true} />
                <p className="text-[16px] font-semibold text-white/95 pt-1 truncate max-w-xs">
                  Paid to {recipientName}
                </p>
                <p className="text-[40px] font-extrabold tabular-nums leading-tight">
                  ₹{amount.toLocaleString('en-IN')}
                </p>
                <div className="inline-flex items-center gap-1 text-xs font-medium text-white/90">
                  <span>
                    Payment completed in{' '}
                    <strong>{transaction?.completionSeconds || '2.84'} Sec</strong>
                  </span>
                  <Zap className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                </div>
              </div>

              <div className="flex items-center justify-center my-auto">
                <ScallopedSuccessBadge size={184} />
              </div>

              <div className="flex items-center justify-center gap-2 py-2 text-white/90 text-xs font-bold">
                <span className="font-extrabold">paytm</span>
                <span>|</span>
                <span>Powered by UPI</span>
                <span>|</span>
                <span>YES BANK</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* STAGE 3: Post-Success Summary Screen (Video 1 00:07-00:09) */}
        {stage === 'summary' && transaction && (
          <motion.div
            key="stage-summary"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            className="flex-1 flex flex-col bg-[#F4F7FC] overflow-y-auto pb-24"
          >
            {/* White Top Receipt Card */}
            <div className="bg-white rounded-b-3xl shadow-xs pb-5">
              <div className="max-w-lg mx-auto px-4 pt-3">
                <div className="flex items-center justify-between mb-4">
                  <button
                    type="button"
                    onClick={onCloseToHome}
                    className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                    aria-label="Back to Home"
                  >
                    <ArrowLeft className="w-5 h-5 text-[#0D1B2A]" />
                  </button>
                  <PaytmWordmark size="md" />
                  <button
                    type="button"
                    onClick={() => onViewReceipt(transaction)}
                    className="text-xs font-bold text-[#0088FF] cursor-pointer"
                  >
                    Details
                  </button>
                </div>

                <div className="flex flex-col items-center text-center space-y-1.5">
                  <h2 className="text-[19px] font-extrabold text-[#0D1B2A]">
                    {transaction.title}
                  </h2>
                  <p className="text-xs text-[#5A6B82]">
                    UPI ID: {maskUpiId(transaction.subtitle || recipientUpi)}
                  </p>

                  <div className="flex items-center justify-center gap-2.5 pt-2">
                    <span className="text-[36px] font-extrabold text-[#0D1B2A] tabular-nums">
                      ₹{transaction.amount.toLocaleString('en-IN')}
                    </span>
                    <ScallopedCheckBadge variant="green" size={30} animated={true} delay={0.1} />
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#5A6B82] pt-1">
                    <span>{transaction.displayTime}</span>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className="inline-flex items-center gap-1 font-medium text-[#334155] cursor-pointer"
                    >
                      Ref. No: <span className="font-mono-num">{transaction.upiRefId}</span>
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                      )}
                    </button>
                  </div>

                  {/* 3 Action Buttons: Check Balance | Pay Again | Share */}
                  <div className="flex items-center justify-center gap-2.5 pt-4 w-full">
                    <button
                      type="button"
                      onClick={onCheckBalance}
                      className="px-4 h-9 rounded-full bg-[#F1F5F9] hover:bg-slate-200 text-xs font-bold text-[#0D1B2A] cursor-pointer"
                    >
                      Check Balance
                    </button>
                    <button
                      type="button"
                      onClick={onPayAgain}
                      className="px-4 h-9 rounded-full bg-[#F1F5F9] hover:bg-slate-200 text-xs font-bold text-[#0D1B2A] cursor-pointer"
                    >
                      Pay Again
                    </button>
                    <button
                      type="button"
                      onClick={() => onViewReceipt(transaction)}
                      className="px-4 h-9 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Scratchcard Marquee Strip */}
            <button
              type="button"
              onClick={onOpenCashback}
              className="mt-3 bg-[#002E6E] text-white py-2.5 px-4 flex items-center justify-center gap-3 overflow-hidden cursor-pointer"
            >
              <span className="bg-amber-400 text-[#002E6E] text-[10px] font-extrabold px-2 py-0.5 rounded-sm -rotate-3">
                SCRATCH &amp; WIN
              </span>
              <span className="text-[11px] font-extrabold tracking-wide uppercase truncate">
                {cashbackWon > 0
                  ? `WON ₹${cashbackWon} CASHBACK · ADDED TO PAYTM WALLET`
                  : 'WON A SCRATCHCARD · TAP TO CLAIM CASHBACK'}
              </span>
            </button>

            {/* Cashback Promo Card */}
            <div className="max-w-lg mx-auto w-full px-4 pt-5 text-center space-y-3">
              <h3 className="text-xl font-extrabold text-[#0D1B2A]">
                Get ₹100 Cashback
              </h3>
              <p className="text-xs text-[#5A6B82] -mt-2">on sending money</p>
              <button
                type="button"
                onClick={onPayAgain}
                className="inline-flex items-center gap-1.5 px-6 h-10 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#0D1B2A] text-xs font-extrabold shadow-xs cursor-pointer"
              >
                Send using Paytm UPI <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Floating Bottom Dark Navy Pill Nav (Video 1 00:08) */}
            <div className="fixed bottom-5 left-0 right-0 flex justify-center pointer-events-none z-50">
              <div className="pointer-events-auto bg-[#002E6E] text-white rounded-full px-6 py-2.5 shadow-2xl flex items-center gap-7">
                <button
                  type="button"
                  onClick={onCloseToHome}
                  className="flex flex-col items-center gap-0.5 text-[10px] font-semibold cursor-pointer"
                >
                  <Home className="w-4.5 h-4.5" />
                  Home
                </button>
                <button
                  type="button"
                  onClick={onOpenScanner}
                  className="flex flex-col items-center gap-0.5 text-[10px] font-semibold cursor-pointer"
                >
                  <ScanLine className="w-4.5 h-4.5" />
                  Scan
                </button>
                <button
                  type="button"
                  onClick={onOpenCashback}
                  className="flex flex-col items-center gap-0.5 text-[10px] font-semibold cursor-pointer"
                >
                  <Gift className="w-4.5 h-4.5 text-[#00B9F1]" />
                  Cashback
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* STAGE 4: Payment Failed Sheet (Video 2 00:05-00:07) */}
        {stage === 'failed' && transaction && (
          <motion.div
            key="stage-failed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex flex-col justify-between bg-[#B9C2CC] pt-4"
          >
            <div className="max-w-lg mx-auto w-full px-4">
              <div className="flex items-center justify-between mb-6">
                <button
                  type="button"
                  onClick={onCloseToHome}
                  className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5 text-[#0D1B2A]" />
                </button>
                <PaytmWordmark size="md" />
                <div className="w-9" />
              </div>

              <div className="bg-white/75 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: transaction.avatarBg, color: transaction.avatarText }}
                  >
                    {transaction.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0D1B2A]">{transaction.title}</p>
                    <p className="text-xs text-[#5A6B82]">
                      UPI ID: {maskUpiId(transaction.subtitle || recipientUpi)}
                    </p>
                  </div>
                </div>
                <p className="text-2xl font-extrabold text-[#0D1B2A] tabular-nums">
                  ₹{transaction.amount.toLocaleString('en-IN')}
                </p>
              </div>
              <p className="text-center text-xs text-slate-700 mt-2 font-mono-num">
                UPI Ref. No: {transaction.upiRefId}
              </p>
            </div>

            {/* Bottom Red Failure Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 310 }}
              className="bg-white rounded-t-3xl overflow-hidden shadow-2xl max-w-lg mx-auto w-full"
            >
              <div className="bg-[#D93025] text-white py-2.5 px-4 flex items-center justify-center gap-2 text-sm font-bold">
                <AlertCircle className="w-4 h-4 fill-white text-[#D93025]" />
                <span>{lang === 'en' ? 'Payment Failed' : 'भुगतान विफल रहा'}</span>
              </div>

              <div className="p-5 space-y-4">
                <h3 className="text-xl font-extrabold text-[#0D1B2A] leading-snug">
                  {lang === 'en'
                    ? transaction.note || `${transaction.title} can't receive more payments right now`
                    : `${transaction.title} अभी और भुगतान प्राप्त नहीं कर सकते`}
                </h3>

                <ul className="space-y-1.5 text-xs text-[#334155] list-disc pl-4">
                  <li>
                    {lang === 'en'
                      ? "Don't worry, money has not been deducted"
                      : 'चिंता न करें, आपके खाते से पैसे नहीं काटे गए हैं'}
                  </li>
                  <li>
                    {lang === 'en'
                      ? 'Please pay to the receiver’s other bank account or try again later'
                      : 'कृपया प्राप्तकर्ता के दूसरे बैंक खाते में भुगतान करें या बाद में प्रयास करें'}
                  </li>
                </ul>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={onCloseToHome}
                    className="text-xs font-bold text-[#0088FF] cursor-pointer"
                  >
                    Need Help?
                  </button>
                  <div className="flex items-center border border-slate-200 rounded-full overflow-hidden text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`px-3 py-1 cursor-pointer ${
                        lang === 'en' ? 'bg-slate-100 text-[#0D1B2A]' : 'text-slate-500'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('hi')}
                      className={`px-3 py-1 cursor-pointer ${
                        lang === 'hi' ? 'bg-slate-100 text-[#0D1B2A]' : 'text-slate-500'
                      }`}
                    >
                      हिंदी
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onPayAgain}
                  className="w-full h-12 rounded-full bg-[#0088FF] hover:bg-[#0073DB] text-white font-bold text-sm cursor-pointer"
                >
                  Pay to another account
                </button>
                <button
                  type="button"
                  onClick={onCloseToHome}
                  className="w-full py-2 text-sm font-bold text-[#0D1B2A] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
