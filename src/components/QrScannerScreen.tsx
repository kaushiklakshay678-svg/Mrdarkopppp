import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Flashlight,
  Image as ImageIcon,
  QrCode,
  SearchCheck,
  X,
} from 'lucide-react';
import type { PaymentIntent } from './PaymentFlowModal';
import { PaytmUpiFooter } from './PaytmIcons';

interface QrScannerScreenProps {
  open: boolean;
  onClose: () => void;
  onOpenMyQr: () => void;
  onOpenRecentPayments: () => void;
  onOpenQuickContact: (contact: {
    name: string;
    upiId: string;
    initials: string;
    avatarBg: string;
    avatarText: string;
  }) => void;
  onScanComplete: (intent: PaymentIntent) => void;
}

const PRESET_MERCHANTS = [
  {
    name: 'Chai Point Express',
    upi: 'chaipoint@paytm',
    amount: 85,
    tag: 'Verified Merchant',
  },
  {
    name: 'Metro Fresh Mart',
    upi: 'metrofresh@paytm',
    amount: 340,
    tag: 'Grocery Store',
  },
  {
    name: 'Ramesh Chand Meena So Ranglal',
    upi: '9829011445@nyes',
    amount: 1,
    tag: 'Recent Contact',
  },
];

export function QrScannerScreen({
  open,
  onClose,
  onOpenMyQr,
  onOpenRecentPayments,
  onOpenQuickContact,
  onScanComplete,
}: QrScannerScreenProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [torchOn, setTorchOn] = useState(false);
  const [zoom2x, setZoom2x] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    let stream: MediaStream | null = null;
    let active = true;

    async function initCamera() {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
          });
          if (active && videoRef.current) {
            videoRef.current.srcObject = stream;
            setCameraActive(true);
          }
        }
      } catch {
        setCameraActive(false);
      }
    }

    initCamera();

    return () => {
      active = false;
      setCameraActive(false);
      setGalleryOpen(false);
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-[#E9EEF5]/95 flex justify-center"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 320 }}
        >
          <div className="w-full max-w-[430px] h-full bg-[#070B12] text-white flex flex-col justify-between relative shadow-2xl overflow-hidden">
            {/* Viewfinder Camera / Ambient Backdrop */}
            <div className="relative flex-1 flex flex-col justify-between overflow-hidden rounded-b-[32px]">
              {cameraActive ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-300 ${
                    zoom2x ? 'scale-150' : 'scale-100'
                  } ${torchOn ? 'brightness-125' : 'brightness-90'}`}
                />
              ) : (
                <div
                  className={`absolute inset-0 transition-all duration-300 ${
                    torchOn
                      ? 'bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.22),#0A111D_72%)]'
                      : 'bg-[radial-gradient(circle_at_50%_45%,rgba(14,165,233,0.12),#070B12_75%)]'
                  }`}
                />
              )}

              {/* Subtle Blue/Cyan Vignette Edge Glow matching 00:21 & 01:44 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-b-[32px] shadow-[inset_-14px_-16px_38px_rgba(0,185,241,0.38),inset_12px_0_28px_rgba(0,112,210,0.2)]"
              />

              {/* Top Bar */}
              <div className="relative z-10 px-4 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-10 h-10 -ml-1 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
                  aria-label="Back"
                >
                  <ArrowLeft className="w-6 h-6 text-white" />
                </button>
                <h2 className="text-[24px] font-extrabold text-white tracking-tight mt-2">
                  Scan any QR code
                </h2>
              </div>

              {/* Center subtle scan target */}
              <div
                onClick={() => setGalleryOpen(true)}
                className="relative z-10 flex-1 flex items-center justify-center cursor-pointer"
                title="Tap to scan a QR code"
              >
                <div className="w-56 h-56 rounded-3xl border border-white/10 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute top-3 left-3 right-3 h-0.5 bg-gradient-to-r from-transparent via-[#00B9F1] to-transparent shadow-[0_0_12px_#00B9F1] animate-scan-beam" />
                  {!cameraActive && <QrCode className="w-14 h-14 text-white/15" />}
                </div>
              </div>

              {/* 4 Controls Row: My QR | Gallery | Torch | 1x Zoom (matching 00:21 & 01:44) */}
              <div className="relative z-10 grid grid-cols-4 gap-2 px-6 pb-5 pt-2 text-center">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenMyQr();
                  }}
                  className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
                >
                  <span className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-xs flex items-center justify-center">
                    <QrCode className="w-5 h-5 text-white" />
                  </span>
                  <span className="text-[11px] font-semibold text-white/90">My QR</span>
                </button>

                <button
                  type="button"
                  onClick={() => setGalleryOpen(true)}
                  className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
                >
                  <span className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-xs flex items-center justify-center">
                    <ImageIcon className="w-5 h-5 text-white" />
                  </span>
                  <span className="text-[11px] font-semibold text-white/90">Gallery</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTorchOn((t) => !t)}
                  className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
                >
                  <span
                    className={`w-11 h-11 rounded-full backdrop-blur-xs flex items-center justify-center transition-colors ${
                      torchOn ? 'bg-[#00B9F1] text-[#002E6E]' : 'bg-white/10 text-white'
                    }`}
                  >
                    <Flashlight className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-semibold text-white/90">Torch</span>
                </button>

                <button
                  type="button"
                  onClick={() => setZoom2x((z) => !z)}
                  className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
                >
                  <span className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-xs flex items-center justify-center text-xs font-extrabold">
                    {zoom2x ? '2x' : '1x'}
                  </span>
                  <span className="text-[11px] font-semibold text-white/90">Zoom</span>
                </button>
              </div>
            </div>

            {/* Bottom Tray: Enter Mobile Number to Pay + Quick Avatars + UPI Footer (01:44) */}
            <div className="bg-[#0B0F17] px-4 pt-3 pb-2 space-y-2">
              <div className="h-12 rounded-full bg-[#1C2330] border border-white/10 pl-4 pr-1.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenRecentPayments();
                  }}
                  className="flex-1 text-left text-[13.5px] font-semibold text-white/85 cursor-pointer truncate"
                >
                  Enter Mobile Number to Pay
                </button>
                <div className="flex items-center -space-x-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenQuickContact({
                        name: 'Ramesh Chand Meena So Ranglal',
                        upiId: '9829011445@nyes',
                        initials: 'RR',
                        avatarBg: '#EDE7FE',
                        avatarText: '#4F378B',
                      });
                    }}
                    className="w-9 h-9 rounded-full bg-[#EDE7FE] text-[#4F378B] text-xs font-extrabold flex items-center justify-center border-2 border-[#1C2330] cursor-pointer"
                  >
                    RR
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenQuickContact({
                        name: 'Koni Gamno',
                        upiId: 'koni.gamno@ybl',
                        initials: 'K',
                        avatarBg: '#DFF3FF',
                        avatarText: '#004B87',
                      });
                    }}
                    className="w-9 h-9 rounded-full bg-[#475569] text-white text-xs font-extrabold flex items-center justify-center border-2 border-[#1C2330] cursor-pointer"
                  >
                    K
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-2xl bg-gradient-to-r from-[#58411D] via-[#4A2F2C] to-[#3B1F2E] border border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer active:scale-[0.99] transition-transform"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-[#002E6E] border border-[#38BDF8]/60 flex items-center justify-center shrink-0">
                    <QrCode className="w-4 h-4 text-[#7DD3FC]" />
                  </span>
                  <span className="text-[12.5px] font-bold text-white truncate">
                    Add Scanner Shortcut Pay Faster!
                  </span>
                </div>
                <span className="text-white/80 text-base font-bold shrink-0">›</span>
              </button>

              <div className="text-white/70">
                <PaytmUpiFooter />
              </div>
            </div>

            {/* Gallery / Demo QR Picker Modal */}
            <AnimatePresence>
              {galleryOpen && (
                <motion.div
                  className="absolute inset-0 z-20 bg-black/65 backdrop-blur-xs flex items-end"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setGalleryOpen(false)}
                >
                  <motion.div
                    className="w-full bg-white text-[#0D1B2A] rounded-t-3xl p-5 space-y-3"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-[#0D1B2A] flex items-center gap-2">
                        <SearchCheck className="w-4 h-4 text-[#0070D2]" /> Select QR from Gallery
                      </span>
                      <button
                        type="button"
                        onClick={() => setGalleryOpen(false)}
                        className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {PRESET_MERCHANTS.map((m) => (
                        <button
                          key={m.upi}
                          type="button"
                          onClick={() =>
                            onScanComplete({
                              recipientName: m.name,
                              recipientUpi: m.upi,
                              defaultAmount: m.amount,
                              category: 'Money Transfer',
                            })
                          }
                          className="w-full flex items-center justify-between p-3 rounded-2xl bg-[#F4F7FC] hover:bg-[#EAF4FF] text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-[#002E6E] text-white flex items-center justify-center shrink-0">
                              <QrCode className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#0D1B2A] truncate">{m.name}</p>
                              <p className="text-[11px] text-[#5A6B82] truncate">
                                {m.upi} · {m.tag}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-[#002E6E] bg-white px-3 py-1.5 rounded-full shadow-2xs shrink-0">
                            Scan ₹{m.amount}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
