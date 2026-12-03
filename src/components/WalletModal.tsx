import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Wallet, Plus, ShieldCheck, ArrowUpRight, Landmark } from 'lucide-react';
import type { BankOrWalletAccount } from '../types';
import { BankBrandBadge } from './PaytmIcons';
import { UpiPinModal } from './UpiPinModal';

interface WalletModalProps {
  open: boolean;
  accounts: BankOrWalletAccount[];
  onClose: () => void;
  onWalletUpdated: (state: unknown) => void;
}

export function WalletModal({ open, accounts, onClose, onWalletUpdated }: WalletModalProps) {
  const wallet = accounts.find((a) => a.id === 'acc_wallet');
  const banks = accounts.filter((a) => a.type === 'bank');
  const [amount, setAmount] = useState('500');
  const [sourceBankId, setSourceBankId] = useState(banks[0]?.id || 'acc_slice');
  const [pinOpen, setPinOpen] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const selectedBank = banks.find((b) => b.id === sourceBankId) || banks[0];

  const handleAddMoney = async (pin: string) => {
    setLoading(true);
    setPinError(null);
    setBanner(null);
    try {
      const res = await fetch('/api/wallet/add-money', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Number(amount),
          sourceAccountId: sourceBankId,
          pin,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          setPinError(data.error || 'Incorrect UPI PIN');
        } else {
          setPinOpen(false);
          setBanner({ type: 'err', text: data.error || 'Failed to add money' });
        }
        setLoading(false);
        return;
      }
      setPinOpen(false);
      setLoading(false);
      setBanner({
        type: 'ok',
        text: `₹${Number(amount).toLocaleString('en-IN')} added to your Paytm Wallet!`,
      });
      onWalletUpdated(data.state);
    } catch {
      setLoading(false);
      setPinOpen(false);
      setBanner({ type: 'err', text: 'Network error adding money to wallet.' });
    }
  };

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
            className="w-full max-w-[430px] bg-[#F4F7FC] rounded-t-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-[#002E6E] to-[#014296] text-white p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#00B9F1] flex items-center justify-center text-white">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold leading-tight">Paytm Wallet</h3>
                    <span className="inline-flex items-center gap-1 text-[11px] text-sky-200">
                      <ShieldCheck className="w-3 h-3" /> Full KYC Verified
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  aria-label="Close wallet"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-sky-200">Available Wallet Balance</p>
              <p className="text-3xl font-extrabold tabular-nums mt-0.5">
                ₹{(wallet?.balance ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            <div className="p-4 space-y-4 overflow-y-auto">
              {banner && (
                <div
                  className={`rounded-2xl px-4 py-3 text-xs font-semibold ${
                    banner.type === 'ok'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {banner.text}
                </div>
              )}

              {/* Add Money Card */}
              <div className="bg-white rounded-3xl p-4 shadow-xs space-y-3.5">
                <h4 className="text-sm font-bold text-[#0D1B2A] flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-[#0088FF]" /> Add Money to Wallet
                </h4>

                <div className="flex items-center border-b-2 border-[#00B9F1] pb-2">
                  <span className="text-2xl font-bold text-[#0D1B2A] mr-1">₹</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full text-2xl font-extrabold tabular-nums outline-none text-[#0D1B2A]"
                    placeholder="500"
                  />
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {[100, 500, 1000, 2000].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(String(val))}
                      className="px-3 py-1.5 rounded-full bg-[#EAF4FF] hover:bg-[#D5EAFF] text-[#002E6E] text-xs font-bold tabular-nums cursor-pointer"
                    >
                      +₹{val}
                    </button>
                  ))}
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5A6B82]">
                    Select Linked Bank
                  </p>
                  {banks.map((bank) => {
                    const active = bank.id === sourceBankId;
                    return (
                      <button
                        key={bank.id}
                        type="button"
                        onClick={() => setSourceBankId(bank.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#002E6E] bg-[#EAF4FF]/60'
                            : 'border-slate-100 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Landmark className="w-4 h-4 text-[#002E6E]" />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[#0D1B2A]">{bank.name}</span>
                              <BankBrandBadge badge={bank.brandBadge} color={bank.brandColor} />
                            </div>
                            <p className="text-[11px] text-[#5A6B82]">{bank.accountLabel}</p>
                          </div>
                        </div>
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            active ? 'border-[#002E6E]' : 'border-slate-300'
                          }`}
                        >
                          {active && <span className="w-2 h-2 rounded-full bg-[#002E6E]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={!Number(amount) || Number(amount) <= 0}
                  onClick={() => {
                    setPinError(null);
                    setPinOpen(true);
                  }}
                  className="w-full h-12 rounded-full bg-[#002E6E] hover:bg-[#014296] disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-all cursor-pointer"
                >
                  Proceed to Add ₹{Number(amount || 0).toLocaleString('en-IN')}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <UpiPinModal
              open={pinOpen}
              title={selectedBank?.name || 'Linked Bank'}
              subtitle={selectedBank?.accountLabel || 'Paytm Wallet Top-up'}
              amountLabel={`₹${Number(amount || 0).toLocaleString('en-IN')}`}
              errorMsg={pinError}
              loading={loading}
              onClose={() => setPinOpen(false)}
              onSubmit={handleAddMoney}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
