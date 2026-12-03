/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type {
  BankOrWalletAccount,
  Contact,
  NotificationItem,
  PendingBill,
  Transaction,
} from './types';
import { HomeScreen } from './components/HomeScreen';
import { BalanceHistoryScreen } from './components/BalanceHistoryScreen';
import { QrScannerScreen } from './components/QrScannerScreen';
import { PaymentFlowModal, type PaymentIntent } from './components/PaymentFlowModal';
import { WalletModal } from './components/WalletModal';
import { GoldPortfolioModal } from './components/GoldPortfolioModal';
import { PaytmSplashScreen } from './components/PaytmIcons';
import {
  AllBillsModal,
  BankSelfTransferModal,
  CashbackOfferModal,
  ChatThreadModal,
  CreditProductModal,
  NotificationsModal,
  PayContactsModal,
  ProfileQrModal,
  TransactionEditorModal,
  TransactionReceiptModal,
  UtilityBillModal,
  type UtilityServiceId,
} from './components/FeatureModals';

interface PublicAppState {
  user: {
    name: string;
    phone: string;
    upiId: string;
    kycVerified: boolean;
    postpaidActive: boolean;
    postpaidLimit: number;
    postpaidUsed: number;
    cashbackEarned: number;
    exclusiveOfferClaimed: boolean;
  };
  accounts: BankOrWalletAccount[];
  gold: {
    coins: number;
    grams: number;
    pricePerGram: number;
  };
  pendingBills: PendingBill[];
  contacts: Contact[];
  transactions: Transaction[];
  notifications: NotificationItem[];
}

export default function App() {
  const [appState, setAppState] = useState<PublicAppState | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [loadingSkeleton, setLoadingSkeleton] = useState(true);
  const [activeScreen, setActiveScreen] = useState<'home' | 'history'>('home');

  // Modals & Interactive Flows
  const [scannerOpen, setScannerOpen] = useState(false);
  const [paymentIntent, setPaymentIntent] = useState<PaymentIntent | null>(null);
  const [walletOpen, setWalletOpen] = useState(false);
  const [goldOpen, setGoldOpen] = useState(false);
  const [contactsOpen, setContactsOpen] = useState(false);
  const [chatThreadContact, setChatThreadContact] = useState<{
    name: string;
    upiId: string;
    initials: string;
    avatarBg: string;
    avatarText: string;
  } | null>(null);
  const [bankSelfOpen, setBankSelfOpen] = useState(false);
  const [allBillsOpen, setAllBillsOpen] = useState(false);
  const [utilityService, setUtilityService] = useState<UtilityServiceId | null>(null);
  const [cashbackOpen, setCashbackOpen] = useState(false);
  const [creditMode, setCreditMode] = useState<'postpaid' | 'loan' | null>(null);
  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingTxn, setEditingTxn] = useState<Transaction | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const splashTimer = setTimeout(() => {
      if (active) setShowSplash(false);
    }, 900);

    async function load() {
      try {
        const res = await fetch('/api/bootstrap');
        if (res.ok) {
          const data = (await res.json()) as PublicAppState;
          if (active) {
            setAppState(data);
          }
        }
      } finally {
        setTimeout(() => {
          if (active) setLoadingSkeleton(false);
        }, 1150);
      }
    }
    load();
    return () => {
      active = false;
      clearTimeout(splashTimer);
    };
  }, []);

  const applyServerState = (next: unknown) => {
    if (next && typeof next === 'object') {
      setAppState(next as PublicAppState);
    }
  };

  const handleMarkNotificationsRead = async () => {
    try {
      const res = await fetch('/api/notifications/read-all', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.state) {
        applyServerState(data.state);
      }
    } catch {
      // Ignore network hiccup
    }
  };

  if (!appState) {
    return (
      <div className="min-h-screen bg-[#E9EEF5] flex justify-center">
        <PaytmSplashScreen />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#E9EEF5] text-[#0D1B2A] flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-[#F4F7FC] relative overflow-x-hidden shadow-[0_0_45px_rgba(0,46,110,0.09)]">
        <AnimatePresence>{showSplash && <PaytmSplashScreen />}</AnimatePresence>

        <HomeScreen
          loadingSkeleton={loadingSkeleton}
          user={appState.user}
          accounts={appState.accounts}
          pendingBills={appState.pendingBills}
          notifications={appState.notifications}
          onOpenProfile={() => setProfileOpen(true)}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onOpenSearchContacts={() => setContactsOpen(true)}
          onOpenScanner={() => setScannerOpen(true)}
          onOpenBankSelf={() => setBankSelfOpen(true)}
          onOpenBalanceHistory={() => setActiveScreen('history')}
          onOpenWallet={() => setWalletOpen(true)}
          onOpenGold={() => setGoldOpen(true)}
          onOpenUtility={(id) => setUtilityService(id)}
          onOpenAllBills={() => setAllBillsOpen(true)}
          onPayElectricityBill={(bill) =>
            setPaymentIntent({
              recipientName: bill.billerName,
              recipientUpi: 'electricity@bharatbillpay',
              defaultAmount: bill.amount,
              lockAmount: true,
              category: 'Bill Payment',
              note: 'Electricity Bill Payment',
              billId: bill.id,
            })
          }
          onOpenExclusiveOffer={() => setCashbackOpen(true)}
          onOpenCreditProduct={(mode) => setCreditMode(mode)}
        />

        <AnimatePresence>
          {activeScreen === 'history' && (
            <motion.div
              key="history-screen"
              className="fixed inset-0 z-30 flex justify-center pointer-events-none"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 310 }}
            >
              <div className="w-full max-w-[430px] h-full bg-[#F4F7FC] overflow-y-auto pointer-events-auto shadow-2xl">
                <BalanceHistoryScreen
                  showBackButton={true}
                  accounts={appState.accounts}
                  gold={appState.gold}
                  transactions={appState.transactions}
                  onBack={() => setActiveScreen('home')}
                  onOpenWallet={() => setWalletOpen(true)}
                  onOpenGold={() => setGoldOpen(true)}
                  onSelectTransaction={(txn) => setSelectedTxn(txn)}
                  onAddTransaction={() => {
                    setEditingTxn(null);
                    setEditorOpen(true);
                  }}
                  onStateUpdated={applyServerState}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Interactive Flows & Sheets */}
        <QrScannerScreen
          open={scannerOpen}
          onClose={() => setScannerOpen(false)}
          onOpenMyQr={() => {
            setScannerOpen(false);
            setProfileOpen(true);
          }}
          onOpenRecentPayments={() => {
            setScannerOpen(false);
            setContactsOpen(true);
          }}
          onOpenQuickContact={(contact) => {
            setScannerOpen(false);
            setChatThreadContact(contact);
          }}
          onScanComplete={(intent) => {
            setScannerOpen(false);
            setPaymentIntent(intent);
          }}
        />

        <PayContactsModal
          open={contactsOpen}
          contacts={appState.contacts}
          transactions={appState.transactions}
          onClose={() => setContactsOpen(false)}
          onSelectContact={(intent) => {
            setContactsOpen(false);
            setPaymentIntent(intent);
          }}
          onOpenChatThread={(contact) => {
            setContactsOpen(false);
            setChatThreadContact(contact);
          }}
        />

        <ChatThreadModal
          contact={chatThreadContact}
          transactions={appState.transactions}
          onClose={() => setChatThreadContact(null)}
          onPaySecurely={(intent) => {
            setChatThreadContact(null);
            setPaymentIntent(intent);
          }}
          onOpenReceipt={(txn) => setSelectedTxn(txn)}
        />

        <BankSelfTransferModal
          open={bankSelfOpen}
          accounts={appState.accounts}
          onClose={() => setBankSelfOpen(false)}
          onStartPayment={(intent) => {
            setBankSelfOpen(false);
            setPaymentIntent(intent);
          }}
        />

        <AllBillsModal
          open={allBillsOpen}
          onClose={() => setAllBillsOpen(false)}
          onSelectService={(id) => setUtilityService(id)}
        />

        <UtilityBillModal
          service={utilityService}
          onClose={() => setUtilityService(null)}
          onProceed={(intent) => {
            setUtilityService(null);
            setPaymentIntent(intent);
          }}
        />

        <PaymentFlowModal
          open={Boolean(paymentIntent)}
          intent={paymentIntent}
          accounts={appState.accounts}
          onClose={() => setPaymentIntent(null)}
          onSuccess={({ state }) => applyServerState(state)}
          onOpenWalletTopUp={() => {
            setPaymentIntent(null);
            setWalletOpen(true);
          }}
          onCheckBalanceFromSuccess={() => setActiveScreen('history')}
          onOpenScannerFromSuccess={() => setScannerOpen(true)}
          onOpenCashbackFromSuccess={() => setCashbackOpen(true)}
          onViewReceiptFromSuccess={(txn) => setSelectedTxn(txn)}
        />

        <WalletModal
          open={walletOpen}
          accounts={appState.accounts}
          onClose={() => setWalletOpen(false)}
          onWalletUpdated={applyServerState}
        />

        <GoldPortfolioModal
          open={goldOpen}
          gold={appState.gold}
          accounts={appState.accounts}
          onClose={() => setGoldOpen(false)}
          onUpdated={applyServerState}
        />

        <CashbackOfferModal
          open={cashbackOpen}
          claimed={appState.user.exclusiveOfferClaimed}
          onClose={() => setCashbackOpen(false)}
          onClaimed={applyServerState}
        />

        <CreditProductModal
          mode={creditMode}
          postpaidActive={appState.user.postpaidActive}
          onClose={() => setCreditMode(null)}
          onPostpaidActivated={applyServerState}
        />

        <TransactionReceiptModal
          transaction={selectedTxn}
          onClose={() => setSelectedTxn(null)}
          onPayAgain={(txn) =>
            setPaymentIntent({
              recipientName: txn.title,
              recipientUpi: txn.subtitle,
              defaultAmount: txn.amount,
              category: txn.category,
            })
          }
          onOpenViewHistory={(txn) =>
            setChatThreadContact({
              name: txn.title,
              upiId: txn.subtitle,
              initials: txn.initials,
              avatarBg: txn.avatarBg,
              avatarText: txn.avatarText,
            })
          }
          onEditClick={(txn) => {
            setEditingTxn(txn);
            setEditorOpen(true);
          }}
          onActivatePostpaid={() => {
            setSelectedTxn(null);
            setCreditMode('postpaid');
          }}
        />

        <TransactionEditorModal
          open={editorOpen}
          editingTxn={editingTxn}
          accounts={appState.accounts}
          onClose={() => {
            setEditorOpen(false);
            setEditingTxn(null);
          }}
          onSaved={(state, updatedTxn) => {
            applyServerState(state);
            if (selectedTxn && updatedTxn && selectedTxn.id === updatedTxn.id) {
              setSelectedTxn(updatedTxn);
            }
          }}
        />

        <ProfileQrModal
          open={profileOpen}
          user={appState.user}
          accounts={appState.accounts}
          onClose={() => setProfileOpen(false)}
          onOpenHistory={() => setActiveScreen('history')}
          onOpenCashback={() => setCashbackOpen(true)}
        />

        <NotificationsModal
          open={notificationsOpen}
          notifications={appState.notifications}
          onClose={() => setNotificationsOpen(false)}
          onMarkAllRead={handleMarkNotificationsRead}
        />
      </div>
    </div>
  );
}
