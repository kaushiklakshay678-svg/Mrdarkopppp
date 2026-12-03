import React from 'react';

// Soft Profile Avatar matching Screenshot_2026-12-03-06-26-18-40
export function PaytmCleanAvatar({ size = 40 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full bg-[#DCE6F3] flex items-end justify-center overflow-hidden shrink-0"
    >
      <svg viewBox="0 0 40 40" className="w-full h-full" aria-hidden="true">
        <circle cx="20" cy="14.5" r="5.8" fill="#8896A8" />
        <path d="M8.5 36.5C8.5 29.2 13.5 24.5 20 24.5C26.5 24.5 31.5 29.2 31.5 36.5" fill="#8896A8" />
      </svg>
    </div>
  );
}

// 4 Primary Quick Action White Icons (exact match to Screenshot_2026-12-03-06-51-56-09)
export function QuickScanQrIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.2 8.2V6.2C4.2 5.1 5.1 4.2 6.2 4.2H8.2" stroke="#FFFFFF" strokeWidth="1.55" strokeLinecap="round" />
      <path d="M15.8 4.2H17.8C18.9 4.2 19.8 5.1 19.8 6.2V8.2" stroke="#FFFFFF" strokeWidth="1.55" strokeLinecap="round" />
      <path d="M4.2 15.8V17.8C4.2 18.9 5.1 19.8 6.2 19.8H8.2" stroke="#FFFFFF" strokeWidth="1.55" strokeLinecap="round" />
      <path d="M15.8 19.8H17.8C18.9 19.8 19.8 18.9 19.8 17.8V15.8" stroke="#FFFFFF" strokeWidth="1.55" strokeLinecap="round" />
      <rect x="7.6" y="7.6" width="3.4" height="3.4" rx="0.8" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="13" y="7.6" width="3.4" height="3.4" rx="0.8" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="7.6" y="13" width="3.4" height="3.4" rx="0.8" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="13" y="13" width="3.4" height="3.4" rx="0.8" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

export function QuickPayAnyoneIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12.6 5.2H7.4C6.3 5.2 5.4 6.1 5.4 7.2V17.3C5.4 18.4 6.3 19.3 7.4 19.3H15.2C16.3 19.3 17.2 18.4 17.2 17.3V12.6"
        stroke="#FFFFFF"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path d="M3.5 8.7H5.7M3.5 12.2H5.7M3.5 15.7H5.7" stroke="#FFFFFF" strokeWidth="1.55" strokeLinecap="round" />
      <circle cx="11.3" cy="10.4" r="1.8" fill="#FFFFFF" />
      <path
        d="M8.3 15.9C8.55 14.15 9.75 13.3 11.3 13.3C12.85 13.3 14.05 14.15 14.3 15.9"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M17.2 10.6V4.3" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M14.8 6.6L17.2 4.2L19.6 6.6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function QuickToBankIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4.8L5.2 9.2H18.8L12 4.8Z" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M8.2 11.4V16M12 11.4V16M15.8 11.4V16" stroke="#FFFFFF" strokeWidth="1.65" strokeLinecap="round" />
      <path d="M6.2 17.3H17.8" stroke="#FFFFFF" strokeWidth="1.55" strokeLinecap="round" />
      <path d="M4.8 19.6H19.2" stroke="#FFFFFF" strokeWidth="1.65" strokeLinecap="round" />
    </svg>
  );
}

export function QuickBalanceHistoryIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="6" y="4.3" width="12" height="15.4" rx="2" stroke="#FFFFFF" strokeWidth="1.55" />
      <path d="M8.4 7.3H11.3M8.4 8.8H11.1" stroke="#FFFFFF" strokeWidth="1.25" strokeLinecap="round" />
      <path
        d="M9.4 7.3C10.5 7.3 10.8 8.9 9.5 9.6H8.4L10.7 11.6"
        stroke="#FFFFFF"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="13" y1="9.2" x2="15.7" y2="9.2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8.4" y1="13.5" x2="15.6" y2="13.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8.4" y1="16.3" x2="15.6" y2="16.3" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Loan EMI Payment Icon (Screenshot_2026-12-03-06-26-18-40)
export function LoanEmiLineIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="6" y="7" width="20" height="19" rx="3" fill="#EFF6FF" stroke="#002E6E" strokeWidth="1.6" />
      <path d="M6 12.5H26" stroke="#002E6E" strokeWidth="1.6" />
      <path d="M11 4.8V8.5M21 4.8V8.5" stroke="#002E6E" strokeWidth="1.8" strokeLinecap="round" />
      <text x="16" y="21.5" textAnchor="middle" fill="#002E6E" fontSize="8" fontWeight="800" fontFamily="sans-serif">
        EMI
      </text>
    </svg>
  );
}

// Travel & Tickets Line-Art Icons (matching Screenshot_2026-12-03-06-26-55-29)
export function TravelFlightLineIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <path d="M17 7V24" stroke="#002E6E" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5 18L17 14L29 18" stroke="#002E6E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.5 24.5L17 22.5L21.5 24.5" stroke="#0070D2" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="17" cy="14" r="2.6" fill="#BAE6FD" stroke="#002E6E" strokeWidth="1.5" />
    </svg>
  );
}

export function TravelBusLineIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <rect x="8" y="7" width="18" height="18" rx="3.5" fill="#EFF6FF" stroke="#002E6E" strokeWidth="1.6" />
      <rect x="10.5" y="10" width="13" height="6.5" rx="1.2" fill="#BAE6FD" stroke="#002E6E" strokeWidth="1.3" />
      <circle cx="11.5" cy="20.5" r="1.2" fill="#002E6E" />
      <circle cx="22.5" cy="20.5" r="1.2" fill="#002E6E" />
      <path d="M10.5 25V27.5M23.5 25V27.5" stroke="#002E6E" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function TravelTrainLineIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <rect x="9.5" y="6.5" width="15" height="17.5" rx="5" fill="#EFF6FF" stroke="#002E6E" strokeWidth="1.6" />
      <rect x="12" y="10" width="10" height="5.5" rx="1.5" fill="#BAE6FD" stroke="#002E6E" strokeWidth="1.3" />
      <circle cx="13" cy="19.5" r="1.2" fill="#002E6E" />
      <circle cx="21" cy="19.5" r="1.2" fill="#002E6E" />
      <path d="M12.5 24L9.5 28M21.5 24L24.5 28" stroke="#002E6E" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function TravelHotelLineIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <rect x="7" y="9" width="13" height="18" rx="2" fill="#EFF6FF" stroke="#002E6E" strokeWidth="1.6" />
      <path d="M10.5 13H12.5M14.5 13H16.5M10.5 17H12.5M14.5 17H16.5M12.5 27V22H14.5V27" stroke="#002E6E" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M23.5 14C21.3 14 19.5 15.8 19.5 18C19.5 21.2 23.5 25.5 23.5 25.5C23.5 25.5 27.5 21.2 27.5 18C27.5 15.8 25.7 14 23.5 14Z" fill="#0070D2" stroke="#002E6E" strokeWidth="1.3" />
      <circle cx="23.5" cy="18" r="1.5" fill="#FFFFFF" />
    </svg>
  );
}

// Gold & Silver Clean Line-Art Icons (matching Screenshot_2026-12-03-06-26-55-29)
export function SaveGoldDailyLineIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="6" y="8" width="18" height="17" rx="3" fill="#EFF6FF" stroke="#002E6E" strokeWidth="1.5" />
      <path d="M6 13H24M11 6V9M19 6V9" stroke="#002E6E" strokeWidth="1.5" strokeLinecap="round" />
      <text x="15" y="20.5" textAnchor="middle" fill="#002E6E" fontSize="6.8" fontWeight="800">SIP</text>
      <path d="M21 26L23 22H29L31 26H21Z" fill="#BAE6FD" stroke="#002E6E" strokeWidth="1.3" />
    </svg>
  );
}

export function SaveSilverDailyLineIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M7 22L18 11L23 14L12 25H7V22Z" fill="#E2E8F0" stroke="#002E6E" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M14 26L25 15L29 18L18 29H14V26Z" fill="#BAE6FD" stroke="#002E6E" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11 9L12 11.5L14.5 12.5L12 13.5L11 16L10 13.5L7.5 12.5L10 11.5L11 9Z" fill="#0070D2" />
    </svg>
  );
}

export function BuyGoldLineIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M7 26L10 20H18L21 26H7Z" fill="#BAE6FD" stroke="#002E6E" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M15 26L18 20H26L29 26H15Z" fill="#BAE6FD" stroke="#002E6E" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11 20L14 14H22L25 20H11Z" fill="#E0F2FE" stroke="#002E6E" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M18 7V10M12 9L14 11M24 9L22 11" stroke="#0070D2" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function GoldRoundUpLineIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M27 15A9.5 9.5 0 1 0 27.5 20" stroke="#002E6E" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M25 11.5L28 15.5L23.5 16" fill="#002E6E" />
      <rect x="12.5" y="13.5" width="11" height="9" rx="1.5" fill="#EFF6FF" stroke="#002E6E" strokeWidth="1.3" />
      <text x="18" y="20" textAnchor="middle" fill="#002E6E" fontSize="6" fontWeight="800">24K</text>
    </svg>
  );
}

// Financial Services Line-Art Icons (matching Screenshot_2026-12-03-06-26-55-29 & 06-26-57-50)
export function FinLoanLineIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M12.5 6.5L11 9.5H21L19.5 6.5C18 7.5 14 7.5 12.5 6.5Z" fill="#DBEAFE" stroke="#002E6E" strokeWidth="1.4" />
      <path d="M11 11.5C7.8 14.5 7 20 8.5 24C10 27 13.5 27.5 16 27.5C18.5 27.5 22 27 23.5 24C25 20 24.2 14.5 21 11.5H11Z" fill="#EFF6FF" stroke="#002E6E" strokeWidth="1.5" />
      <text x="16" y="22.5" textAnchor="middle" fill="#002E6E" fontSize="10" fontWeight="800">₹</text>
    </svg>
  );
}

export function FinSipLineIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="6" y="20" width="3.5" height="6" rx="0.8" stroke="#002E6E" strokeWidth="1.4" />
      <rect x="11.5" y="16.5" width="3.5" height="9.5" rx="0.8" stroke="#002E6E" strokeWidth="1.4" />
      <rect x="17" y="13.5" width="3.5" height="12.5" rx="0.8" stroke="#002E6E" strokeWidth="1.4" />
      <rect x="22.5" y="10.5" width="3.5" height="15.5" rx="0.8" fill="#BAE6FD" stroke="#002E6E" strokeWidth="1.4" />
      <path d="M6 15L14 10L18.5 11.5L25.5 6" stroke="#0070D2" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22.5 6H25.5V9" stroke="#0070D2" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FinCarLineIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M8 15L10.5 9.5C11 8.6 11.8 8 13 8H19C20.2 8 21 8.6 21.5 9.5L24 15" fill="#EFF6FF" stroke="#002E6E" strokeWidth="1.5" />
      <rect x="6" y="15" width="20" height="7.5" rx="2.5" fill="#DBEAFE" stroke="#002E6E" strokeWidth="1.5" />
      <circle cx="10" cy="18.8" r="1.3" fill="#002E6E" />
      <circle cx="22" cy="18.8" r="1.3" fill="#002E6E" />
      <path d="M8.5 22.5V25M23.5 22.5V25" stroke="#002E6E" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function FinBikeLineIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="8.5" cy="21" r="3.8" stroke="#002E6E" strokeWidth="1.5" fill="#EFF6FF" />
      <circle cx="23.5" cy="21" r="3.8" stroke="#002E6E" strokeWidth="1.5" fill="#EFF6FF" />
      <path d="M8.5 21L13.5 13.5H19L23.5 21M13.5 13.5L11.5 10.5H15M19 13.5L20.8 10H23" stroke="#002E6E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FinPostpaidLineIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="6" y="6.5" width="20" height="20" rx="3" fill="#EFF6FF" stroke="#002E6E" strokeWidth="1.5" />
      <path d="M6 12H26" stroke="#002E6E" strokeWidth="1.5" />
      <path d="M11 4.5V8M21 4.5V8" stroke="#002E6E" strokeWidth="1.7" strokeLinecap="round" />
      <text x="16" y="22.5" textAnchor="middle" fill="#0070D2" fontSize="9.5" fontWeight="800">₹</text>
    </svg>
  );
}

export function FinStocksLineIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 16C8 11 12 9.5 16 11.5C19 13 21 10 24 8.5L26 11L22.5 14V20H18V17L13.5 19.5V22H9.5V17.5L6 16Z" fill="#DBEAFE" stroke="#002E6E" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7 26H25" stroke="#0070D2" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function FinCardLineIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="4.5" y="8.5" width="23" height="15" rx="3" fill="#EFF6FF" stroke="#002E6E" strokeWidth="1.5" />
      <path d="M4.5 13H27.5" stroke="#002E6E" strokeWidth="2.4" />
      <line x1="8" y1="19" x2="14" y2="19" stroke="#0070D2" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function FinHealthLineIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 26.5C16 26.5 6.5 20.5 6.5 13C6.5 9.6 9.1 7 12.3 7C14.1 7 15.6 7.9 16 9.1C16.4 7.9 17.9 7 19.7 7C22.9 7 25.5 9.6 25.5 13C25.5 20.5 16 26.5 16 26.5Z"
        fill="#FEE2E2"
        stroke="#DC2626"
        strokeWidth="1.6"
      />
      <path d="M9.5 15.5H13L14.8 12.5L17 18.5L18.8 15.5H22.5" stroke="#DC2626" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Free Tools Custom Rich Card Artwork (matching Screenshot_2026-12-03-06-26-57-50 EXACTLY)
export function CreditScoreGaugeSvg({ score = 820 }: { score?: number }) {
  return (
    <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
      <svg width="92" height="92" viewBox="0 0 92 92" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="scoreRing" x1="10" y1="70" x2="82" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="35%" stopColor="#FACC15" />
            <stop offset="65%" stopColor="#84CC16" />
            <stop offset="100%" stopColor="#16A34A" />
          </linearGradient>
        </defs>
        <circle cx="46" cy="50" r="34" stroke="url(#scoreRing)" strokeWidth="8.5" strokeDasharray="165 220" strokeDashoffset="-26" strokeLinecap="round" transform="rotate(132 46 50)" />
        <circle cx="46" cy="50" r="24" fill="#FFFFFF" fillOpacity="0.65" />
        <path d="M46 50L60 35" stroke="#003B95" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="46" cy="50" r="5" fill="#003B95" />
      </svg>
      <span className="absolute top-1.5 right-0 px-2 py-0.5 rounded bg-[#22C55E] text-white text-[11px] font-extrabold tabular-nums shadow-xs">
        {score}
      </span>
    </div>
  );
}

export function GoldVaultArtwork() {
  return (
    <svg width="96" height="90" viewBox="0 0 96 90" fill="none" aria-hidden="true" className="mx-auto">
      {/* Floating Coins */}
      <circle cx="24" cy="18" r="8" fill="#FDE047" stroke="#EAB308" strokeWidth="1.5" />
      <text x="24" y="21" textAnchor="middle" fill="#A16207" fontSize="9" fontWeight="800">₹</text>
      <circle cx="52" cy="34" r="10.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.6" />
      <text x="52" y="38" textAnchor="middle" fill="#854D0E" fontSize="11" fontWeight="800">₹</text>
      {/* Safe / Vault Box */}
      <rect x="20" y="48" width="52" height="38" rx="6" fill="#FACC15" />
      <rect x="27" y="54" width="38" height="26" rx="4" fill="#B45309" />
      {/* Gold bars inside vault */}
      <path d="M31 76L34 69H42L45 76H31Z" fill="#FEF08A" />
      <path d="M41 76L44 69H52L55 76H41Z" fill="#FDE047" />
      <path d="M36 69L39 62H47L50 69H36Z" fill="#FEF9C3" />
      {/* Open door right */}
      <path d="M68 48L82 44V82L68 86V48Z" fill="#EAB308" />
      <circle cx="75" cy="66" r="2.2" fill="#FEF08A" />
    </svg>
  );
}

export function SpendStackSvg() {
  return (
    <div className="w-full space-y-1.5 relative pt-1">
      <div className="flex items-center justify-between px-2 py-1 rounded-md bg-white/75 text-[9.5px] mx-1">
        <span className="text-[#0284C7]">🚗</span>
        <span className="font-bold text-slate-600 tabular-nums">₹4600</span>
      </div>
      <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white shadow-md scale-[1.06] border border-slate-100 text-[10.5px]">
        <span>🍔</span>
        <span className="font-extrabold text-[#003B95] tabular-nums">₹10,200</span>
      </div>
      <div className="flex items-center justify-between px-2 py-1 rounded-md bg-white/75 text-[9.5px] mx-1">
        <span className="text-[#0284C7]">🛍</span>
        <span className="font-bold text-slate-600 tabular-nums">₹9569</span>
      </div>
      <div className="flex items-center justify-between px-2 py-0.5 rounded-md bg-white/55 text-[9px] mx-2">
        <span className="text-emerald-600">✈</span>
        <span className="font-semibold text-slate-500 tabular-nums">₹5628</span>
      </div>
    </div>
  );
}

// Promoted Brand Icons
export function PromotedHsbcIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="4" y="9" width="24" height="14" rx="2.5" fill="#FFFFFF" stroke="#E2E8F0" />
      <path d="M16 10L22 16L16 22L10 16L16 10Z" fill="#DB0011" />
      <path d="M16 10L19.5 16L16 22L12.5 16L16 10Z" fill="#FFFFFF" />
    </svg>
  );
}

export function PromotedFlipkartMinutesIcon() {
  return (
    <div className="w-9 h-9 rounded-xl bg-[#FFE500] flex items-center justify-center shadow-2xs">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2L5 13H11.5L10.5 22L19 10.5H12.5L13 2Z" fill="#003E9C" />
      </svg>
    </div>
  );
}

export function PromotedTermPlanIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 4L6 8V16C6 22 10.2 26.6 16 28.5C21.8 26.6 26 22 26 16V8L16 4Z" fill="#9D174D" />
      <path d="M12 16L15 19L20.5 13" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PromotedStarHealthIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="12" fill="#EFF6FF" stroke="#BAE6FD" />
      <path
        d="M16 7.5L18.3 13.1L24.3 13.6L19.7 17.5L21.1 23.4L16 20.2L10.9 23.4L12.3 17.5L7.7 13.6L13.7 13.1L16 7.5Z"
        fill="#0284C7"
      />
    </svg>
  );
}

export function PaytmWalletColorIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="22" height="16" rx="4" fill="#002E6E" />
      <path d="M3 10C3 7.8 4.8 6 7 6H21C23.2 6 25 7.8 25 10V11H3V10Z" fill="#00B9F1" />
      <rect x="16.5" y="12.5" width="8.5" height="5" rx="2.5" fill="#E0F2FE" />
      <circle cx="19" cy="15" r="1.2" fill="#002E6E" />
    </svg>
  );
}
