import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Search,
  SlidersHorizontal,
  Download,
  ChevronRight,
  Landmark,
  AlertCircle,
  Plus,
  X,
  Zap,
  TrendingUp,
  Coins,
  FileSpreadsheet,
  Bell,
} from 'lucide-react';
import type { BankOrWalletAccount, Transaction } from '../types';
import {
  BankBrandBadge,
  GiftBoxIllustration,
  GoldBarsIllustration,
  GoldCoinIllustration,
  MoneyTransferNoteIcon,
  PaytmFiveDotLoader,
  PaytmUpiFooter,
  ScallopedCheckBadge,
  ShoppingMerchantAvatar,
} from './PaytmIcons';
import { UpiPinModal } from './UpiPinModal';

interface BalanceHistoryScreenProps {
  showBackButton: boolean;
  accounts: BankOrWalletAccount[];
  gold: { coins: number; grams: number; pricePerGram: number };
  transactions: Transaction[];
  onBack: () => void;
  onOpenWallet: () => void;
  onOpenGold: () => void;
  onSelectTransaction: (txn: Transaction) => void;
  onAddTransaction: () => void;
  onStateUpdated: (state: unknown) => void;
}

type FilterCategory =
  | 'source'
  | 'status'
  | 'type'
  | 'autopay'
  | 'amount'
  | 'date'
  | 'orders'
  | 'hidden';

export function BalanceHistoryScreen({
  showBackButton,
  accounts,
  gold,
  transactions,
  onBack,
  onOpenWallet,
  onOpenGold,
  onSelectTransaction,
  onAddTransaction,
  onStateUpdated,
}: BalanceHistoryScreenProps) {
  const [loadingShimmer, setLoadingShimmer] = useState(true);
  const [revealedBalances, setRevealedBalances] = useState<Record<string, number>>({});
  const [fetchingAccountId, setFetchingAccountId] = useState<string | null>(null);
  const [pinTargetAccount, setPinTargetAccount] = useState<BankOrWalletAccount | null>(null);
  const [pinMode, setPinMode] = useState<'check_balance' | 'activate_lite'>('check_balance');
  const [pinError, setPinError] = useState<string | null>(null);
  const [pinLoading, setPinLoading] = useState(false);

  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSpendModal, setShowSpendModal] = useState(false);

  // Filter Sheet & Dedicated Filtered History View (matching 00:54 - 01:11)
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [activeFilterTab, setActiveFilterTab] = useState<FilterCategory>('source');
  const [draftSources, setDraftSources] = useState<string[]>([]);
  const [draftStatus, setDraftStatus] = useState<'all' | 'success' | 'failed'>('all');
  const [draftType, setDraftType] = useState<'all' | 'debit' | 'credit' | 'wallet'>('all');
  const [draftDateRange, setDraftDateRange] = useState<string>('');

  const [appliedSources, setAppliedSources] = useState<string[]>([]);
  const [appliedStatus, setAppliedStatus] = useState<'all' | 'success' | 'failed'>('all');
  const [appliedType, setAppliedType] = useState<'all' | 'debit' | 'credit' | 'wallet'>('all');
  const [appliedDateRange, setAppliedDateRange] = useState<string>('');
  const [filteredPageOpen, setFilteredPageOpen] = useState(false);

  // Statement Screen & Generating Flow (matching 01:16 - 01:32)
  const [statementLoading, setStatementLoading] = useState(false);
  const [statementOpen, setStatementOpen] = useState(false);
  const [statementTab, setStatementTab] = useState<'date' | 'fy'>('date');
  const [statementRange, setStatementRange] = useState<string>('Last 1 Month');
  const [statementFormat, setStatementFormat] = useState<'PDF' | 'Excel'>('PDF');
  const [generatingModal, setGeneratingModal] = useState(false);
  const [requestedStatements, setRequestedStatements] = useState<
    { id: string; label: string; format: 'PDF' | 'Excel'; rangeText: string; time: string }[]
  >([]);
  const [statementReadyToast, setStatementReadyToast] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoadingShimmer(false), 320);
    return () => clearTimeout(t);
  }, []);

  const wallet = accounts.find((a) => a.id === 'acc_wallet');
  const bankAccounts = accounts.filter((a) => a.type === 'bank');
  const revealedBankIds = Object.keys(revealedBalances);
  const totalRevealedBalance = revealedBankIds.reduce(
    (sum, id) => sum + (revealedBalances[id] || 0),
    0
  );

  const handlePinSubmit = async (pin: string) => {
    if (!pinTargetAccount) return;
    setPinLoading(true);
    setPinError(null);

    try {
      if (pinMode === 'activate_lite') {
        const res = await fetch('/api/accounts/activate-lite', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sourceBankId: 'acc_slice',
            pin,
            topUpAmount: 200,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setPinError(data.error || 'Enter a valid 4-digit UPI PIN');
          setPinLoading(false);
          return;
        }
        setPinLoading(false);
        setPinTargetAccount(null);
        onStateUpdated(data.state);
        return;
      }

      const targetId = pinTargetAccount.id;
      const res = await fetch('/api/accounts/verify-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountId: targetId,
          pin,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPinError(data.error || 'Enter a valid 4-digit UPI PIN');
        setPinLoading(false);
        return;
      }

      setPinLoading(false);
      setPinTargetAccount(null);
      setFetchingAccountId(targetId);

      setTimeout(() => {
        setRevealedBalances((prev) => ({
          ...prev,
          [targetId]: data.balance,
        }));
        setFetchingAccountId(null);
      }, 650);
    } catch {
      setPinError('Network error verifying UPI PIN');
      setPinLoading(false);
    }
  };

  const openFilterModal = () => {
    setDraftSources(appliedSources);
    setDraftStatus(appliedStatus);
    setDraftType(appliedType);
    setDraftDateRange(appliedDateRange);
    setFilterSheetOpen(true);
  };

  const applyFilters = () => {
    setAppliedSources(draftSources);
    setAppliedStatus(draftStatus);
    setAppliedType(draftType);
    setAppliedDateRange(draftDateRange);
    setFilterSheetOpen(false);
    const hasFilters =
      draftSources.length > 0 ||
      draftStatus !== 'all' ||
      draftType !== 'all' ||
      Boolean(draftDateRange);
    setFilteredPageOpen(hasFilters);
  };

  const clearFilters = () => {
    setDraftSources([]);
    setDraftStatus('all');
    setDraftType('all');
    setDraftDateRange('');
    setAppliedSources([]);
    setAppliedStatus('all');
    setAppliedType('all');
    setAppliedDateRange('');
  };

  const openStatementScreen = () => {
    setStatementLoading(true);
    setTimeout(() => {
      setStatementLoading(false);
      setStatementOpen(true);
    }, 520);
  };

  const handleRequestStatement = () => {
    setGeneratingModal(true);
    const nowTime = new Date()
      .toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })
      .replace(/\s+/g, '');
    const newItem = {
      id: `stmt_${Date.now()}`,
      label: statementRange === 'Last 1 Month' ? '1 month' : statementRange,
      format: statementFormat,
      rangeText: '02 Nov\'26 - 01 Dec\'26',
      time: `Requested today, ${nowTime.toUpperCase()}`,
    };
    setRequestedStatements((prev) => [newItem, ...prev]);

    setTimeout(() => {
      setStatementReadyToast(true);
      setTimeout(() => setStatementReadyToast(false), 3800);
    }, 1100);
  };

  const filteredTxns = transactions.filter((t) => {
    const matchesSearch =
      !searchQuery.trim() ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (appliedSources.length > 0 && !appliedSources.includes(t.sourceAccountId)) return false;
    if (appliedStatus !== 'all' && t.status !== appliedStatus) return false;
    if (appliedType === 'debit' && t.direction !== 'debit') return false;
    if (appliedType === 'credit' && t.direction !== 'credit') return false;
    if (appliedType === 'wallet' && t.sourceType !== 'wallet') return false;
    return true;
  });

  const groupTransactionsByMonth = (list: Transaction[]) => {
    const groups: { month: string; items: Transaction[]; spent: number }[] = [];
    list.forEach((txn) => {
      const month = txn.monthGroup || 'December 2026';
      let grp = groups.find((g) => g.month === month);
      if (!grp) {
        grp = { month, items: [], spent: 0 };
        groups.push(grp);
      }
      grp.items.push(txn);
      if (txn.direction === 'debit' && txn.status === 'success') {
        grp.spent = Number((grp.spent + txn.amount).toFixed(2));
      }
    });
    return groups;
  };

  const monthGroups = groupTransactionsByMonth(filteredTxns);

  const totalSpent = transactions
    .filter((t) => t.direction === 'debit' && t.status === 'success')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalReceived = transactions
    .filter((t) => t.direction === 'credit' && t.status === 'success')
    .reduce((sum, t) => sum + t.amount, 0);

  const renderTransactionRow = (txn: Transaction, idx: number) => {
    const isMerchantBag =
      txn.title.toLowerCase().includes('azam') ||
      txn.title.toLowerCase().includes('koni') ||
      txn.category === 'Shopping';

    return (
      <button
        key={txn.id}
        type="button"
        onClick={() => onSelectTransaction(txn)}
        className="w-full px-4 py-3.5 flex items-start justify-between gap-3 hover:bg-slate-50/80 text-left cursor-pointer transition-colors"
      >
        <div className="flex items-start gap-3 min-w-0">
          {isMerchantBag ? (
            <ShoppingMerchantAvatar />
          ) : (
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
              style={{ backgroundColor: txn.avatarBg, color: txn.avatarText }}
            >
              {txn.initials}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-[#0D1B2A] leading-snug">
              {txn.title}
            </p>
            <p className="text-[11.5px] text-[#5A6B82] mt-0.5">{txn.displayTime}</p>
            {txn.status === 'success' && (
              <span className="inline-flex items-center gap-1.5 mt-1.5 text-[11px] font-medium text-[#111827] bg-[#E3F5EA] px-2.5 py-0.5 rounded-md">
                <MoneyTransferNoteIcon />
                <span>{txn.category}</span>
              </span>
            )}
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="flex items-center justify-end gap-1">
            <p
              className={`text-[14.5px] font-bold tabular-nums ${
                txn.direction === 'credit' ? 'text-[#139E5A]' : 'text-[#0D1B2A]'
              }`}
            >
              {txn.status === 'failed'
                ? `₹${txn.amount.toLocaleString('en-IN')}`
                : txn.direction === 'credit'
                ? `+ ₹${txn.amount.toLocaleString('en-IN')}`
                : `- ₹${txn.amount.toLocaleString('en-IN')}`}
            </p>
            {txn.status === 'success' && (
              <ScallopedCheckBadge
                variant="green"
                size={13}
                animated={true}
                delay={0.05 + Math.min(idx, 6) * 0.04}
              />
            )}
          </div>

          {txn.status === 'failed' ? (
            <p className="text-[11.5px] font-semibold text-[#E53935] flex items-center justify-end gap-1 mt-0.5">
              Failed <AlertCircle className="w-3.5 h-3.5 fill-[#E53935] text-white" />
            </p>
          ) : (
            <p className="text-[11px] text-[#5A6B82] flex items-center justify-end gap-1 mt-0.5">
              <span>{txn.direction === 'credit' ? 'To' : 'From'}</span>
              <Landmark className="w-3 h-3 text-[#0055B8]" />
            </p>
          )}
        </div>
      </button>
    );
  };

  return (
    <div className="min-h-full bg-[#F4F7FC] flex flex-col justify-between pb-4 relative">
      <div>
        {/* Top Bar */}
        <header className="px-4 pt-3 pb-2 flex items-center justify-between">
          {showBackButton ? (
            <button
              type="button"
              onClick={onBack}
              className="w-10 h-10 -ml-2 rounded-full hover:bg-white/80 flex items-center justify-center cursor-pointer"
              aria-label="Back to Home"
            >
              <ArrowLeft className="w-5 h-5 text-[#0D1B2A]" />
            </button>
          ) : (
            <span className="text-xs font-bold uppercase tracking-wider text-[#5A6B82]">
              Passbook &amp; Wallet
            </span>
          )}

          {/* Right Wallet / Cashback Pill matching Screenshot & Video */}
          <button
            type="button"
            onClick={onOpenWallet}
            className="bg-white hover:bg-slate-50 rounded-full px-3.5 py-1.5 shadow-[0_2px_8px_rgba(0,46,110,0.06)] flex items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
          >
            <GiftBoxIllustration size={18} />
            <span className="text-sm font-extrabold text-[#0D1B2A] tabular-nums">
              ₹{(wallet?.balance ?? 0).toLocaleString('en-IN')}
            </span>
          </button>
        </header>

        <div className="px-4 space-y-5">
          {/* Page Heading */}
          <h1 className="text-[26px] font-extrabold text-[#0D1B2A] tracking-tight leading-tight">
            Balance &amp; History
          </h1>

          {/* Accounts Section */}
          <section className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <h2 className="text-[15px] font-bold text-[#0D1B2A]">Accounts</h2>
                {revealedBankIds.length > 0 && (
                  <motion.span
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[13.5px] font-extrabold text-[#0D1B2A] tabular-nums"
                  >
                    Total Balance: ₹{totalRevealedBalance.toLocaleString('en-IN')}
                  </motion.span>
                )}
              </div>
              {revealedBankIds.length > 0 && (
                <span className="text-[11px] font-medium text-[#5A6B82]">
                  ({revealedBankIds.length} of {bankAccounts.length} accounts)
                </span>
              )}
            </div>

            {loadingShimmer ? (
              <div className="flex gap-3 overflow-hidden">
                <div className="w-[154px] h-[112px] rounded-2xl skeleton-shimmer shrink-0" />
                <div className="w-[154px] h-[112px] rounded-2xl skeleton-shimmer shrink-0" />
                <div className="w-[154px] h-[112px] rounded-2xl skeleton-shimmer shrink-0" />
              </div>
            ) : (
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4">
                {accounts.map((acc) => {
                  const bankBalance = revealedBalances[acc.id];
                  const isBankRevealed = acc.type === 'bank' && bankBalance !== undefined;
                  const isFetching = fetchingAccountId === acc.id;

                  return (
                    <div
                      key={acc.id}
                      className="w-[154px] shrink-0 bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex flex-col justify-between min-h-[112px]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[13.5px] font-bold text-[#0D1B2A] truncate">
                            {acc.shortName}
                          </span>
                          <BankBrandBadge badge={acc.brandBadge} color={acc.brandColor} />
                        </div>
                        <p className="text-[11px] text-[#5A6B82] mt-0.5 truncate">
                          {acc.accountLabel}
                        </p>
                      </div>

                      {acc.type === 'bank' && (
                        <div className="mt-3">
                          {isFetching ? (
                            <div className="h-7 flex items-center">
                              <span className="text-[12px] font-bold text-[#0055B8] animate-pulse">
                                Fetching Balance...
                              </span>
                            </div>
                          ) : isBankRevealed ? (
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedBalances((prev) => {
                                  const next = { ...prev };
                                  delete next[acc.id];
                                  return next;
                                })
                              }
                              className="w-full text-left flex items-center justify-between gap-1.5 pt-1 cursor-pointer"
                              title="Tap to hide balance"
                            >
                              <span className="text-[15px] font-extrabold text-[#0D1B2A] tabular-nums">
                                ₹{bankBalance.toLocaleString('en-IN')}
                              </span>
                              <ScallopedCheckBadge variant="green" size={14} animated={true} />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setPinMode('check_balance');
                                setPinError(null);
                                setPinTargetAccount(acc);
                              }}
                              className="w-full h-8 rounded-xl bg-[#F0F4F9] hover:bg-[#E2EAF5] text-[12px] font-bold text-[#0D1B2A] flex items-center justify-center cursor-pointer transition-colors"
                            >
                              Check Balance
                            </button>
                          )}
                        </div>
                      )}

                      {acc.type === 'wallet' && (
                        <div className="mt-3 space-y-1.5">
                          <p className="text-sm font-extrabold text-[#002E6E] tabular-nums">
                            ₹{(acc.balance ?? 0).toLocaleString('en-IN')}
                          </p>
                          <button
                            type="button"
                            onClick={onOpenWallet}
                            className="w-full h-7 rounded-xl bg-[#EAF4FF] hover:bg-[#D5EAFF] text-[11.5px] font-bold text-[#0055B8] cursor-pointer transition-colors"
                          >
                            + Add Money
                          </button>
                        </div>
                      )}

                      {acc.type === 'upi_lite' && (
                        <div className="mt-3">
                          {acc.active ? (
                            <div className="bg-[#EAF4FF] rounded-xl px-2.5 py-1.5 text-xs font-extrabold text-[#002E6E] tabular-nums">
                              ₹{(acc.balance ?? 0).toLocaleString('en-IN')}
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setPinMode('activate_lite');
                                setPinError(null);
                                setPinTargetAccount(acc);
                              }}
                              className="w-full h-8 rounded-xl bg-[#F0F4F9] hover:bg-[#E2EAF5] text-[12px] font-bold text-[#0D1B2A] cursor-pointer transition-colors"
                            >
                              Re-activate
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Portfolio Carousel (01:13 - 01:15) */}
          <section className="space-y-2.5">
            <h2 className="text-[15px] font-bold text-[#0D1B2A]">Portfolio</h2>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4">
              <button
                type="button"
                onClick={onOpenGold}
                className="w-[210px] shrink-0 bg-white hover:bg-slate-50 rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex items-center justify-between text-left cursor-pointer transition-colors"
              >
                <div>
                  <p className="text-[14px] font-semibold text-[#0D1B2A]">Gold Coins</p>
                  <p className="text-[15px] font-bold text-[#0D1B2A] tabular-nums mt-0.5">
                    {gold.coins}
                  </p>
                </div>
                <GoldCoinIllustration />
              </button>

              <button
                type="button"
                onClick={onOpenGold}
                className="w-[170px] shrink-0 bg-white hover:bg-slate-50 rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex items-center justify-between text-left relative cursor-pointer transition-colors"
              >
                <div>
                  <p className="text-[14px] font-semibold text-[#0D1B2A] leading-tight">
                    Save in<br />Gold
                  </p>
                </div>
                <div className="relative">
                  <GoldBarsIllustration />
                  <span className="absolute -top-2 -right-1 w-5 h-5 rounded-full bg-[#0055B8] text-white flex items-center justify-center shadow-xs">
                    <Plus className="w-3 h-3" />
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={onOpenGold}
                className="w-[168px] shrink-0 bg-white hover:bg-slate-50 rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex items-center justify-between text-left cursor-pointer"
              >
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0D1B2A] leading-tight">
                    Mutual<br />Fund SIP
                  </p>
                </div>
                <TrendingUp className="w-7 h-7 text-[#0055B8]" />
              </button>

              <button
                type="button"
                onClick={onOpenGold}
                className="w-[168px] shrink-0 bg-white hover:bg-slate-50 rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex items-center justify-between text-left relative cursor-pointer"
              >
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0D1B2A] leading-tight">
                    Invest in<br />Stocks
                  </p>
                </div>
                <div className="relative">
                  <TrendingUp className="w-7 h-7 text-emerald-600" />
                  <span className="absolute -top-2 -right-1 w-5 h-5 rounded-full bg-[#0055B8] text-white flex items-center justify-center shadow-xs">
                    <Plus className="w-3 h-3" />
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={onOpenGold}
                className="w-[168px] shrink-0 bg-white hover:bg-slate-50 rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(0,46,110,0.04)] flex items-center justify-between text-left relative cursor-pointer"
              >
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0D1B2A] leading-tight">
                    Save in<br />Silver
                  </p>
                </div>
                <div className="relative">
                  <Coins className="w-7 h-7 text-slate-400" />
                  <span className="absolute -top-2 -right-1 w-5 h-5 rounded-full bg-[#0055B8] text-white flex items-center justify-center shadow-xs">
                    <Plus className="w-3 h-3" />
                  </span>
                </div>
              </button>
            </div>
          </section>

          {/* Payment History Section */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-extrabold text-[#0D1B2A]">Payment History</h2>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onAddTransaction}
                  className="w-8 h-8 rounded-full hover:bg-white text-[#0D1B2A] flex items-center justify-center cursor-pointer transition-colors"
                  title="Add custom transaction"
                  aria-label="Add transaction"
                >
                  <Plus className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowSearch((s) => !s)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                    showSearch ? 'bg-[#002E6E] text-white' : 'hover:bg-white text-[#0D1B2A]'
                  }`}
                  aria-label="Search payment history"
                >
                  <Search className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={openFilterModal}
                  className="w-9 h-9 rounded-full hover:bg-white text-[#0D1B2A] flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Filter payment history"
                >
                  <SlidersHorizontal className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={openStatementScreen}
                  className="w-9 h-9 rounded-full hover:bg-white text-[#0D1B2A] flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Paytm Statement"
                >
                  <Download className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {showSearch && (
              <div className="bg-white rounded-full px-4 h-10 flex items-center gap-2 shadow-2xs">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, category or UPI..."
                  className="w-full text-xs outline-none bg-transparent"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-slate-400 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Month-grouped History Sheets */}
            {loadingShimmer ? (
              <div className="h-64 rounded-3xl skeleton-shimmer" />
            ) : monthGroups.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center text-xs text-[#5A6B82]">
                No transactions match your current filter.
              </div>
            ) : (
              <div className="space-y-3">
                {monthGroups.map((group) => (
                  <div
                    key={group.month}
                    className="bg-white rounded-3xl overflow-hidden shadow-[0_2px_12px_rgba(0,46,110,0.04)]"
                  >
                    <button
                      type="button"
                      onClick={() => setShowSpendModal(true)}
                      className="w-full bg-[#EAF4FF] hover:bg-[#DFEEFF] px-4 py-3 flex items-center justify-between text-left cursor-pointer transition-colors"
                    >
                      <span className="text-[14px] font-bold text-[#0D1B2A]">{group.month}</span>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <p className="text-[11px] text-[#5A6B82] leading-none">Total Spent</p>
                          <p className="text-[13.5px] font-extrabold text-[#0D1B2A] tabular-nums mt-0.5">
                            ₹{group.spent.toLocaleString('en-IN')}
                          </p>
                        </div>
                        <span className="w-6 h-6 rounded-full bg-white/80 flex items-center justify-center text-[#0055B8]">
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </button>

                    <div className="divide-y divide-slate-100">
                      {group.items.map((txn, idx) => renderTransactionRow(txn, idx))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Powered by UPI Footer */}
      <div className="mt-4">
        <PaytmUpiFooter />
      </div>

      {/* 5-Dot Loader Overlay before Statement (01:16) */}
      <AnimatePresence>
        {statementLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white/95 flex items-center justify-center max-w-[430px] mx-auto"
          >
            <PaytmFiveDotLoader />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dedicated Filtered Payment History View (01:06 - 01:11) */}
      <AnimatePresence>
        {filteredPageOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed inset-0 z-40 bg-[#E9EEF5] flex justify-center"
          >
            <div className="w-full max-w-[430px] h-full bg-[#F4F7FC] flex flex-col shadow-2xl">
              <header className="bg-white px-4 pt-3 pb-3 space-y-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFilteredPageOpen(false);
                      clearFilters();
                    }}
                    className="w-9 h-9 -ml-1 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                  >
                    <ArrowLeft className="w-5 h-5 text-[#0D1B2A]" />
                  </button>
                  <h2 className="text-[18px] font-bold text-[#0D1B2A]">Payment History</h2>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 h-10 rounded-full border border-slate-200 bg-white px-3.5 flex items-center gap-2">
                    <Search className="w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search your payments"
                      className="w-full text-xs outline-none bg-transparent"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={openFilterModal}
                    className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                  >
                    <SlidersHorizontal className="w-4.5 h-4.5 text-[#0D1B2A]" />
                  </button>
                </div>

                {/* Active Filter Chips */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {appliedSources.map((srcId) => {
                    const acc = accounts.find((a) => a.id === srcId);
                    return (
                      <button
                        key={srcId}
                        type="button"
                        onClick={() => {
                          const next = appliedSources.filter((s) => s !== srcId);
                          setAppliedSources(next);
                          if (next.length === 0 && !appliedDateRange && appliedStatus === 'all' && appliedType === 'all') {
                            setFilteredPageOpen(false);
                          }
                        }}
                        className="shrink-0 bg-[#1B64A6] text-white text-xs font-semibold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>
                          {acc?.type === 'bank' ? `${acc.name} - ${acc.last4}` : acc?.name}
                        </span>
                        <X className="w-3.5 h-3.5" />
                      </button>
                    );
                  })}
                  {appliedDateRange && (
                    <button
                      type="button"
                      onClick={() => setAppliedDateRange('')}
                      className="shrink-0 bg-[#1B64A6] text-white text-xs font-semibold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{appliedDateRange}</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </header>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {monthGroups.map((group) => (
                  <div key={group.month} className="bg-white rounded-3xl overflow-hidden shadow-2xs">
                    <div className="bg-[#EAF4FF] px-4 py-2.5 flex items-center justify-between">
                      <span className="text-[14px] font-bold text-[#0D1B2A]">{group.month}</span>
                      <span className="text-xs font-bold text-[#0D1B2A] tabular-nums">
                        Total Spent ₹{group.spent.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {group.items.map((txn, idx) => renderTransactionRow(txn, idx))}
                    </div>
                  </div>
                ))}
              </div>
              <PaytmUpiFooter />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Paytm Statement Screen (01:18 - 01:32) */}
      <AnimatePresence>
        {statementOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed inset-0 z-40 bg-[#E9EEF5] flex justify-center"
          >
            <div className="w-full max-w-[430px] h-full bg-[#F4F7FC] flex flex-col justify-between shadow-2xl relative overflow-hidden">
              {/* Top Push Notification Banner when statement is ready (01:26) */}
              <AnimatePresence>
                {statementReadyToast && (
                  <motion.div
                    initial={{ y: -80, opacity: 0 }}
                    animate={{ y: 10, opacity: 1 }}
                    exit={{ y: -80, opacity: 0 }}
                    className="absolute top-0 left-3 right-3 z-50 bg-white rounded-2xl p-3.5 shadow-xl border border-slate-100 flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#002E6E] text-white text-[9px] font-extrabold flex items-center justify-center shrink-0">
                      paytm
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#0D1B2A] flex items-center gap-1">
                        Your Paytm Statement is Ready <Bell className="w-3 h-3 text-[#0070D2]" />
                      </p>
                      <p className="text-[11px] text-[#5A6B82] truncate">
                        You asked for it, and we got it! Tap t...
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex-1 overflow-y-auto">
                <header className="bg-white px-4 py-3 flex items-center gap-3 border-b border-slate-100">
                  <button
                    type="button"
                    onClick={() => setStatementOpen(false)}
                    className="w-9 h-9 -ml-1 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                  >
                    <ArrowLeft className="w-5 h-5 text-[#0D1B2A]" />
                  </button>
                  <h2 className="text-[18px] font-bold text-[#0D1B2A]">Paytm Statement</h2>
                </header>

                <div className="p-4 space-y-5">
                  <div className="bg-white rounded-3xl p-4 shadow-2xs space-y-4">
                    {/* Tabs: Date Range | Financial year */}
                    <div className="grid grid-cols-2 p-1 bg-[#F4F7FC] rounded-full">
                      <button
                        type="button"
                        onClick={() => setStatementTab('date')}
                        className={`h-9 rounded-full text-xs font-bold cursor-pointer ${
                          statementTab === 'date' ? 'bg-white text-[#0D1B2A] shadow-2xs' : 'text-[#5A6B82]'
                        }`}
                      >
                        Date Range
                      </button>
                      <button
                        type="button"
                        onClick={() => setStatementTab('fy')}
                        className={`h-9 rounded-full text-xs font-bold cursor-pointer ${
                          statementTab === 'fy' ? 'bg-white text-[#0D1B2A] shadow-2xs' : 'text-[#5A6B82]'
                        }`}
                      >
                        Financial year
                      </button>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {(statementTab === 'date'
                        ? ['Last 1 Month', 'Last 3 Months', 'Last 6 Months', 'Last 1 Year', 'Custom Date Range']
                        : ['FY 2026 - 2027', 'FY 2025 - 2026', 'FY 2024 - 2025']
                      ).map((opt) => {
                        const selected = statementRange === opt;
                        return (
                          <div key={opt} className="py-3 flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => setStatementRange(opt)}
                              className="flex items-center gap-3 text-left cursor-pointer flex-1"
                            >
                              <span
                                className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                                  selected ? 'border-[#002E6E]' : 'border-slate-300'
                                }`}
                              >
                                {selected && <span className="w-2.5 h-2.5 rounded-full bg-[#002E6E]" />}
                              </span>
                              <span className="text-[13.5px] font-semibold text-[#0D1B2A]">{opt}</span>
                            </button>

                            {selected && (
                              <div className="flex items-center gap-1.5">
                                {(['PDF', 'Excel'] as const).map((fmt) => (
                                  <button
                                    key={fmt}
                                    type="button"
                                    onClick={() => setStatementFormat(fmt)}
                                    className={`px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                                      statementFormat === fmt
                                        ? 'border-[#0070D2] bg-[#EAF4FF] text-[#0070D2]'
                                        : 'border-slate-200 text-slate-600'
                                    }`}
                                  >
                                    {fmt}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={handleRequestStatement}
                      className="w-full h-11 rounded-full bg-[#004A8F] hover:bg-[#003B73] text-white text-sm font-bold cursor-pointer"
                    >
                      Request
                    </button>
                  </div>

                  {/* Requested Statements */}
                  <div className="space-y-2.5">
                    <div>
                      <h3 className="text-sm font-extrabold text-[#0D1B2A]">Requested Statements</h3>
                      <p className="text-[11px] text-[#5A6B82]">
                        Statements requested by you in last 7 days
                      </p>
                    </div>

                    {requestedStatements.length === 0 ? (
                      <div className="bg-white rounded-2xl p-6 text-center space-y-2">
                        <FileSpreadsheet className="w-9 h-9 text-[#0070D2] mx-auto opacity-80" />
                        <p className="text-xs text-[#5A6B82]">No statement requested yet!</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {requestedStatements.map((s) => (
                          <div
                            key={s.id}
                            className="bg-white rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-2xs"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-10 h-10 rounded-xl bg-[#EAF4FF] flex items-center justify-center shrink-0">
                                <FileSpreadsheet className="w-5 h-5 text-[#0070D2]" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-[#0D1B2A]">
                                  {s.label}{' '}
                                  <span className="text-[10px] font-bold bg-slate-100 px-1.5 py-0.5 rounded ml-1">
                                    {s.format}
                                  </span>
                                </p>
                                <p className="text-[11px] text-[#5A6B82]">{s.rangeText}</p>
                                <p className="text-[10.5px] text-[#5A6B82]">{s.time}</p>
                              </div>
                            </div>
                            <a
                              href="/api/statement"
                              download="paytm-statement-dec-2026.csv"
                              className="px-3.5 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 text-xs font-bold text-[#0D1B2A] shrink-0"
                            >
                              Download
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Generating Statement Modal (01:22) */}
              <AnimatePresence>
                {generatingModal && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 bg-black/45 flex items-end"
                    onClick={() => setGeneratingModal(false)}
                  >
                    <motion.div
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '100%' }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full bg-white rounded-t-3xl p-6 text-center space-y-4"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-[#EAF4FF] flex items-center justify-center mx-auto">
                        <FileSpreadsheet className="w-7 h-7 text-[#0070D2]" />
                      </div>
                      <h4 className="text-base font-extrabold text-[#0D1B2A]">
                        Generating Statement...
                      </h4>
                      <p className="text-xs text-[#5A6B82] leading-relaxed">
                        This may take a while. Download your statement under &apos;Requested Statements&apos;
                      </p>
                      <button
                        type="button"
                        onClick={() => setGeneratingModal(false)}
                        className="w-full h-11 rounded-full bg-[#004A8F] text-white text-sm font-bold cursor-pointer"
                      >
                        Okay
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter By 2-Column Bottom Sheet (00:54 - 01:05) */}
      <AnimatePresence>
        {filterSheetOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFilterSheetOpen(false)}
          >
            <motion.div
              className="w-full max-w-[430px] bg-white rounded-t-3xl overflow-hidden shadow-2xl flex flex-col max-h-[82vh]"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-[18px] font-extrabold text-[#0D1B2A]">Filter by</h3>
                <button
                  type="button"
                  onClick={() => setFilterSheetOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-1 min-h-[340px]">
                {/* Left Sidebar Tabs */}
                <div className="w-[38%] bg-[#F4F7FC] border-r border-slate-100 py-2 overflow-y-auto">
                  {(
                    [
                      { id: 'source', label: 'Payment Source', count: draftSources.length },
                      { id: 'status', label: 'Status', count: draftStatus !== 'all' ? 1 : 0 },
                      { id: 'type', label: 'Type', count: draftType !== 'all' ? 1 : 0 },
                      { id: 'autopay', label: 'Automatic Payments', count: 0 },
                      { id: 'amount', label: 'Amount', count: 0 },
                      { id: 'date', label: 'Date Range', count: draftDateRange ? 1 : 0 },
                      { id: 'orders', label: 'Orders & Bookings', count: 0 },
                      { id: 'hidden', label: 'Hidden Payments', count: 0 },
                    ] as { id: FilterCategory; label: string; count: number }[]
                  ).map((tab) => {
                    const active = activeFilterTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveFilterTab(tab.id)}
                        className={`w-full px-3.5 py-3 text-left text-xs font-bold flex items-center justify-between cursor-pointer ${
                          active
                            ? 'bg-white text-[#0D1B2A] border-l-4 border-[#0070D2]'
                            : 'text-[#5A6B82]'
                        }`}
                      >
                        <span className="leading-snug">{tab.label}</span>
                        {tab.count > 0 && (
                          <span className="text-[11px] font-extrabold text-[#0070D2]">
                            {tab.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right Options Panel */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                  {activeFilterTab === 'source' &&
                    accounts.map((acc) => {
                      const checked = draftSources.includes(acc.id);
                      return (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() =>
                            setDraftSources((prev) =>
                              prev.includes(acc.id)
                                ? prev.filter((id) => id !== acc.id)
                                : [...prev, acc.id]
                            )
                          }
                          className="w-full flex items-center justify-between gap-2 py-2 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-4.5 h-4.5 rounded border-2 flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'bg-[#0070D2] border-[#0070D2] text-white'
                                  : 'border-slate-300'
                              }`}
                            >
                              {checked && <span className="text-[10px] font-bold">✓</span>}
                            </span>
                            <span className="text-xs font-semibold text-[#0D1B2A] leading-snug">
                              {acc.type === 'bank' ? `${acc.name} - ${acc.last4}` : acc.name}
                            </span>
                          </div>
                          {acc.type === 'upi_lite' ? (
                            <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                          ) : (
                            <BankBrandBadge badge={acc.brandBadge} color={acc.brandColor} />
                          )}
                        </button>
                      );
                    })}

                  {activeFilterTab === 'status' &&
                    (
                      [
                        { id: 'all', label: 'All Statuses' },
                        { id: 'success', label: 'Successful' },
                        { id: 'failed', label: 'Failed' },
                      ] as const
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setDraftStatus(s.id)}
                        className="w-full flex items-center gap-3 py-2 text-left cursor-pointer"
                      >
                        <span
                          className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                            draftStatus === s.id ? 'border-[#0070D2]' : 'border-slate-300'
                          }`}
                        >
                          {draftStatus === s.id && (
                            <span className="w-2.5 h-2.5 rounded-full bg-[#0070D2]" />
                          )}
                        </span>
                        <span className="text-xs font-semibold text-[#0D1B2A]">{s.label}</span>
                      </button>
                    ))}

                  {activeFilterTab === 'type' &&
                    (
                      [
                        { id: 'all', label: 'All Payments' },
                        { id: 'debit', label: 'Money Sent (Paid)' },
                        { id: 'credit', label: 'Money Received' },
                        { id: 'wallet', label: 'Paytm Wallet' },
                      ] as const
                    ).map((tp) => (
                      <button
                        key={tp.id}
                        type="button"
                        onClick={() => setDraftType(tp.id)}
                        className="w-full flex items-center gap-3 py-2 text-left cursor-pointer"
                      >
                        <span
                          className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                            draftType === tp.id ? 'border-[#0070D2]' : 'border-slate-300'
                          }`}
                        >
                          {draftType === tp.id && (
                            <span className="w-2.5 h-2.5 rounded-full bg-[#0070D2]" />
                          )}
                        </span>
                        <span className="text-xs font-semibold text-[#0D1B2A]">{tp.label}</span>
                      </button>
                    ))}

                  {activeFilterTab === 'date' &&
                    ['Last 1 Month', 'Last 3 Months', 'Last 6 Months', 'Last 1 Year', 'Choose Date'].map(
                      (dr) => (
                        <button
                          key={dr}
                          type="button"
                          onClick={() => setDraftDateRange(dr)}
                          className="w-full flex items-center gap-3 py-2 text-left cursor-pointer"
                        >
                          <span
                            className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                              draftDateRange === dr ? 'border-[#0070D2]' : 'border-slate-300'
                            }`}
                          >
                            {draftDateRange === dr && (
                              <span className="w-2.5 h-2.5 rounded-full bg-[#0070D2]" />
                            )}
                          </span>
                          <span className="text-xs font-semibold text-[#0D1B2A]">{dr}</span>
                        </button>
                      )
                    )}

                  {['autopay', 'amount', 'orders', 'hidden'].includes(activeFilterTab) && (
                    <p className="text-xs text-[#5A6B82] pt-4">
                      No additional items in this category.
                    </p>
                  )}
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 grid grid-cols-2 gap-3 bg-white">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="h-11 rounded-full border border-slate-300 text-xs font-bold text-[#0D1B2A] cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={applyFilters}
                  className="h-11 rounded-full bg-[#004A8F] text-white text-xs font-bold cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* UPI PIN Modal for Check Balance or UPI Lite Activation */}
      <UpiPinModal
        open={Boolean(pinTargetAccount)}
        title={pinTargetAccount?.name || ''}
        subtitle={
          pinMode === 'activate_lite'
            ? 'Activate UPI Lite with ₹200 top-up'
            : pinTargetAccount?.accountLabel || ''
        }
        amountLabel={pinMode === 'activate_lite' ? '₹200' : undefined}
        errorMsg={pinError}
        loading={pinLoading}
        onClose={() => setPinTargetAccount(null)}
        onSubmit={handlePinSubmit}
      />

      {/* Spending Summary Modal */}
      <AnimatePresence>
        {showSpendModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSpendModal(false)}
          >
            <motion.div
              className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 space-y-4 shadow-2xl"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#0D1B2A]">Spending Analytics</h3>
                <button
                  type="button"
                  onClick={() => setShowSpendModal(false)}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#EAF4FF] rounded-2xl p-4">
                  <p className="text-xs text-[#5A6B82]">Total Spent</p>
                  <p className="text-2xl font-extrabold text-[#002E6E] tabular-nums mt-1">
                    ₹{totalSpent.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="bg-emerald-50 rounded-2xl p-4">
                  <p className="text-xs text-emerald-700">Total Received</p>
                  <p className="text-2xl font-extrabold text-emerald-800 tabular-nums mt-1">
                    ₹{totalReceived.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
