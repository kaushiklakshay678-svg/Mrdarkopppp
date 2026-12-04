import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { AppDatabase, Transaction } from './src/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'paytm-db.json');

function createInitialDb(): AppDatabase {
  return {
    user: {
      name: 'Dev Sahaneeya',
      phone: '+91 98765 43210',
      upiId: 'dev.sahaneeya@ptyes',
      kycVerified: true,
      postpaidActive: false,
      postpaidLimit: 100000,
      postpaidUsed: 0,
      cashbackEarned: 500,
      exclusiveOfferClaimed: false,
      upiPin: 'ANY',
    },
    accounts: [
      {
        id: 'acc_slice',
        name: 'Slice Small Finance Bank Ltd',
        shortName: 'Slice Sma...',
        accountLabel: 'Saving A/c: 0732',
        last4: '0732',
        type: 'bank',
        brandColor: '#7C3AED',
        brandBadge: 'slice',
        balance: 18450.75,
        active: true,
        isPrimary: true,
        upiId: 'dev.sahaneeya@ptyes',
      },
      {
        id: 'acc_jio',
        name: 'Jio Payments Bank',
        shortName: 'Jio Paym...',
        accountLabel: 'Saving A/c: 5934',
        last4: '5934',
        type: 'bank',
        brandColor: '#0A47A9',
        brandBadge: 'Jio',
        balance: 9240.5,
        active: true,
        upiId: 'dev.sahaneeya@jio',
      },
      {
        id: 'acc_wallet',
        name: 'Paytm Wallet',
        shortName: 'Paytm Wallet',
        accountLabel: 'KYC Verified · Instant Pay',
        last4: '4321',
        type: 'wallet',
        brandColor: '#00B9F1',
        brandBadge: 'Wallet',
        balance: 500,
        active: true,
      },
      {
        id: 'acc_upilite',
        name: 'UPI Lite',
        shortName: 'UPI Lite',
        accountLabel: 'PIN-less up to ₹500',
        last4: 'LITE',
        type: 'upi_lite',
        brandColor: '#002E6E',
        brandBadge: 'LITE',
        balance: 200,
        active: false,
      },
    ],
    gold: {
      coins: 43,
      grams: 2.15,
      pricePerGram: 7845,
    },
    pendingBills: [
      {
        id: 'bill_elec_1',
        billerName: 'Electricity - 2192990893',
        consumerNumber: '2192990893',
        category: 'Electricity Bill',
        amount: 1167,
        dueDate: 'Due 05 Dec 2026',
        paid: false,
      },
    ],
    contacts: [
      {
        id: 'c1',
        name: 'Ramesh Chand Meena So Ranglal',
        phone: '+91 98290 11445',
        upiId: '9829011445@nyes',
        initials: 'RR',
        avatarBg: '#EDE7FE',
        avatarText: '#4F378B',
        verifiedName: 'RAMESH CHAND MEENA SO RANGLAL',
        recentAmount: 1,
      },
      {
        id: 'c2',
        name: 'Prittam Kumar',
        phone: '+91 99104 77836',
        upiId: '9910477836@nyes',
        initials: 'PK',
        avatarBg: '#FFE5E5',
        avatarText: '#9E2A2B',
        verifiedName: 'PRITTAM KUMAR',
        recentAmount: 1,
      },
      {
        id: 'c3',
        name: 'Mohd Azam',
        phone: '+91 98114 22190',
        upiId: 'mohd.azam@okicici',
        initials: 'MA',
        avatarBg: '#E3F8EC',
        avatarText: '#146C43',
        verifiedName: 'MOHD AZAM',
        recentAmount: 206.3,
      },
      {
        id: 'c4',
        name: 'Koni Gamno',
        phone: '+91 97112 44509',
        upiId: 'koni.gamno@ybl',
        initials: 'KG',
        avatarBg: '#DFF3FF',
        avatarText: '#004B87',
        verifiedName: 'KONI GAMNO',
        recentAmount: 30000,
      },
      {
        id: 'c5',
        name: 'Sangeet Kumar',
        phone: '+91 98110 33921',
        upiId: 'sangeet.k@okaxis',
        initials: 'SK',
        avatarBg: '#E3F8EC',
        avatarText: '#146C43',
        verifiedName: 'SANGEET KUMAR',
        recentAmount: 150,
      },
      {
        id: 'c6',
        name: 'Chai Point Express',
        phone: '+91 80456 90123',
        upiId: 'chaipoint@paytm',
        initials: 'CP',
        avatarBg: '#FFF3D6',
        avatarText: '#8D5800',
        verifiedName: 'CHAI POINT RETAIL PVT LTD',
        recentAmount: 85,
      },
    ],
    transactions: [
      {
        id: 'txn_1001',
        title: 'Ramesh Chand Meena So Ranglal',
        subtitle: '******1445@nyes',
        initials: 'RR',
        avatarBg: '#EDE7FE',
        avatarText: '#4F378B',
        amount: 1,
        direction: 'debit',
        status: 'success',
        category: 'Money Transfer',
        sourceAccountId: 'acc_slice',
        sourceLabel: 'Slice Small Finance Bank Ltd - 0732',
        sourceType: 'bank',
        senderName: 'Dev Sahaneeya',
        senderUpiId: 'dev.sahaneeya@ptyes',
        upiRefId: '320504335755',
        timestamp: '2026-12-02T19:12:00+05:30',
        displayTime: 'Today, 07:12 PM',
        monthGroup: 'December 2026',
        completionSeconds: '3.03',
      },
      {
        id: 'txn_1002',
        title: 'Prittam Kumar',
        subtitle: '******7836@nyes',
        initials: 'PK',
        avatarBg: '#FFE5E5',
        avatarText: '#9E2A2B',
        amount: 1,
        direction: 'debit',
        status: 'failed',
        category: 'Money Transfer',
        sourceAccountId: 'acc_jio',
        sourceLabel: 'Jio Payments Bank - 5934',
        sourceType: 'bank',
        senderName: 'Dev Sahaneeya',
        senderUpiId: 'dev.sahaneeya@ptyes',
        upiRefId: '320504295335',
        timestamp: '2026-12-02T19:12:00+05:30',
        displayTime: 'Today, 07:12 PM',
        monthGroup: 'December 2026',
        note: "Prittam Kumar can't receive more payments right now",
      },
      {
        id: 'txn_1003',
        title: 'Prittam Kumar',
        subtitle: '******7836@nyes',
        initials: 'PK',
        avatarBg: '#FFE5E5',
        avatarText: '#9E2A2B',
        amount: 1,
        direction: 'debit',
        status: 'success',
        category: 'Money Transfer',
        sourceAccountId: 'acc_slice',
        sourceLabel: 'Slice Small Finance Bank Ltd - 0732',
        sourceType: 'bank',
        senderName: 'Dev Sahaneeya',
        senderUpiId: 'dev.sahaneeya@ptyes',
        upiRefId: '619299974895',
        timestamp: '2026-12-01T20:19:00+05:30',
        displayTime: 'Yesterday, 08:19 PM',
        monthGroup: 'December 2026',
        completionSeconds: '2.41',
      },
      {
        id: 'txn_1004',
        title: 'Mohd Azam',
        subtitle: 'mohd.azam@okicici',
        initials: 'MA',
        avatarBg: '#E3F8EC',
        avatarText: '#146C43',
        amount: 1,
        direction: 'debit',
        status: 'failed',
        category: 'Money Transfer',
        sourceAccountId: 'acc_slice',
        sourceLabel: 'Slice Small Finance Bank Ltd - 0732',
        sourceType: 'bank',
        senderName: 'Dev Sahaneeya',
        senderUpiId: 'dev.sahaneeya@ptyes',
        upiRefId: '619299911204',
        timestamp: '2026-12-01T08:44:00.000Z',
        displayTime: 'Yesterday, 08:44 AM',
        monthGroup: 'December 2026',
      },
      {
        id: 'txn_1005',
        title: 'Koni Gamno',
        subtitle: 'koni.gamno@ybl',
        initials: 'KG',
        avatarBg: '#DFF3FF',
        avatarText: '#004B87',
        amount: 30000,
        direction: 'debit',
        status: 'failed',
        category: 'Money Transfer',
        sourceAccountId: 'acc_slice',
        sourceLabel: 'Slice Small Finance Bank Ltd - 0732',
        sourceType: 'bank',
        senderName: 'Dev Sahaneeya',
        senderUpiId: 'dev.sahaneeya@ptyes',
        upiRefId: '619299900118',
        timestamp: '2026-12-01T08:42:00.000Z',
        displayTime: 'Yesterday, 08:42 AM',
        monthGroup: 'December 2026',
      },
      {
        id: 'txn_1006',
        title: 'Ramesh Chand Meena So Ranglal',
        subtitle: '******1445@nyes',
        initials: 'RR',
        avatarBg: '#EDE7FE',
        avatarText: '#4F378B',
        amount: 1,
        direction: 'debit',
        status: 'success',
        category: 'Money Transfer',
        sourceAccountId: 'acc_slice',
        sourceLabel: 'Slice Small Finance Bank Ltd - 0732',
        sourceType: 'bank',
        senderName: 'Dev Sahaneeya',
        senderUpiId: 'dev.sahaneeya@ptyes',
        upiRefId: '320257150614',
        timestamp: '2026-11-29T14:55:00.000Z',
        displayTime: '29 Nov, 02:55 PM',
        monthGroup: 'November 2026',
      },
      {
        id: 'txn_1007',
        title: 'Mohd Azam',
        subtitle: 'mohd.azam@okicici',
        initials: 'MA',
        avatarBg: '#E3F8EC',
        avatarText: '#146C43',
        amount: 206.3,
        direction: 'debit',
        status: 'success',
        category: 'Shopping',
        sourceAccountId: 'acc_slice',
        sourceLabel: 'Slice Small Finance Bank Ltd - 0732',
        sourceType: 'bank',
        senderName: 'Dev Sahaneeya',
        senderUpiId: 'dev.sahaneeya@ptyes',
        upiRefId: '320257104822',
        timestamp: '2026-11-27T21:06:00.000Z',
        displayTime: '27 Nov, 09:06 PM',
        monthGroup: 'November 2026',
      },
      {
        id: 'txn_1008',
        title: 'Prittam Kumar',
        subtitle: '******7836@nyes',
        initials: 'PK',
        avatarBg: '#FFE5E5',
        avatarText: '#9E2A2B',
        amount: 68,
        direction: 'debit',
        status: 'success',
        category: 'Money Transfer',
        sourceAccountId: 'acc_slice',
        sourceLabel: 'Slice Small Finance Bank Ltd - 0732',
        sourceType: 'bank',
        senderName: 'Dev Sahaneeya',
        senderUpiId: 'dev.sahaneeya@ptyes',
        upiRefId: '320256804901',
        timestamp: '2026-11-26T16:24:00.000Z',
        displayTime: '26 Nov, 04:24 PM',
        monthGroup: 'November 2026',
      },
      {
        id: 'txn_1009',
        title: 'Sangeet Kumar',
        subtitle: 'sangeet.k@okaxis',
        initials: 'SK',
        avatarBg: '#E3F8EC',
        avatarText: '#146C43',
        amount: 150,
        direction: 'debit',
        status: 'success',
        category: 'Money Transfer',
        sourceAccountId: 'acc_wallet',
        sourceLabel: 'Paytm Wallet',
        sourceType: 'wallet',
        senderName: 'Dev Sahaneeya',
        senderUpiId: 'dev.sahaneeya@ptyes',
        upiRefId: '320256109223',
        timestamp: '2026-11-26T14:11:00.000Z',
        displayTime: '26 Nov, 02:11 PM',
        monthGroup: 'November 2026',
      },
    ],
    notifications: [
      {
        id: 'n1',
        title: 'Electricity Bill Reminder',
        message: 'Consumer 2192990893 bill of ₹1,167 is due on 05 Dec 2026.',
        time: '12m ago',
        read: false,
      },
      {
        id: 'n2',
        title: 'Exclusive Offer Unlocked',
        message: 'Claim instant cashback directly to your Paytm Wallet.',
        time: '2h ago',
        read: false,
      },
    ],
  };
}

function readDb(): AppDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial = createInitialDb();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw) as AppDatabase;
  } catch {
    const initial = createInitialDb();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
}

function writeDb(db: AppDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

function makeInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (!parts[0]) return 'PY';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function pickAvatarPalette(seed: string): { bg: string; text: string } {
  const palettes = [
    { bg: '#EDE7FE', text: '#4F378B' },
    { bg: '#DFF3FF', text: '#004B87' },
    { bg: '#E3F8EC', text: '#146C43' },
    { bg: '#FFF3D6', text: '#8D5800' },
    { bg: '#FFE5E5', text: '#9E2A2B' },
  ];
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % palettes.length;
  }
  return palettes[Math.abs(hash) % palettes.length];
}

function formatNowTime(): string {
  const now = new Date();
  const timeStr = now
    .toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
    .toUpperCase();
  return `Today, ${timeStr}`;
}

function isAnyValidPin(pin?: string): boolean {
  return Boolean(pin && /^\d{4,6}$/.test(pin.trim()));
}

function sanitizePublicDb(db: AppDatabase) {
  return {
    user: {
      name: db.user.name,
      phone: db.user.phone,
      upiId: db.user.upiId,
      kycVerified: db.user.kycVerified,
      postpaidActive: db.user.postpaidActive,
      postpaidLimit: db.user.postpaidLimit,
      postpaidUsed: db.user.postpaidUsed,
      cashbackEarned: db.user.cashbackEarned,
      exclusiveOfferClaimed: db.user.exclusiveOfferClaimed,
    },
    accounts: db.accounts.map((a) => ({
      ...a,
      balance: a.type === 'bank' ? undefined : a.balance,
    })),
    gold: db.gold,
    pendingBills: db.pendingBills,
    contacts: db.contacts,
    transactions: db.transactions,
    notifications: db.notifications,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/bootstrap', (_req, res) => {
    const db = readDb();
    res.json(sanitizePublicDb(db));
  });

  // Accepts ANY 4-digit (or 4-6 digit) UPI PIN
  app.post('/api/accounts/verify-pin', (req, res) => {
    const { accountId, pin } = req.body as { accountId?: string; pin?: string };
    const db = readDb();
    if (!isAnyValidPin(pin)) {
      res.status(401).json({ error: 'Enter a valid 4-digit UPI PIN.' });
      return;
    }
    const account = db.accounts.find((a) => a.id === accountId);
    if (!account) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }
    res.json({
      accountId: account.id,
      balance: account.balance,
      verifiedAt: new Date().toISOString(),
    });
  });

  app.post('/api/accounts/activate-lite', (req, res) => {
    const { sourceBankId, pin, topUpAmount } = req.body as {
      sourceBankId?: string;
      pin?: string;
      topUpAmount?: number;
    };
    const db = readDb();
    if (!isAnyValidPin(pin)) {
      res.status(401).json({ error: 'Enter a valid 4-digit UPI PIN.' });
      return;
    }
    const lite = db.accounts.find((a) => a.id === 'acc_upilite');
    const bank = db.accounts.find((a) => a.id === (sourceBankId || 'acc_slice'));
    if (!lite || !bank) {
      res.status(404).json({ error: 'Account not found' });
      return;
    }
    const amount = Number(topUpAmount || 200);
    if (amount <= 0 || amount > 2000) {
      res.status(400).json({ error: 'UPI Lite top-up must be between ₹1 and ₹2,000.' });
      return;
    }
    if (bank.balance < amount) {
      res.status(400).json({ error: 'Insufficient balance in selected bank account.' });
      return;
    }
    bank.balance = Number((bank.balance - amount).toFixed(2));
    lite.active = true;
    lite.balance = Number((lite.balance + amount).toFixed(2));

    const txn: Transaction = {
      id: `txn_${Date.now()}`,
      title: 'UPI Lite Top-up',
      subtitle: `From ${bank.shortName} **${bank.last4}`,
      initials: 'UL',
      avatarBg: '#DFF3FF',
      avatarText: '#002E6E',
      amount,
      direction: 'debit',
      status: 'success',
      category: 'Wallet Top-up',
      sourceAccountId: bank.id,
      sourceLabel: bank.name,
      sourceType: 'bank',
      senderName: db.user.name,
      senderUpiId: db.user.upiId,
      upiRefId: `${Math.floor(100000000000 + Math.random() * 899999999999)}`,
      timestamp: new Date().toISOString(),
      displayTime: formatNowTime(),
      monthGroup: 'December 2026',
      note: 'UPI Lite activation & load',
    };
    db.transactions.unshift(txn);
    writeDb(db);
    res.json({ state: sanitizePublicDb(db), liteBalance: lite.balance, transaction: txn });
  });

  app.post('/api/wallet/add-money', (req, res) => {
    const { amount, sourceAccountId, pin } = req.body as {
      amount?: number;
      sourceAccountId?: string;
      pin?: string;
    };
    const db = readDb();
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0 || numericAmount > 50000) {
      res.status(400).json({ error: 'Enter a valid amount between ₹1 and ₹50,000.' });
      return;
    }
    if (!isAnyValidPin(pin)) {
      res.status(401).json({ error: 'Enter a valid 4-digit UPI PIN.' });
      return;
    }
    const source = db.accounts.find((a) => a.id === (sourceAccountId || 'acc_slice') && a.type === 'bank');
    const wallet = db.accounts.find((a) => a.id === 'acc_wallet');
    if (!source || !wallet) {
      res.status(404).json({ error: 'Wallet or bank account not found.' });
      return;
    }
    if (source.balance < numericAmount) {
      res.status(400).json({ error: 'Insufficient balance in selected bank account.' });
      return;
    }

    source.balance = Number((source.balance - numericAmount).toFixed(2));
    wallet.balance = Number((wallet.balance + numericAmount).toFixed(2));

    const txn: Transaction = {
      id: `txn_${Date.now()}`,
      title: 'Added to Paytm Wallet',
      subtitle: `From ${source.name}`,
      initials: 'PW',
      avatarBg: '#DFF3FF',
      avatarText: '#004B87',
      amount: numericAmount,
      direction: 'credit',
      status: 'success',
      category: 'Wallet Top-up',
      sourceAccountId: source.id,
      sourceLabel: source.name,
      sourceType: 'bank',
      senderName: db.user.name,
      senderUpiId: db.user.upiId,
      upiRefId: `${Math.floor(100000000000 + Math.random() * 899999999999)}`,
      timestamp: new Date().toISOString(),
      displayTime: formatNowTime(),
      monthGroup: 'December 2026',
      note: 'Wallet top-up',
    };
    db.transactions.unshift(txn);
    writeDb(db);
    res.json({
      state: sanitizePublicDb(db),
      walletBalance: wallet.balance,
      transaction: txn,
    });
  });

  app.post('/api/pay', (req, res) => {
    const {
      recipientName,
      recipientUpi,
      amount,
      sourceAccountId,
      pin,
      category,
      note,
      billId,
      simulateFail,
    } = req.body as {
      recipientName?: string;
      recipientUpi?: string;
      amount?: number;
      sourceAccountId?: string;
      pin?: string;
      category?: Transaction['category'];
      note?: string;
      billId?: string;
      simulateFail?: boolean;
    };

    const db = readDb();
    const numericAmount = Number(amount);
    if (!recipientName || !numericAmount || numericAmount <= 0 || numericAmount > 100000) {
      res.status(400).json({ error: 'Enter a valid recipient and amount.' });
      return;
    }

    const account = db.accounts.find((a) => a.id === sourceAccountId);
    if (!account) {
      res.status(404).json({ error: 'Payment method not found.' });
      return;
    }

    if (account.type === 'bank' && !isAnyValidPin(pin)) {
      res.status(401).json({ error: 'Enter a valid 4-digit UPI PIN.' });
      return;
    }

    if (account.type === 'upi_lite' && !account.active) {
      res.status(400).json({ error: 'Activate UPI Lite before paying with it.' });
      return;
    }

    if (account.type === 'upi_lite' && numericAmount > 500) {
      res.status(400).json({ error: 'UPI Lite supports payments up to ₹500 per transaction.' });
      return;
    }

    const palette = pickAvatarPalette(recipientName);
    const completionSeconds = (1.6 + Math.random() * 1.6).toFixed(2);

    if (simulateFail || account.balance < numericAmount) {
      const failedTxn: Transaction = {
        id: `txn_${Date.now()}`,
        title: recipientName,
        subtitle: recipientUpi || 'upi@paytm',
        initials: makeInitials(recipientName),
        avatarBg: palette.bg,
        avatarText: palette.text,
        amount: numericAmount,
        direction: 'debit',
        status: 'failed',
        category: category || 'Money Transfer',
        sourceAccountId: account.id,
        sourceLabel: account.type === 'bank' ? `${account.name} - ${account.last4}` : account.name,
        sourceType: account.type,
        senderName: db.user.name,
        senderUpiId: db.user.upiId,
        upiRefId: `${Math.floor(100000000000 + Math.random() * 899999999999)}`,
        timestamp: new Date().toISOString(),
        displayTime: formatNowTime(),
        monthGroup: 'December 2026',
        note: simulateFail
          ? `${recipientName} can't receive more payments right now`
          : `Insufficient balance in ${account.name}`,
      };
      db.transactions.unshift(failedTxn);
      writeDb(db);
      res.status(400).json({
        error: failedTxn.note,
        transaction: failedTxn,
        state: sanitizePublicDb(db),
      });
      return;
    }

    account.balance = Number((account.balance - numericAmount).toFixed(2));

    if (billId) {
      const bill = db.pendingBills.find((b) => b.id === billId);
      if (bill) {
        bill.paid = true;
      }
    }

    if (recipientUpi === 'self-wallet') {
      const wallet = db.accounts.find((a) => a.id === 'acc_wallet');
      if (wallet) {
        wallet.balance = Number((wallet.balance + numericAmount).toFixed(2));
      }
    }

    const txn: Transaction = {
      id: `txn_${Date.now()}`,
      title: recipientName,
      subtitle: recipientUpi || 'Verified UPI Merchant',
      initials: makeInitials(recipientName),
      avatarBg: palette.bg,
      avatarText: palette.text,
      amount: numericAmount,
      direction: 'debit',
      status: 'success',
      category: category || 'Money Transfer',
      sourceAccountId: account.id,
      sourceLabel: account.type === 'bank' ? `${account.name} - ${account.last4}` : account.name,
      sourceType: account.type,
      senderName: db.user.name,
      senderUpiId: db.user.upiId,
      upiRefId: `${Math.floor(100000000000 + Math.random() * 899999999999)}`,
      timestamp: new Date().toISOString(),
      displayTime: formatNowTime(),
      monthGroup: 'December 2026',
      note: note || undefined,
      completionSeconds,
    };
    db.transactions.unshift(txn);

    let cashbackWon = 0;
    if (numericAmount >= 50) {
      cashbackWon = Math.min(25, Math.max(2, Math.floor(numericAmount * 0.02)));
      const wallet = db.accounts.find((a) => a.id === 'acc_wallet');
      if (wallet) {
        wallet.balance = Number((wallet.balance + cashbackWon).toFixed(2));
      }
      db.user.cashbackEarned = Number((db.user.cashbackEarned + cashbackWon).toFixed(2));
    }

    writeDb(db);
    res.json({
      transaction: txn,
      cashbackWon,
      updatedSourceBalance: account.balance,
      state: sanitizePublicDb(db),
    });
  });

  // Add custom transaction (User can add Name, UPI ID, Amount, Category, Status)
  app.post('/api/transactions', (req, res) => {
    const {
      title,
      subtitle,
      amount,
      direction,
      status,
      category,
      senderName,
      senderUpiId,
      sourceAccountId,
      note,
    } = req.body as {
      title?: string;
      subtitle?: string;
      amount?: number;
      direction?: 'debit' | 'credit';
      status?: 'success' | 'failed';
      category?: Transaction['category'];
      senderName?: string;
      senderUpiId?: string;
      sourceAccountId?: string;
      note?: string;
    };

    const db = readDb();
    const numericAmount = Number(amount);
    if (!title?.trim() || !numericAmount || numericAmount <= 0) {
      res.status(400).json({ error: 'Name and a valid amount are required.' });
      return;
    }

    const account = db.accounts.find((a) => a.id === (sourceAccountId || 'acc_slice')) || db.accounts[0];
    const palette = pickAvatarPalette(title);
    const txn: Transaction = {
      id: `txn_${Date.now()}`,
      title: title.trim(),
      subtitle: (subtitle || '').trim() || 'custom@paytm',
      initials: makeInitials(title),
      avatarBg: palette.bg,
      avatarText: palette.text,
      amount: numericAmount,
      direction: direction || 'debit',
      status: status || 'success',
      category: category || 'Money Transfer',
      sourceAccountId: account.id,
      sourceLabel: account.type === 'bank' ? `${account.name} - ${account.last4}` : account.name,
      sourceType: account.type,
      senderName: (senderName || '').trim() || db.user.name,
      senderUpiId: (senderUpiId || '').trim() || db.user.upiId,
      upiRefId: `${Math.floor(100000000000 + Math.random() * 899999999999)}`,
      timestamp: new Date().toISOString(),
      displayTime: formatNowTime(),
      monthGroup: 'December 2026',
      note: note?.trim() || undefined,
      completionSeconds: '2.18',
    };

    if (txn.status === 'success') {
      if (txn.direction === 'debit') {
        account.balance = Math.max(0, Number((account.balance - numericAmount).toFixed(2)));
      } else {
        account.balance = Number((account.balance + numericAmount).toFixed(2));
      }
    }

    db.transactions.unshift(txn);
    writeDb(db);
    res.json({ transaction: txn, state: sanitizePublicDb(db) });
  });

  // Edit existing transaction (Name, UPI ID, Amount, Sender Name, Category, Status)
  app.patch('/api/transactions/:id', (req, res) => {
    const { id } = req.params;
    const { title, subtitle, amount, senderName, senderUpiId, category, status, note } = req.body as {
      title?: string;
      subtitle?: string;
      amount?: number;
      senderName?: string;
      senderUpiId?: string;
      category?: Transaction['category'];
      status?: 'success' | 'failed';
      note?: string;
    };

    const db = readDb();
    const txn = db.transactions.find((t) => t.id === id);
    if (!txn) {
      res.status(404).json({ error: 'Transaction not found.' });
      return;
    }

    if (title !== undefined && title.trim()) {
      txn.title = title.trim();
      txn.initials = makeInitials(txn.title);
    }
    if (subtitle !== undefined && subtitle.trim()) {
      txn.subtitle = subtitle.trim();
    }
    if (amount !== undefined && Number(amount) > 0) {
      txn.amount = Number(amount);
    }
    if (senderName !== undefined && senderName.trim()) {
      txn.senderName = senderName.trim();
    }
    if (senderUpiId !== undefined && senderUpiId.trim()) {
      txn.senderUpiId = senderUpiId.trim();
    }
    if (category !== undefined) {
      txn.category = category;
    }
    if (status !== undefined) {
      txn.status = status;
    }
    if (note !== undefined) {
      txn.note = note.trim() || undefined;
    }

    writeDb(db);
    res.json({ transaction: txn, state: sanitizePublicDb(db) });
  });

  app.delete('/api/transactions/:id', (req, res) => {
    const { id } = req.params;
    const db = readDb();
    db.transactions = db.transactions.filter((t) => t.id !== id);
    writeDb(db);
    res.json({ state: sanitizePublicDb(db) });
  });

  app.post('/api/gold/trade', (req, res) => {
    const { action, amount, sourceAccountId, pin } = req.body as {
      action?: 'buy' | 'sell';
      amount?: number;
      sourceAccountId?: string;
      pin?: string;
    };
    const db = readDb();
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount < 10) {
      res.status(400).json({ error: 'Minimum Digital Gold order is ₹10.' });
      return;
    }

    const account = db.accounts.find((a) => a.id === (sourceAccountId || 'acc_wallet'));
    if (!account) {
      res.status(404).json({ error: 'Account not found.' });
      return;
    }
    if (action === 'buy' && account.type === 'bank' && !isAnyValidPin(pin)) {
      res.status(401).json({ error: 'Enter a valid 4-digit UPI PIN.' });
      return;
    }

    const gramsDelta = Number((numericAmount / db.gold.pricePerGram).toFixed(4));
    const coinsDelta = Math.max(1, Math.round(numericAmount / 100));

    if (action === 'sell') {
      if (db.gold.grams < gramsDelta) {
        res.status(400).json({ error: 'Insufficient gold holdings to sell.' });
        return;
      }
      db.gold.grams = Number((db.gold.grams - gramsDelta).toFixed(4));
      db.gold.coins = Math.max(0, db.gold.coins - coinsDelta);
      const wallet = db.accounts.find((a) => a.id === 'acc_wallet');
      if (wallet) {
        wallet.balance = Number((wallet.balance + numericAmount).toFixed(2));
      }
      const txn: Transaction = {
        id: `txn_${Date.now()}`,
        title: 'Paytm Digital Gold Sale',
        subtitle: `Sold ${gramsDelta}g 24K Gold`,
        initials: 'AU',
        avatarBg: '#FFF3D6',
        avatarText: '#8D5800',
        amount: numericAmount,
        direction: 'credit',
        status: 'success',
        category: 'Gold',
        sourceAccountId: 'acc_wallet',
        sourceLabel: 'Paytm Wallet',
        sourceType: 'wallet',
        senderName: db.user.name,
        senderUpiId: db.user.upiId,
        upiRefId: `GOLD${Math.floor(10000000 + Math.random() * 89999999)}`,
        timestamp: new Date().toISOString(),
        displayTime: formatNowTime(),
        monthGroup: 'December 2026',
        note: 'Credited to Paytm Wallet',
      };
      db.transactions.unshift(txn);
      writeDb(db);
      res.json({ transaction: txn, state: sanitizePublicDb(db) });
      return;
    }

    if (account.balance < numericAmount) {
      res.status(400).json({ error: `Insufficient balance in ${account.name}.` });
      return;
    }

    account.balance = Number((account.balance - numericAmount).toFixed(2));
    db.gold.grams = Number((db.gold.grams + gramsDelta).toFixed(4));
    db.gold.coins += coinsDelta;

    const txn: Transaction = {
      id: `txn_${Date.now()}`,
      title: 'Paytm Digital Gold',
      subtitle: `Bought ${gramsDelta}g · +${coinsDelta} Coins`,
      initials: 'AU',
      avatarBg: '#FFF3D6',
      avatarText: '#8D5800',
      amount: numericAmount,
      direction: 'debit',
      status: 'success',
      category: 'Gold',
      sourceAccountId: account.id,
      sourceLabel: account.type === 'bank' ? `${account.name} - ${account.last4}` : account.name,
      sourceType: account.type,
      senderName: db.user.name,
      senderUpiId: db.user.upiId,
      upiRefId: `GOLD${Math.floor(10000000 + Math.random() * 89999999)}`,
      timestamp: new Date().toISOString(),
      displayTime: formatNowTime(),
      monthGroup: 'December 2026',
      note: '24K 99.9% Pure Gold Vault',
    };
    db.transactions.unshift(txn);
    writeDb(db);
    res.json({ transaction: txn, state: sanitizePublicDb(db) });
  });

  app.post('/api/cashback/claim', (_req, res) => {
    const db = readDb();
    if (db.user.exclusiveOfferClaimed) {
      res.status(400).json({ error: 'Exclusive cashback offer already claimed.' });
      return;
    }
    const reward = 51;
    db.user.exclusiveOfferClaimed = true;
    db.user.cashbackEarned = Number((db.user.cashbackEarned + reward).toFixed(2));
    const wallet = db.accounts.find((a) => a.id === 'acc_wallet');
    if (wallet) {
      wallet.balance = Number((wallet.balance + reward).toFixed(2));
    }
    const txn: Transaction = {
      id: `txn_${Date.now()}`,
      title: 'Exclusive Cashback Claimed',
      subtitle: 'Credited to Paytm Wallet',
      initials: 'CB',
      avatarBg: '#E3F8EC',
      avatarText: '#146C43',
      amount: reward,
      direction: 'credit',
      status: 'success',
      category: 'Cashback',
      sourceAccountId: 'acc_wallet',
      sourceLabel: 'Paytm Wallet',
      sourceType: 'wallet',
      senderName: db.user.name,
      senderUpiId: db.user.upiId,
      upiRefId: `CBK${Math.floor(100000000 + Math.random() * 899999999)}`,
      timestamp: new Date().toISOString(),
      displayTime: formatNowTime(),
      monthGroup: 'December 2026',
      note: 'Exclusive Offer Scratch Reward',
    };
    db.transactions.unshift(txn);
    writeDb(db);
    res.json({ reward, transaction: txn, state: sanitizePublicDb(db) });
  });

  app.post('/api/postpaid/activate', (_req, res) => {
    const db = readDb();
    db.user.postpaidActive = true;
    writeDb(db);
    res.json({ state: sanitizePublicDb(db) });
  });

  app.post('/api/notifications/read-all', (_req, res) => {
    const db = readDb();
    db.notifications = db.notifications.map((n) => ({ ...n, read: true }));
    writeDb(db);
    res.json({ state: sanitizePublicDb(db) });
  });

  app.get('/api/statement', (_req, res) => {
    const db = readDb();
    const header = 'Date,Title,UPI ID,Category,Direction,Amount(INR),Status,Source,UPI Ref ID\n';
    const rows = db.transactions
      .map(
        (t) =>
          `"${t.displayTime}","${t.title.replace(/"/g, '""')}","${t.subtitle}","${t.category}","${t.direction}","${t.amount}","${t.status}","${t.sourceLabel}","${t.upiRefId}"`
      )
      .join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="paytm-statement-dec-2026.csv"');
    res.send(header + rows);
  });

  app.get('/api/download-source', (_req, res) => {
    const zipPath = path.join(__dirname, 'public', 'paytm-app-source.zip');
    if (!fs.existsSync(zipPath)) {
      res.status(404).json({ error: 'Source archive is not generated yet.' });
      return;
    }
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="paytm-app-source.zip"');
    res.sendFile(zipPath);
  });

  app.get('/api/download-apk', (_req, res) => {
    const apkPath = path.join(__dirname, 'public', 'Paytm.apk');
    if (!fs.existsSync(apkPath)) {
      res.status(404).json({ error: 'APK is not built yet.' });
      return;
    }
    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    res.setHeader('Content-Disposition', 'attachment; filename="Paytm.apk"');
    res.sendFile(apkPath);
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Paytm full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
