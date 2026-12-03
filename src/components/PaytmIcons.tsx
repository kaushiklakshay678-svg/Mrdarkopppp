import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function PaytmWordmark({ size = 'md', inverted = false }: { size?: 'sm' | 'md' | 'lg'; inverted?: boolean }) {
  const cls =
    size === 'lg'
      ? 'text-[34px]'
      : size === 'sm'
      ? 'text-[16px]'
      : 'text-[22px]';
  return (
    <span className={`inline-flex items-baseline font-extrabold tracking-tight select-none ${cls}`}>
      <span className={inverted ? 'text-white' : 'text-[#002E6E]'}>pay</span>
      <span className={inverted ? 'text-[#B8ECFF]' : 'text-[#00B9F1]'}>tm</span>
    </span>
  );
}

export function UserSilhouetteAvatar({ size = 40 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full overflow-hidden shrink-0 border border-slate-200/80 flex items-end justify-center relative"
    >
      <svg viewBox="0 0 40 40" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="silGlow" cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#F1F5F9" />
            <stop offset="55%" stopColor="#475569" />
            <stop offset="100%" stopColor="#09111E" />
          </radialGradient>
        </defs>
        <rect width="40" height="40" fill="url(#silGlow)" />
        <circle cx="20" cy="14.5" r="6" fill="#0B1320" />
        <path d="M8 38C8 29.5 13 24.5 20 24.5C27 24.5 32 29.5 32 38" fill="#0B1320" />
      </svg>
    </div>
  );
}

const SCALLOP_PATH =
  'M50 4 C55 4 58 8 62 9 C66 10 71 7 75 10 C79 13 79 18 82 22 C85 26 91 25 93 30 C95 35 91 40 92 45 C93 50 98 53 97 58 C96 63 90 66 89 70 C88 74 91 80 87 84 C83 88 77 87 73 90 C69 93 68 98 63 99 C58 100 54 95 50 95 C46 95 42 100 37 99 C32 98 31 93 27 90 C23 87 17 88 13 84 C9 80 12 74 11 70 C10 66 4 63 3 58 C2 53 7 50 8 45 C9 40 5 35 7 30 C9 25 15 26 18 22 C21 18 21 13 25 10 C29 7 34 10 38 9 C42 8 45 4 50 4 Z';

export function ScallopedCheckBadge({
  variant = 'green',
  size = 22,
  animated = false,
  delay = 0,
}: {
  variant?: 'green' | 'blue';
  size?: number;
  animated?: boolean;
  delay?: number;
}) {
  const fill = variant === 'green' ? '#21B573' : '#0EA5E9';

  if (animated) {
    return (
      <span
        className="relative inline-flex items-center justify-center shrink-0"
        style={{ width: size, height: size }}
      >
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{ backgroundColor: fill }}
          initial={{ scale: 0.7, opacity: 0.45 }}
          animate={{ scale: 1.55, opacity: 0 }}
          transition={{ duration: 0.55, delay: delay + 0.08, ease: 'easeOut' }}
        />
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
          className="relative shrink-0"
          initial={{ scale: 0.2, opacity: 0, rotate: -18 }}
          animate={{ scale: [0.2, 1.18, 1], opacity: 1, rotate: 0 }}
          transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
        >
          <path d={SCALLOP_PATH} fill={fill} />
          <motion.path
            d="M32 51L44 63L69 37"
            stroke="#FFFFFF"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.32, delay: delay + 0.14, ease: 'easeOut' }}
          />
        </motion.svg>
      </span>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d={SCALLOP_PATH} fill={fill} />
      <path
        d="M32 51L44 63L69 37"
        stroke="#FFFFFF"
        strokeWidth="9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MoneyTransferNoteIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="0.5" y="1" width="15" height="10" rx="1.5" fill="#22A958" />
      <rect x="2" y="2.5" width="12" height="7" rx="0.8" stroke="#A7F3D0" strokeWidth="0.8" />
      <circle cx="8" cy="6" r="2" fill="#D1FAE5" />
    </svg>
  );
}

// Dual-tone Recharge & Bills Icons matching Screenshot WA0003
export function MobileRechargeDualIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="9" y="4" width="14" height="24" rx="3" fill="#E3F2FD" stroke="#002E6E" strokeWidth="1.7" />
      <line x1="13" y1="24.5" x2="19" y2="24.5" stroke="#002E6E" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M17 10L13.5 16H16.5L15.2 21L19 15H16L17 10Z" fill="#0088FF" />
    </svg>
  );
}

export function CreditCardDualIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="4" y="8" width="24" height="16" rx="3" fill="#E3F2FD" stroke="#002E6E" strokeWidth="1.7" />
      <rect x="4" y="12" width="24" height="3.2" fill="#0088FF" />
      <line x1="8" y1="19.5" x2="14" y2="19.5" stroke="#002E6E" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="22.5" cy="19.5" r="1.5" fill="#002E6E" />
    </svg>
  );
}

export function ElectricityBulbDualIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 5C11.8 5 8.5 8.2 8.5 12.4C8.5 15.3 10.2 17.7 12.2 19.3C12.8 19.8 13.2 20.5 13.3 21.3H18.7C18.8 20.5 19.2 19.8 19.8 19.3C21.8 17.7 23.5 15.3 23.5 12.4C23.5 8.2 20.2 5 16 5Z"
        fill="#E3F2FD"
        stroke="#002E6E"
        strokeWidth="1.7"
      />
      <path d="M16.5 9.5L14 14H16.2L15.5 17.5L18.2 13H16L16.5 9.5Z" fill="#0088FF" />
      <line x1="13" y1="24.2" x2="19" y2="24.2" stroke="#002E6E" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="14" y1="27" x2="18" y2="27" stroke="#002E6E" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function FastagCarDualIcon() {
  return (
    <div className="flex flex-col items-center justify-center">
      <span className="text-[7px] font-extrabold italic tracking-tighter leading-none mb-0.5">
        <span className="text-[#16A34A]">FAS</span>
        <span className="text-[#EA580C]">Tag</span>
      </span>
      <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true">
        <path
          d="M6.5 9.5L8.5 4.5C9 3.6 9.8 3 10.8 3H17.2C18.2 3 19 3.6 19.5 4.5L21.5 9.5"
          fill="#E3F2FD"
          stroke="#002E6E"
          strokeWidth="1.6"
        />
        <rect x="4" y="9.5" width="20" height="7.5" rx="2.5" fill="#E3F2FD" stroke="#002E6E" strokeWidth="1.6" />
        <circle cx="8" cy="13.2" r="1.3" fill="#0088FF" />
        <circle cx="20" cy="13.2" r="1.3" fill="#0088FF" />
        <path d="M6.5 17V19.5M21.5 17V19.5" stroke="#002E6E" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function PaytmPostpaidLogo({ showPromo = false }: { showPromo?: boolean }) {
  return (
    <div className="h-9 overflow-hidden relative flex items-center select-none">
      <AnimatePresence mode="wait">
        {showPromo ? (
          <motion.div
            key="gold-promo"
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col leading-tight"
          >
            <span className="text-[12px] font-bold text-[#111827] whitespace-nowrap">
              Get up to <span className="font-extrabold">10,000</span>
            </span>
            <span className="text-[12px] font-bold text-[#111827] inline-flex items-center gap-1 whitespace-nowrap">
              Gold coins
              <span className="w-3.5 h-3.5 rounded-full bg-[#0070D2] text-white inline-flex items-center justify-center text-[10px] leading-none font-bold">
                ›
              </span>
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="postpaid"
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-2"
          >
            <div className="w-7 h-7 rounded-lg bg-[#002E6E] flex items-center justify-center shadow-xs relative overflow-hidden shrink-0">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#00B9F1]" />
              <span className="text-white font-bold text-[13px] mt-0.5 leading-none">₹</span>
            </div>
            <div className="flex flex-col leading-none">
              <div className="flex items-baseline tracking-tight font-extrabold text-[17px]">
                <span className="text-[#002E6E]">pay</span>
                <span className="text-[#00B9F1]">tm</span>
              </div>
              <span className="text-[10px] font-bold text-[#111827] leading-3">
                Postpaid
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PaytmUpiFooter({ withYesBank = false }: { withYesBank?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-2 py-2.5 select-none">
      <span className="font-extrabold text-[13px] tracking-tight">
        <span className="text-[#002E6E]">pay</span>
        <span className="text-[#00B9F1]">tm</span>
      </span>
      <span className="h-3.5 w-[1px] bg-slate-300" />
      <div className="flex items-center gap-1 text-slate-600">
        <span className="text-[7.5px] leading-tight text-slate-500">
          Powered<br />by
        </span>
        <span className="font-extrabold italic text-[13px] tracking-tighter text-[#4B5563]">
          UPI
        </span>
        <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden="true">
          <path d="M2 1L8 6L2 11V1Z" fill="#097939" />
          <path d="M4 3L8.5 6L4 9V3Z" fill="#ED752E" opacity="0.85" />
        </svg>
      </div>
      {withYesBank && (
        <>
          <span className="h-3.5 w-[1px] bg-slate-300" />
          <div className="flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 6.5L4.8 9.2L10.5 3" stroke="#002E6E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[10px] font-extrabold tracking-tight text-[#4B5563]">
              YES BANK
            </span>
          </div>
        </>
      )}
    </div>
  );
}

export function ScallopedSuccessBadge({ size = 148 }: { size?: number }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        initial={{ scale: 0.4, opacity: 0, rotate: -18 }}
        animate={{ scale: [0.4, 1.08, 1], opacity: 0.35, rotate: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <path d={SCALLOP_PATH} fill="#FFFFFF" />
      </motion.svg>

      <motion.svg
        viewBox="0 0 100 100"
        className="absolute w-[74%] h-[74%]"
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 0.48, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      >
        <path d={SCALLOP_PATH} fill="#FFFFFF" />
      </motion.svg>

      <motion.div
        className="relative w-[48%] h-[48%] rounded-full bg-[#00C853] shadow-lg flex items-center justify-center"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.08 }}
      >
        <svg viewBox="0 0 36 36" className="w-[62%] h-[62%]" fill="none">
          <motion.path
            d="M8 18.5L15 25.5L28 11.5"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, delay: 0.2 }}
          />
        </svg>
      </motion.div>
    </div>
  );
}

export function PaytmSecurityShield() {
  return (
    <div className="relative flex flex-col items-center justify-center">
      <motion.div
        className="w-28 h-56 rounded-b-full bg-gradient-to-b from-[#DDEEFF]/80 via-[#F8E7DF]/60 to-transparent -mt-2"
        initial={{ opacity: 0, scaleY: 0.6 }}
        animate={{ opacity: [0.65, 1, 0.65], scaleY: [0.92, 1.05, 0.92] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute top-0 flex items-center justify-center"
        animate={{ y: [0, -7, 0], scale: [1, 1.03, 1] }}
        transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="104" height="120" viewBox="0 0 104 120" fill="none" aria-hidden="true">
          <path
            d="M52 6L12 22V56C12 83 29 105 52 114C75 105 92 83 92 56V22L52 6Z"
            fill="#002E6E"
          />
          <path
            d="M52 13L19 26V55C19 78 33 97 52 105C71 97 85 78 85 55V26L52 13Z"
            fill="#F4FAFF"
            stroke="#00B9F1"
            strokeWidth="3.5"
          />
          <text
            x="52"
            y="71"
            textAnchor="middle"
            fill="#002E6E"
            fontSize="40"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            ₹
          </text>
        </svg>
      </motion.div>
    </div>
  );
}

export function PaytmSplashScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#181818] flex flex-col items-center justify-between py-10 px-6 max-w-[430px] mx-auto shadow-xl"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div />
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col items-center text-center"
      >
        <span className="inline-flex items-baseline font-extrabold tracking-tight select-none text-[38px] text-white">
          paytm
        </span>
        <div className="flex items-center gap-1.5 mt-2">
          <span className="inline-flex flex-col w-4 h-2.5 overflow-hidden rounded-[1px]">
            <span className="h-1/3 bg-[#FF9933]" />
            <span className="h-1/3 bg-white" />
            <span className="h-1/3 bg-[#138808]" />
          </span>
          <span className="text-[11px] font-bold tracking-tight text-white">
            Crafted &amp; Owned by India
          </span>
          <span className="inline-flex flex-col w-4 h-2.5 overflow-hidden rounded-[1px]">
            <span className="h-1/3 bg-[#FF9933]" />
            <span className="h-1/3 bg-white" />
            <span className="h-1/3 bg-[#138808]" />
          </span>
        </div>
      </motion.div>

      <div className="flex flex-col items-center gap-3 text-center">
        <p className="text-[11px] font-bold tracking-widest text-slate-300 uppercase">
          TRUSTED BY 50CR+ INDIANS
        </p>
        <div className="flex items-center gap-5 text-[8.5px] font-bold text-slate-400 tracking-wide">
          <span className="inline-flex items-center gap-1">
            <span className="w-4 h-4 rounded-full border border-slate-500 flex items-center justify-center text-[9px]">✓</span>
            <span className="text-left leading-tight">PCI DSS<br />COMPLIANT</span>
          </span>
          <span className="w-5 h-5 rounded-md border border-slate-500 flex items-center justify-center text-[9px]">🛡</span>
          <span className="inline-flex items-center gap-1">
            <span className="w-4 h-4 rounded-full border border-slate-500 flex items-center justify-center text-[9px]">🌐</span>
            <span className="text-left leading-tight">ISO 27001<br />CERTIFIED</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function PaytmFiveDotLoader() {
  const colors = ['#002E6E', '#002E6E', '#0055B8', '#00B9F1', '#00B9F1'];
  return (
    <div className="flex items-center justify-center gap-2 py-8" aria-label="Loading">
      {colors.map((c, idx) => (
        <motion.span
          key={idx}
          className="rounded-full"
          style={{ backgroundColor: c, width: idx >= 3 ? 10 : 7, height: idx >= 3 ? 10 : 7 }}
          animate={{ scale: [0.8, 1.35, 0.8], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: idx * 0.12 }}
        />
      ))}
    </div>
  );
}

export function ShoppingMerchantAvatar() {
  return (
    <div className="w-10 h-10 rounded-full bg-[#E3F5EA] flex items-center justify-center shrink-0">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 8V6.5C9 4.8 10.3 3.5 12 3.5C13.7 3.5 15 4.8 15 6.5V8" stroke="#0B7A4B" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="5" y="8" width="14" height="12.5" rx="2.5" fill="#18A96B" />
        <circle cx="9.5" cy="12" r="1" fill="#FFFFFF" />
        <circle cx="14.5" cy="12" r="1" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export function GiftBoxIllustration({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="5" y="15" width="26" height="16" rx="3" fill="#00B9F1" />
      <rect x="4" y="11" width="28" height="6" rx="2" fill="#0095D9" />
      <rect x="15.5" y="11" width="5" height="20" fill="#FF4B3E" />
      <rect x="4" y="13" width="28" height="3" fill="#FF6B5B" opacity="0.9" />
      <path d="M18 11C18 11 11 11 10 7.5C9.3 5 12.2 3.8 14.6 5.6C16.5 7 18 11 18 11Z" fill="#FF4B3E" />
      <path d="M18 11C18 11 25 11 26 7.5C26.7 5 23.8 3.8 21.4 5.6C19.5 7 18 11 18 11Z" fill="#FF6B5B" />
    </svg>
  );
}

export function GoldCoinIllustration() {
  return (
    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FFE57F] via-[#FFC107] to-[#E59400] p-0.5 shadow-sm flex items-center justify-center shrink-0">
      <div className="w-full h-full rounded-full border border-[#FFF5C0]/80 bg-gradient-to-br from-[#FFD54F] to-[#F5A623] flex items-center justify-center">
        <span className="text-[9px] font-extrabold tracking-tight text-[#A86500]">
          paytm
        </span>
      </div>
    </div>
  );
}

export function GoldBarsIllustration() {
  return (
    <svg width="46" height="34" viewBox="0 0 46 34" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M6 26L11 16H25L29 26H6Z" fill="url(#gold1)" stroke="#D99B00" strokeWidth="0.6" />
      <path d="M18 29L23 19H37L41 29H18Z" fill="url(#gold2)" stroke="#D99B00" strokeWidth="0.6" />
      <path d="M13 17L17 8H30L34 17H13Z" fill="url(#gold3)" stroke="#E5A500" strokeWidth="0.6" />
      <defs>
        <linearGradient id="gold1" x1="6" y1="16" x2="29" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE082" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="gold2" x1="18" y1="19" x2="41" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFECB3" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="gold3" x1="13" y1="8" x2="34" y2="17" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF8E1" />
          <stop offset="1" stopColor="#FBBF24" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ElectricityBoardLogo() {
  return (
    <div className="w-9 h-9 rounded-full border border-slate-200 bg-[#F4F8FF] flex items-center justify-center shrink-0">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="#1E40AF" strokeWidth="1.5" strokeDasharray="2 1.5" />
        <path d="M13 6L8.5 13H12L11 18L15.5 11H12L13 6Z" fill="#1E40AF" />
      </svg>
    </div>
  );
}

export function MoneyBagIllustration() {
  return (
    <div className="w-10 h-10 flex items-center justify-center shrink-0">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M14 7L12 11H24L22 7C20.5 8 15.5 8 14 7Z" fill="#16A34A" />
        <rect x="13" y="10.5" width="10" height="2.2" rx="1.1" fill="#FACC15" />
        <path d="M12 13C8 16 7 22 8.5 26.5C10 30 14 31 18 31C22 31 26 30 27.5 26.5C29 22 28 16 24 13H12Z" fill="#15803D" />
        <text x="18" y="25" textAnchor="middle" fill="#DCFCE7" fontSize="11" fontWeight="800" fontFamily="sans-serif">₹</text>
      </svg>
    </div>
  );
}

export function GooglePlayIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.2 2.6C3.9 2.9 3.7 3.4 3.7 4V20C3.7 20.6 3.9 21.1 4.2 21.4L4.4 21.5L13.3 12.6V12.4V12.2L4.4 3.3L4.2 2.6Z" fill="#00D2FF" />
      <path d="M16.3 15.6L13.3 12.6V12.4V12.2L16.3 9.2L16.4 9.3L20 11.3C21 11.9 21 12.8 20 13.4L16.4 15.5L16.3 15.6Z" fill="#FFBD00" />
      <path d="M16.4 15.5L13.3 12.4L4.2 21.4C4.6 21.8 5.2 21.8 5.9 21.4L16.4 15.5Z" fill="#FF3A44" />
      <path d="M16.4 9.3L5.9 3.4C5.2 3 4.6 3 4.2 3.4L13.3 12.4L16.4 9.3Z" fill="#00E676" />
    </svg>
  );
}

export function BankBrandBadge({ badge, color }: { badge: string; color: string }) {
  if (badge === 'slice') {
    return (
      <span className="text-[11px] font-extrabold tracking-tight text-[#7C3AED]">
        slice
      </span>
    );
  }
  if (badge === 'Jio') {
    return (
      <span className="w-6 h-6 rounded-full bg-[#0A47A9] text-white text-[9.5px] font-extrabold flex items-center justify-center shrink-0">
        Jio
      </span>
    );
  }
  if (badge === 'Wallet') {
    return (
      <span className="w-6 h-6 rounded-full bg-[#00B9F1] text-white text-[10px] font-extrabold flex items-center justify-center shrink-0">
        ₹
      </span>
    );
  }
  return (
    <span
      className="px-1.5 py-0.5 rounded text-[9px] font-bold text-white shrink-0"
      style={{ backgroundColor: color }}
    >
      {badge}
    </span>
  );
}
