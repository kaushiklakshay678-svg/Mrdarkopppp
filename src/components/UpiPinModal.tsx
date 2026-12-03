import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Delete, ShieldCheck, X, Check } from 'lucide-react';
import { playKeyClickTone, unlockAudioContext } from '../utils/soundAndWords';

interface UpiPinModalProps {
  open: boolean;
  title: string;
  subtitle: string;
  amountLabel?: string;
  errorMsg?: string | null;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (pin: string) => void;
}

export function UpiPinModal({
  open,
  title,
  subtitle,
  amountLabel,
  errorMsg,
  loading,
  onClose,
  onSubmit,
}: UpiPinModalProps) {
  const [pin, setPin] = useState('');

  useEffect(() => {
    if (open) {
      setPin('');
    }
  }, [open]);

  const handleDigit = (digit: string) => {
    if (loading) return;
    unlockAudioContext();
    playKeyClickTone();
    if (pin.length < 4) {
      setPin(pin + digit);
    }
  };

  const handleBackspace = () => {
    if (loading) return;
    playKeyClickTone();
    setPin((prev) => prev.slice(0, -1));
  };

  const handleConfirm = () => {
    if (pin.length === 4 && !loading) {
      unlockAudioContext();
      onSubmit(pin);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-[430px] bg-white rounded-t-3xl overflow-hidden shadow-2xl"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* NPCI UPI Header */}
            <div className="bg-[#002E6E] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-sky-200 font-semibold">
                  NPCI UPI Secure
                </p>
                <h3 className="text-[15px] font-bold leading-snug">{title}</h3>
                <p className="text-xs text-sky-100/80">{subtitle}</p>
              </div>
              <div className="flex items-center gap-3">
                {amountLabel && (
                  <span className="text-base font-extrabold tabular-nums bg-white/15 px-3 py-1 rounded-full">
                    {amountLabel}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close UPI PIN sheet"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PIN Dots */}
            <div className="px-6 pt-6 pb-4 text-center">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase mb-4">
                Enter 4-Digit UPI PIN
              </p>

              <motion.div
                className="flex items-center justify-center gap-4 mb-3"
                animate={errorMsg ? { x: [-6, 6, -4, 4, 0] } : {}}
                transition={{ duration: 0.3 }}
              >
                {[0, 1, 2, 3].map((idx) => {
                  const filled = idx < pin.length;
                  return (
                    <div
                      key={idx}
                      className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                        filled
                          ? 'border-[#002E6E] bg-[#EAF4FF]'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      {filled ? (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-3.5 h-3.5 rounded-full bg-[#002E6E]"
                        />
                      ) : (
                        <span className="w-2.5 h-[2px] bg-slate-300 rounded-full" />
                      )}
                    </div>
                  );
                })}
              </motion.div>

              {errorMsg ? (
                <p className="text-xs font-medium text-red-600 mb-2">{errorMsg}</p>
              ) : (
                <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 mb-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00B9F1]" />
                  <span>Enter any 4-digit PIN to authorize</span>
                </div>
              )}
            </div>

            {/* Numeric Keypad */}
            <div className="bg-[#F4F7FC] px-4 py-3 grid grid-cols-3 gap-2">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleDigit(d)}
                  className="h-12 rounded-xl bg-white hover:bg-slate-50 active:scale-95 text-lg font-bold text-[#0D1B2A] shadow-2xs transition-transform cursor-pointer"
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                onClick={handleBackspace}
                className="h-12 rounded-xl bg-white hover:bg-slate-50 active:scale-95 flex items-center justify-center text-slate-700 shadow-2xs transition-transform cursor-pointer"
                aria-label="Backspace"
              >
                <Delete className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleDigit('0')}
                className="h-12 rounded-xl bg-white hover:bg-slate-50 active:scale-95 text-lg font-bold text-[#0D1B2A] shadow-2xs transition-transform cursor-pointer"
              >
                0
              </button>
              <button
                type="button"
                disabled={pin.length !== 4 || loading}
                onClick={handleConfirm}
                className={`h-12 rounded-xl flex items-center justify-center font-bold shadow-2xs transition-all cursor-pointer ${
                  pin.length === 4 && !loading
                    ? 'bg-[#002E6E] text-white active:scale-95'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
                aria-label="Confirm PIN"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Check className="w-5 h-5" />
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
