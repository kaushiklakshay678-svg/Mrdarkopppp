import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell,
  Search,
  Tv,
  Flame,
  Droplets,
  ChevronRight,
  CheckCircle2,
  Gift,
  Tag,
  Ticket,
  LayoutGrid,
  Plane,
  Bus,
  ShieldCheck,
  Landmark,
} from 'lucide-react';
import type { BankOrWalletAccount, NotificationItem, PendingBill } from '../types';
import {
  CreditCardDualIcon,
  ElectricityBoardLogo,
  ElectricityBulbDualIcon,
  FastagCarDualIcon,
  GiftBoxIllustration,
  GoldCoinIllustration,
  MobileRechargeDualIcon,
  PaytmPostpaidLogo,
  PaytmUpiFooter,
} from './PaytmIcons';
import {
  BuyGoldLineIcon,
  CreditScoreGaugeSvg,
  FinBikeLineIcon,
  FinCarLineIcon,
  FinCardLineIcon,
  FinHealthLineIcon,
  FinLoanLineIcon,
  FinPostpaidLineIcon,
  FinSipLineIcon,
  FinStocksLineIcon,
  GoldRoundUpLineIcon,
  GoldVaultArtwork,
  LoanEmiLineIcon,
  PaytmCleanAvatar,
  PaytmWalletColorIcon,
  PromotedFlipkartMinutesIcon,
  PromotedHsbcIcon,
  PromotedStarHealthIcon,
  PromotedTermPlanIcon,
  QuickBalanceHistoryIcon,
  QuickPayAnyoneIcon,
  QuickScanQrIcon,
  QuickToBankIcon,
  SaveGoldDailyLineIcon,
  SaveSilverDailyLineIcon,
  SpendStackSvg,
  TravelBusLineIcon,
  TravelFlightLineIcon,
  TravelHotelLineIcon,
  TravelTrainLineIcon,
} from './PaytmHomeIllustrations';
import type { UtilityServiceId } from './FeatureModals';

interface HomeScreenProps {
  loadingSkeleton: boolean;
  user: {
    name: string;
    postpaidActive: boolean;
    exclusiveOfferClaimed: boolean;
  };
  accounts: BankOrWalletAccount[];
  pendingBills: PendingBill[];
  notifications: NotificationItem[];
  onOpenProfile: () => void;
  onOpenNotifications: () => void;
  onOpenSearchContacts: () => void;
  onOpenScanner: () => void;
  onOpenBankSelf: () => void;
  onOpenBalanceHistory: () => void;
  onOpenWallet: () => void;
  onOpenGold: () => void;
  onOpenUtility: (id: UtilityServiceId) => void;
  onOpenAllBills: () => void;
  onPayElectricityBill: (bill: PendingBill) => void;
  onOpenExclusiveOffer: () => void;
  onOpenCreditProduct: (mode: 'postpaid' | 'loan') => void;
}

export function HomeScreen({
  loadingSkeleton,
  user,
  accounts,
  pendingBills,
  notifications,
  onOpenProfile,
  onOpenNotifications,
  onOpenSearchContacts,
  onOpenScanner,
  onOpenBankSelf,
  onOpenBalanceHistory,
  onOpenWallet,
  onOpenGold,
  onOpenUtility,
  onOpenAllBills,
  onPayElectricityBill,
  onOpenExclusiveOffer,
  onOpenCreditProduct,
}: HomeScreenProps) {
  const [billPage, setBillPage] = useState<0 | 1>(0);
  const [heroSlide, setHeroSlide] = useState<0 | 1>(0);
  const [headerPromo, setHeaderPromo] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setHeaderPromo((t) => !t);
      setHeroSlide((s) => (s === 0 ? 1 : 0));
    }, 3800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolling(true);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const elecBill = pendingBills[0];
  const walletAccount = accounts.find((a) => a.type === 'wallet');

  if (loadingSkeleton) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] px-4 pt-4 pb-24 space-y-4">
        <div className="h-32 rounded-[20px] skeleton-shimmer" />
        <div className="h-44 rounded-[20px] skeleton-shimmer" />
        <div className="h-36 rounded-[20px] skeleton-shimmer" />
        <div className="h-44 rounded-[20px] skeleton-shimmer" />
      </div>
    );
  }

  return (
    <div className="min-h-full pb-28 bg-[#F5F7FB]">
      {/* Sticky Top Header (matching Screenshot_2026-12-03-06-26-18-40 & 06-24-53-65) */}
      <header className="sticky top-0 z-20 bg-[#F5F7FB]/95 backdrop-blur-md px-4 h-[58px] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenProfile}
            className="cursor-pointer active:scale-95 transition-transform rounded-full shrink-0"
            aria-label="Open Profile & My QR"
          >
            <PaytmCleanAvatar size={40} />
          </button>

          <button
            type="button"
            onClick={() => (headerPromo ? onOpenGold() : onOpenCreditProduct('postpaid'))}
            className="text-left cursor-pointer"
          >
            <PaytmPostpaidLogo showPromo={headerPromo} />
          </button>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onOpenSearchContacts}
            className="w-10 h-10 rounded-full hover:bg-white/80 flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Search Contacts & Services"
          >
            <Search className="w-[22px] h-[22px] text-[#0D1B2A]" strokeWidth={1.9} />
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            className="relative w-10 h-10 rounded-full hover:bg-white/80 flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-[22px] h-[22px] text-[#0D1B2A]" strokeWidth={1.9} />
            {unreadCount > 0 && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#E53935] ring-2 ring-[#F5F7FB]" />
            )}
          </button>
        </div>
      </header>

      {/* Top 2-Slide Hero Promo Carousel (06-26-18-40 & 06-24-53-65) */}
      <div className="px-4 pt-1 pb-3">
        <div className="relative overflow-hidden rounded-2xl min-h-[122px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {heroSlide === 0 ? (
              <motion.div
                key="hero-cashback"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.24 }}
                className="flex flex-col items-center text-center py-2 px-3 relative"
              >
                <span className="absolute left-6 bottom-6 text-[#67D2F5] text-lg select-none">✦</span>
                <span className="absolute right-8 bottom-6 text-[#C084FC] text-base select-none">↷</span>
                <p className="text-[14.5px] font-semibold text-[#1E293B]">
                  Send ₹1 or more to a friend &amp; get
                </p>
                <p className="text-[27px] font-extrabold tracking-tight text-[#00AEE9] leading-tight mt-0.5">
                  ₹5 Cashback
                </p>
                <button
                  type="button"
                  onClick={onOpenSearchContacts}
                  className="mt-2 px-5 py-1.5 rounded-full bg-[#003480] hover:bg-[#002864] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer active:scale-95 transition-transform"
                >
                  Send Now <span aria-hidden="true">→</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="hero-paybill-gold"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.24 }}
                className="flex items-center justify-between gap-2.5 py-2.5 px-3 bg-gradient-to-r from-[#FAF6E4] via-[#FFFDF4] to-[#F7F9FC] rounded-2xl relative overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      'repeating-conic-gradient(from 0deg at 22% 52%, #FDE68A 0deg 10deg, transparent 10deg 22deg)',
                  }}
                />
                <div className="relative z-10 flex flex-col items-center shrink-0">
                  <div className="bg-white/95 rounded-xl px-2.5 py-1.5 text-center shadow-[0_3px_10px_rgba(0,46,110,0.12)] border border-[#7DD3FC]">
                    <p className="text-[11px] font-black leading-none tracking-tight">
                      <span className="text-[#002E6E]">pay</span>
                      <span className="text-[#00B9F1]">tm</span>
                    </p>
                    <p className="text-[14.5px] font-black leading-tight tracking-tight text-[#0070D2]">
                      PAY BILL
                    </p>
                    <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-[#002E6E] text-white text-[7.5px] font-extrabold tracking-wider">
                      GET GOLD
                    </span>
                  </div>
                </div>

                <div className="relative z-10 flex-1 min-w-0 pl-1">
                  <p className="text-[9.5px] font-extrabold uppercase tracking-wide text-[#002E6E]">
                    PAY YOUR HOUSEHOLD BILLS
                  </p>
                  <p className="text-[16.5px] font-extrabold text-[#C29200] leading-[1.15] mt-0.5">
                    Get 10,000<br />Paytm Gold Coins
                  </p>
                  <button
                    type="button"
                    onClick={onOpenAllBills}
                    className="mt-1.5 px-4 py-1 rounded-full bg-[#002E6E] hover:bg-[#014296] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                  >
                    Pay Now <span aria-hidden="true">→</span>
                  </button>
                </div>

                <div className="relative z-10 shrink-0 opacity-95 pr-1">
                  <GoldCoinIllustration />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-center gap-1.5 mt-1">
            <button
              type="button"
              onClick={() => setHeroSlide(0)}
              aria-label="Hero slide 1"
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                heroSlide === 0 ? 'w-3.5 bg-[#0D1B2A]' : 'w-1.5 bg-slate-300'
              }`}
            />
            <button
              type="button"
              onClick={() => setHeroSlide(1)}
              aria-label="Hero slide 2"
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                heroSlide === 1 ? 'w-3.5 bg-[#0D1B2A]' : 'w-1.5 bg-slate-300'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Main Content Feed */}
      <div className="px-[14px] space-y-3.5">
        {/* Card 1: UPI Money Transfer (Screenshot_2026-12-03-06-51-56-09) */}
        <section className="bg-white rounded-[20px] px-3 py-4 shadow-[0_1px_8px_rgba(0,46,110,0.035)]">
          <h2 className="text-[17.5px] font-extrabold text-[#181A1C] tracking-tight mb-4 px-1">
            UPI Money Transfer
          </h2>
          <div className="grid grid-cols-4 gap-0">
            {[
              {
                line1: 'Scan any',
                line2: 'QR',
                icon: <QuickScanQrIcon />,
                onClick: onOpenScanner,
              },
              {
                line1: 'Pay',
                line2: 'Anyone',
                icon: <QuickPayAnyoneIcon />,
                onClick: onOpenSearchContacts,
              },
              {
                line1: 'To Bank &',
                line2: 'Self A/c',
                icon: <QuickToBankIcon />,
                onClick: onOpenBankSelf,
              },
              {
                line1: 'Balance &',
                line2: 'History',
                icon: <QuickBalanceHistoryIcon />,
                onClick: onOpenBalanceHistory,
              },
            ].map((item) => (
              <button
                key={item.line1 + item.line2}
                type="button"
                onClick={item.onClick}
                className="w-full min-w-0 flex flex-col items-center justify-start gap-2 p-0 group cursor-pointer"
              >
                <span className="w-[50px] h-[50px] rounded-full bg-[#003B96] group-hover:bg-[#002F7A] group-active:scale-92 transition-all flex items-center justify-center shrink-0">
                  {item.icon}
                </span>
                <span className="text-[12px] font-medium text-[#22252A] leading-[15px] tracking-[-0.01em] text-center">
                  <span className="block whitespace-nowrap">{item.line1}</span>
                  <span className="block whitespace-nowrap">{item.line2}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Card 2: Recharge & Bills (Screenshot_2026-12-03-06-26-18-40) */}
        <section className="bg-white rounded-[22px] p-4 shadow-[0_2px_12px_rgba(0,46,110,0.04)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[17px] font-extrabold text-[#111827] tracking-tight">
              Recharge &amp; Bills
            </h2>
            <button
              type="button"
              onClick={onOpenAllBills}
              className="text-[13px] font-semibold text-[#0070D2] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              View All →
            </button>
          </div>

          <div className="min-h-[82px]">
            <AnimatePresence mode="wait">
              {billPage === 0 ? (
                <motion.div
                  key="page-0"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.15 }}
                  className="grid grid-cols-4 gap-2"
                >
                  <button
                    type="button"
                    onClick={() => onOpenUtility('mobile')}
                    className="relative flex flex-col items-center gap-1.5 py-1 cursor-pointer active:scale-95 transition-transform"
                  >
                    <span className="absolute -top-2 z-10 px-2 py-0.5 rounded-full bg-[#FDE047] text-[#111827] text-[9px] font-extrabold leading-none shadow-2xs">
                      No Fee
                    </span>
                    <div className="w-10 h-10 flex items-center justify-center">
                      <MobileRechargeDualIcon />
                    </div>
                    <span className="text-[11.5px] font-medium text-[#111827] text-center leading-tight">
                      Mobile<br />Recharge
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenUtility('fastag')}
                    className="flex flex-col items-center gap-1.5 py-1 cursor-pointer active:scale-95 transition-transform"
                  >
                    <div className="w-10 h-10 flex items-center justify-center">
                      <FastagCarDualIcon />
                    </div>
                    <span className="text-[11.5px] font-medium text-[#111827] text-center leading-tight">
                      FASTag<br />Recharge
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenUtility('electricity')}
                    className="flex flex-col items-center gap-1.5 py-1 cursor-pointer active:scale-95 transition-transform"
                  >
                    <div className="w-10 h-10 flex items-center justify-center">
                      <ElectricityBulbDualIcon />
                    </div>
                    <span className="text-[11.5px] font-medium text-[#111827] text-center leading-tight">
                      Electricity<br />Bill
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenCreditProduct('loan')}
                    className="flex flex-col items-center gap-1.5 py-1 cursor-pointer active:scale-95 transition-transform"
                  >
                    <div className="w-10 h-10 flex items-center justify-center">
                      <LoanEmiLineIcon />
                    </div>
                    <span className="text-[11.5px] font-medium text-[#111827] text-center leading-tight">
                      Loan EMI<br />Payment
                    </span>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="page-1"
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.15 }}
                  className="grid grid-cols-4 gap-2"
                >
                  {[
                    { id: 'credit_card' as const, label: 'Credit Card\nBill', icon: <CreditCardDualIcon /> },
                    { id: 'dth' as const, label: 'DTH\nRecharge', icon: <Tv className="w-6 h-6 text-[#002E6E]" /> },
                    { id: 'gas' as const, label: 'Piped\nGas Bill', icon: <Flame className="w-6 h-6 text-[#002E6E]" /> },
                    { id: 'water' as const, label: 'Water\nBill', icon: <Droplets className="w-6 h-6 text-[#002E6E]" /> },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onOpenUtility(s.id)}
                      className="flex flex-col items-center gap-1.5 py-1 cursor-pointer active:scale-95 transition-transform"
                    >
                      <div className="w-10 h-10 flex items-center justify-center">{s.icon}</div>
                      <span className="text-[11.5px] font-medium text-[#111827] text-center leading-tight whitespace-pre-line">
                        {s.label}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-3">
            <button
              type="button"
              onClick={() => setBillPage(0)}
              aria-label="Bills page 1"
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                billPage === 0 ? 'w-5 bg-[#475569]' : 'w-2.5 bg-slate-200'
              }`}
            />
            <button
              type="button"
              onClick={() => setBillPage(1)}
              aria-label="Bills page 2"
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                billPage === 1 ? 'w-5 bg-[#475569]' : 'w-2.5 bg-slate-200'
              }`}
            />
          </div>
        </section>

        {/* Exclusive offer for You! (06-26-18-40 & 06-24-53-65) */}
        <button
          type="button"
          onClick={onOpenExclusiveOffer}
          className="w-full bg-[#DAF1FC] hover:bg-[#CEEBF9] rounded-[20px] px-4 py-3 flex items-center justify-between text-left cursor-pointer active:scale-[0.99] transition-all"
        >
          <div className="flex items-center gap-3.5">
            <GiftBoxIllustration size={36} />
            <div>
              <p className="text-[15px] font-extrabold text-[#111827] leading-snug">
                {user.exclusiveOfferClaimed ? 'Cashback Claimed!' : 'Exclusive offer for You!'}
              </p>
              <p className="text-xs font-medium text-[#334155]">
                {user.exclusiveOfferClaimed
                  ? '₹51 credited to your Paytm Wallet'
                  : 'Claim your cashback now'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#111827] shrink-0" />
        </button>

        {/* Bottom Fold Pair: Add Bank | Refer & Win (06-26-18-40) */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onOpenBankSelf}
            className="bg-white hover:bg-slate-50 rounded-[18px] p-3.5 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex items-center gap-2.5 text-left cursor-pointer active:scale-[0.98] transition-transform"
          >
            <span className="w-9 h-9 rounded-xl bg-[#F4F7FC] flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5 text-[#5A6B82]" />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-[#111827] truncate">Add Bank</p>
              <p className="text-[11px] text-[#5A6B82] truncate">Self &amp; UPI</p>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenExclusiveOffer}
            className="bg-white hover:bg-slate-50 rounded-[18px] p-3.5 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex items-center gap-2.5 text-left cursor-pointer active:scale-[0.98] transition-transform"
          >
            <span className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5 text-amber-500" />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-[#111827] truncate">Refer &amp; Win</p>
              <p className="text-[11px] font-semibold text-[#5A6B82] truncate">Assured ₹500</p>
            </div>
          </button>
        </div>

        {/* Horizontal Quick Pills Row (06-26-55-29 + Wallet) */}
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={onOpenBalanceHistory}
            className="bg-white rounded-2xl px-3.5 py-2.5 shadow-[0_2px_8px_rgba(0,46,110,0.04)] flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#0070D2]" />
            <span className="text-xs font-bold text-[#111827] whitespace-nowrap">UPI Safety Tips</span>
          </button>

          <button
            type="button"
            onClick={onOpenExclusiveOffer}
            className="bg-white rounded-2xl px-3.5 py-2.5 shadow-[0_2px_8px_rgba(0,46,110,0.04)] flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Tag className="w-4 h-4 text-[#0055B8]" />
            <span className="text-xs font-bold text-[#111827] whitespace-nowrap">Cashback &amp; Offers</span>
          </button>

          <button
            type="button"
            onClick={onOpenWallet}
            className="bg-white rounded-2xl px-3.5 py-2.5 shadow-[0_2px_8px_rgba(0,46,110,0.04)] flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <PaytmWalletColorIcon />
            <span className="text-xs font-bold text-[#111827] whitespace-nowrap tabular-nums">
              Wallet · ₹{(walletAccount?.balance ?? 0).toLocaleString('en-IN')}
            </span>
          </button>
        </div>

        {/* Electricity Due Bill Strip (Interactive Payment) */}
        {elecBill && (
          <div className="bg-white rounded-[18px] px-3.5 py-3 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <ElectricityBoardLogo />
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-[#111827] truncate">
                  {elecBill.billerName}
                </p>
                {elecBill.paid ? (
                  <p className="text-xs font-semibold text-[#139E5A] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Bill Paid
                  </p>
                ) : (
                  <p className="text-xs font-semibold text-[#D93025] tabular-nums">
                    Bill of ₹{elecBill.amount.toLocaleString('en-IN')} due
                  </p>
                )}
              </div>
            </div>

            {!elecBill.paid ? (
              <button
                type="button"
                onClick={() => onPayElectricityBill(elecBill)}
                className="px-5 py-1.5 rounded-full bg-[#EAF4FF] hover:bg-[#D7EBFF] text-[#0055B8] text-xs font-extrabold shrink-0 cursor-pointer active:scale-95 transition-all"
              >
                Pay
              </button>
            ) : (
              <span className="text-xs font-bold text-[#139E5A] shrink-0">Cleared</span>
            )}
          </div>
        )}

        {/* Travel & Tickets Card (Screenshot_2026-12-03-06-26-55-29) */}
        <section className="bg-white rounded-[22px] p-4 shadow-[0_2px_12px_rgba(0,46,110,0.04)] space-y-3.5">
          <h2 className="text-[17px] font-extrabold text-[#111827]">Travel &amp; Tickets</h2>
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { label: 'Flight', icon: <TravelFlightLineIcon /> },
              { label: 'Bus', icon: <TravelBusLineIcon /> },
              { label: 'Train', icon: <TravelTrainLineIcon /> },
              { label: 'Hotels', icon: <TravelHotelLineIcon /> },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={onOpenAllBills}
                className="flex flex-col items-center gap-1.5 py-1 cursor-pointer active:scale-95 transition-transform"
              >
                <div className="h-9 flex items-center justify-center">{item.icon}</div>
                <span className="text-[12px] font-medium text-[#111827]">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={onOpenGold}
              className="flex items-center gap-1.5 bg-[#F4F7FB] px-3 py-1.5 rounded-full text-[11px] font-semibold text-[#111827] shrink-0 cursor-pointer"
            >
              <Plane className="w-3.5 h-3.5 text-[#0055B8]" />
              <span>20% Gold* on Flights</span>
            </button>
            <button
              type="button"
              onClick={onOpenAllBills}
              className="flex items-center gap-1.5 bg-[#F4F7FB] px-3 py-1.5 rounded-full text-[11px] font-semibold text-[#111827] shrink-0 cursor-pointer"
            >
              <Bus className="w-3.5 h-3.5 text-[#0055B8]" />
              <span>15% OFF* on Bus</span>
            </button>
          </div>
        </section>

        {/* Gold & Silver Card (Screenshot_2026-12-03-06-26-55-29) */}
        <section className="bg-white rounded-[22px] p-4 shadow-[0_2px_12px_rgba(0,46,110,0.04)]">
          <h2 className="text-[17px] font-extrabold text-[#111827] mb-3.5">Gold &amp; Silver</h2>
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { label: 'Save Gold\nDaily', node: <SaveGoldDailyLineIcon /> },
              { label: 'Save Silver\nDaily', node: <SaveSilverDailyLineIcon /> },
              { label: 'Buy Gold', node: <BuyGoldLineIcon /> },
              { label: 'Gold\nRound-Up', node: <GoldRoundUpLineIcon /> },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={onOpenGold}
                className="flex flex-col items-center gap-1.5 py-1 cursor-pointer active:scale-95 transition-transform"
              >
                <div className="h-10 flex items-center justify-center">{item.node}</div>
                <span className="text-[11.5px] font-medium text-[#111827] leading-tight whitespace-pre-line">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Financial Services Card (Screenshot_2026-12-03-06-26-55-29 & 06-26-57-50) */}
        <section className="bg-white rounded-[22px] p-4 shadow-[0_2px_12px_rgba(0,46,110,0.04)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[17px] font-extrabold text-[#111827]">Financial Services</h2>
            <button
              type="button"
              onClick={() => onOpenCreditProduct('loan')}
              className="text-[13px] font-semibold text-[#0070D2] cursor-pointer"
            >
              View All →
            </button>
          </div>
          <div className="grid grid-cols-4 gap-y-4 gap-x-2 text-center">
            {[
              { label: 'Loan', icon: <FinLoanLineIcon />, fn: () => onOpenCreditProduct('loan') },
              { label: '₹21 रोज़ SIP', icon: <FinSipLineIcon />, fn: onOpenGold },
              { label: 'Car\nInsurance', icon: <FinCarLineIcon />, fn: () => onOpenUtility('fastag') },
              { label: 'Bike\nInsurance', icon: <FinBikeLineIcon />, fn: () => onOpenUtility('fastag') },
              { label: 'Paytm\nPostpaid', icon: <FinPostpaidLineIcon />, fn: () => onOpenCreditProduct('postpaid') },
              { label: 'Stocks', icon: <FinStocksLineIcon />, fn: onOpenGold },
              { label: 'Get Credit\nCard', icon: <FinCardLineIcon />, fn: () => onOpenUtility('credit_card') },
              { label: 'Health\nInsurance', icon: <FinHealthLineIcon />, fn: () => onOpenCreditProduct('postpaid') },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.fn}
                className="flex flex-col items-center gap-1.5 py-1 cursor-pointer active:scale-95 transition-transform"
              >
                <div className="h-9 flex items-center justify-center">{item.icon}</div>
                <span className="text-[11.5px] font-medium text-[#111827] leading-tight whitespace-pre-line">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Free Tools Card (Screenshot_2026-12-03-06-26-57-50 EXACT MATCH) */}
        <section className="bg-white rounded-[22px] p-4 shadow-[0_2px_12px_rgba(0,46,110,0.04)] space-y-3">
          <h2 className="text-[17px] font-extrabold text-[#111827]">Free Tools</h2>
          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => onOpenCreditProduct('loan')}
              className="bg-[#E5F7EE] rounded-2xl p-2.5 flex flex-col justify-between text-left min-h-[154px] cursor-pointer active:scale-[0.98] transition-transform"
            >
              <p className="text-[12px] font-bold text-[#111827] leading-snug">
                Check Your<br />Credit Score
              </p>
              <CreditScoreGaugeSvg score={820} />
            </button>

            <button
              type="button"
              onClick={onOpenGold}
              className="bg-[#FDF4DC] rounded-2xl p-2.5 flex flex-col justify-between text-left min-h-[154px] cursor-pointer active:scale-[0.98] transition-transform"
            >
              <p className="text-[12px] font-bold text-[#111827] leading-snug">
                Round Up<br />Spends In Gold
              </p>
              <GoldVaultArtwork />
            </button>

            <button
              type="button"
              onClick={onOpenBalanceHistory}
              className="bg-[#FCECEF] rounded-2xl p-2.5 flex flex-col justify-between text-left min-h-[154px] cursor-pointer active:scale-[0.98] transition-transform"
            >
              <p className="text-[12px] font-bold text-[#111827] leading-snug">
                Track Your<br />Spends
              </p>
              <SpendStackSvg />
            </button>
          </div>
          <div className="flex items-center justify-center gap-1.5 pt-0.5">
            <span className="w-5 h-1.5 rounded-full bg-[#475569]" />
            <span className="w-2.5 h-1.5 rounded-full bg-slate-200" />
          </div>
        </section>

        {/* Do More with Paytm */}
        <section className="bg-white rounded-[22px] p-4 shadow-[0_2px_12px_rgba(0,46,110,0.04)] space-y-3">
          <h2 className="text-[17px] font-extrabold text-[#111827]">Do More with Paytm</h2>
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { label: 'Claim\nDeals', icon: <Tag className="w-6 h-6 text-[#002E6E]" />, fn: onOpenExclusiveOffer },
              { label: 'Gift\nVouchers', icon: <Ticket className="w-6 h-6 text-[#002E6E]" />, fn: onOpenExclusiveOffer },
              { label: 'Cashback\n& Offers', icon: <GiftBoxIllustration size={26} />, fn: onOpenExclusiveOffer },
              { label: 'See All\nServices', icon: <LayoutGrid className="w-6 h-6 text-[#002E6E]" />, fn: onOpenAllBills },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.fn}
                className="flex flex-col items-center gap-1.5 py-1 cursor-pointer active:scale-95 transition-transform"
              >
                <div className="w-10 h-10 flex items-center justify-center">{item.icon}</div>
                <span className="text-[11.5px] font-medium text-[#111827] leading-tight whitespace-pre-line">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Promoted */}
        <section className="bg-white rounded-[22px] p-4 shadow-[0_2px_12px_rgba(0,46,110,0.04)]">
          <h2 className="text-[16px] font-extrabold text-[#111827] mb-3.5">Promoted</h2>
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { label: 'Term Plan\n₹595/mo', icon: <PromotedTermPlanIcon /> },
              { label: 'Star Health\nInsurance', icon: <PromotedStarHealthIcon /> },
              { label: 'HSBC Credit\nCard', icon: <PromotedHsbcIcon /> },
              { label: 'Flipkart\nMinutes', icon: <PromotedFlipkartMinutesIcon /> },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={onOpenAllBills}
                className="flex flex-col items-center gap-1.5 py-1 cursor-pointer active:scale-95 transition-transform"
              >
                <div className="w-10 h-10 flex items-center justify-center">{item.icon}</div>
                <span className="text-[11px] font-medium text-[#111827] leading-tight whitespace-pre-line">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        <div className="pt-1 pb-4">
          <PaytmUpiFooter />
        </div>
      </div>

      {/* Floating Scan QR Pill CTA (Screenshot_2026-12-03-06-26-18-40 & 06-26-57-50) */}
      <div className="fixed bottom-5 left-0 right-0 z-30 flex justify-center pointer-events-none">
        <motion.button
          layout
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onOpenScanner}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className={`pointer-events-auto h-[50px] rounded-full bg-gradient-to-b from-[#0A5BD3] via-[#003685] to-[#001F54] text-white font-bold text-[15.5px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.34),0_10px_28px_rgba(0,46,110,0.44)] border border-[#60A5FA]/45 flex items-center justify-center cursor-pointer ${
            isScrolling ? 'w-[50px] px-0' : 'px-7 gap-2.5'
          }`}
          aria-label="Scan QR"
        >
          <QuickScanQrIcon />
          <AnimatePresence>
            {!isScrolling && (
              <motion.span
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="overflow-hidden whitespace-nowrap"
              >
                Scan QR
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
