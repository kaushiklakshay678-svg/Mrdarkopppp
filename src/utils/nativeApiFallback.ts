import type { AppDatabase, Transaction } from '../types';

const STORAGE_KEY = 'paytm_native_apk_db_v1';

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
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AppDatabase;
  } catch {
    // ignore storage errors
  }
  const initial = createInitialDb();
  writeDb(initial);
  return initial;
}

function writeDb(db: AppDatabase): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // ignore quota errors
  }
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

function isAnyValidPin(pin?: string): boolean {
  return Boolean(pin && /^\d{4,6}$/.test(pin.trim()));
}

function formatNowTime(): string {
  const timeStr = new Date()
    .toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
    .toUpperCase();
  return `Today, ${timeStr}`;
}

function makeInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (!parts[0]) return 'PY';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function pickAvatarPalette(seed: string) {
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

function jsonResp(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

async function handleNativeApi(path: string, init?: RequestInit): Promise<Response> {
  const method = (init?.method || 'GET').toUpperCase();
  let body: Record<string, unknown> = {};
  if (typeof init?.body === 'string' && init.body) {
    try {
      body = JSON.parse(init.body) as Record<string, unknown>;
    } catch {
      body = {};
    }
  }
  const db = readDb();

  if (path === '/api/bootstrap' && method === 'GET') {
    return jsonResp(sanitizePublicDb(db));
  }

  if (path === '/api/accounts/verify-pin' && method === 'POST') {
    if (!isAnyValidPin(body.pin as string)) {
      return jsonResp({ error: 'Enter a valid 4-digit UPI PIN.' }, 401);
    }
    const account = db.accounts.find((a) => a.id === body.accountId);
    if (!account) return jsonResp({ error: 'Account not found' }, 404);
    return jsonResp({ accountId: account.id, balance: account.balance, verifiedAt: new Date().toISOString() });
  }

  if (path === '/api/accounts/activate-lite' && method === 'POST') {
    if (!isAnyValidPin(body.pin as string)) return jsonResp({ error: 'Enter a valid 4-digit UPI PIN.' }, 401);
    const lite = db.accounts.find((a) => a.id === 'acc_upilite');
    const bank = db.accounts.find((a) => a.id === ((body.sourceBankId as string) || 'acc_slice'));
    if (!lite || !bank) return jsonResp({ error: 'Account not found' }, 404);
    const amount = Number(body.topUpAmount || 200);
    if (bank.balance < amount) return jsonResp({ error: 'Insufficient balance in selected bank account.' }, 400);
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
    };
    db.transactions.unshift(txn);
    writeDb(db);
    return jsonResp({ state: sanitizePublicDb(db), liteBalance: lite.balance, transaction: txn });
  }

  if (path === '/api/wallet/add-money' && method === 'POST') {
    const amount = Number(body.amount);
    if (!amount || amount <= 0 || amount > 50000) return jsonResp({ error: 'Enter a valid amount between ₹1 and ₹50,000.' }, 400);
    if (!isAnyValidPin(body.pin as string)) return jsonResp({ error: 'Enter a valid 4-digit UPI PIN.' }, 401);
    const source = db.accounts.find((a) => a.id === ((body.sourceAccountId as string) || 'acc_slice') && a.type === 'bank');
    const wallet = db.accounts.find((a) => a.id === 'acc_wallet');
    if (!source || !wallet) return jsonResp({ error: 'Wallet or bank account not found.' }, 404);
    if (source.balance < amount) return jsonResp({ error: 'Insufficient balance in selected bank account.' }, 400);
    source.balance = Number((source.balance - amount).toFixed(2));
    wallet.balance = Number((wallet.balance + amount).toFixed(2));
    const txn: Transaction = {
      id: `txn_${Date.now()}`,
      title: 'Added to Paytm Wallet',
      subtitle: `From ${source.name}`,
      initials: 'PW',
      avatarBg: '#DFF3FF',
      avatarText: '#004B87',
      amount,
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
    };
    db.transactions.unshift(txn);
    writeDb(db);
    return jsonResp({ state: sanitizePublicDb(db), walletBalance: wallet.balance, transaction: txn });
  }

  if (path === '/api/pay' && method === 'POST') {
    const recipientName = String(body.recipientName || '');
    const recipientUpi = String(body.recipientUpi || 'upi@paytm');
    const numericAmount = Number(body.amount);
    if (!recipientName || !numericAmount || numericAmount <= 0 || numericAmount > 100000) {
      return jsonResp({ error: 'Enter a valid recipient and amount.' }, 400);
    }
    const account = db.accounts.find((a) => a.id === body.sourceAccountId);
    if (!account) return jsonResp({ error: 'Payment method not found.' }, 404);
    if (account.type === 'bank' && !isAnyValidPin(body.pin as string)) {
      return jsonResp({ error: 'Enter a valid 4-digit UPI PIN.' }, 401);
    }
    const palette = pickAvatarPalette(recipientName);
    if (body.simulateFail || account.balance < numericAmount) {
      const failedTxn: Transaction = {
        id: `txn_${Date.now()}`,
        title: recipientName,
        subtitle: recipientUpi,
        initials: makeInitials(recipientName),
        avatarBg: palette.bg,
        avatarText: palette.text,
        amount: numericAmount,
        direction: 'debit',
        status: 'failed',
        category: (body.category as Transaction['category']) || 'Money Transfer',
        sourceAccountId: account.id,
        sourceLabel: account.type === 'bank' ? `${account.name} - ${account.last4}` : account.name,
        sourceType: account.type,
        senderName: db.user.name,
        senderUpiId: db.user.upiId,
        upiRefId: `${Math.floor(100000000000 + Math.random() * 899999999999)}`,
        timestamp: new Date().toISOString(),
        displayTime: formatNowTime(),
        monthGroup: 'December 2026',
        note: body.simulateFail ? `${recipientName} can't receive more payments right now` : `Insufficient balance in ${account.name}`,
      };
      db.transactions.unshift(failedTxn);
      writeDb(db);
      return jsonResp({ error: failedTxn.note, transaction: failedTxn, state: sanitizePublicDb(db) }, 400);
    }
    account.balance = Number((account.balance - numericAmount).toFixed(2));
    if (body.billId) {
      const bill = db.pendingBills.find((b) => b.id === body.billId);
      if (bill) bill.paid = true;
    }
    if (recipientUpi === 'self-wallet') {
      const wallet = db.accounts.find((a) => a.id === 'acc_wallet');
      if (wallet) wallet.balance = Number((wallet.balance + numericAmount).toFixed(2));
    }
    const txn: Transaction = {
      id: `txn_${Date.now()}`,
      title: recipientName,
      subtitle: recipientUpi,
      initials: makeInitials(recipientName),
      avatarBg: palette.bg,
      avatarText: palette.text,
      amount: numericAmount,
      direction: 'debit',
      status: 'success',
      category: (body.category as Transaction['category']) || 'Money Transfer',
      sourceAccountId: account.id,
      sourceLabel: account.type === 'bank' ? `${account.name} - ${account.last4}` : account.name,
      sourceType: account.type,
      senderName: db.user.name,
      senderUpiId: db.user.upiId,
      upiRefId: `${Math.floor(100000000000 + Math.random() * 899999999999)}`,
      timestamp: new Date().toISOString(),
      displayTime: formatNowTime(),
      monthGroup: 'December 2026',
      note: (body.note as string) || undefined,
      completionSeconds: (1.6 + Math.random() * 1.6).toFixed(2),
    };
    db.transactions.unshift(txn);
    let cashbackWon = 0;
    if (numericAmount >= 50) {
      cashbackWon = Math.min(25, Math.max(2, Math.floor(numericAmount * 0.02)));
      const wallet = db.accounts.find((a) => a.id === 'acc_wallet');
      if (wallet) wallet.balance = Number((wallet.balance + cashbackWon).toFixed(2));
      db.user.cashbackEarned = Number((db.user.cashbackEarned + cashbackWon).toFixed(2));
    }
    writeDb(db);
    return jsonResp({ transaction: txn, cashbackWon, updatedSourceBalance: account.balance, state: sanitizePublicDb(db) });
  }

  if (path === '/api/transactions' && method === 'POST') {
    const title = String(body.title || '').trim();
    const numericAmount = Number(body.amount);
    if (!title || !numericAmount || numericAmount <= 0) return jsonResp({ error: 'Name and a valid amount are required.' }, 400);
    const account = db.accounts.find((a) => a.id === (body.sourceAccountId || 'acc_slice')) || db.accounts[0];
    const palette = pickAvatarPalette(title);
    const txn: Transaction = {
      id: `txn_${Date.now()}`,
      title,
      subtitle: String(body.subtitle || '').trim() || 'custom@paytm',
      initials: makeInitials(title),
      avatarBg: palette.bg,
      avatarText: palette.text,
      amount: numericAmount,
      direction: (body.direction as 'debit' | 'credit') || 'debit',
      status: (body.status as 'success' | 'failed') || 'success',
      category: (body.category as Transaction['category']) || 'Money Transfer',
      sourceAccountId: account.id,
      sourceLabel: account.type === 'bank' ? `${account.name} - ${account.last4}` : account.name,
      sourceType: account.type,
      senderName: String(body.senderName || '').trim() || db.user.name,
      senderUpiId: String(body.senderUpiId || '').trim() || db.user.upiId,
      upiRefId: `${Math.floor(100000000000 + Math.random() * 899999999999)}`,
      timestamp: new Date().toISOString(),
      displayTime: formatNowTime(),
      monthGroup: 'December 2026',
      note: String(body.note || '').trim() || undefined,
      completionSeconds: '2.18',
    };
    db.transactions.unshift(txn);
    writeDb(db);
    return jsonResp({ transaction: txn, state: sanitizePublicDb(db) });
  }

  if (path.startsWith('/api/transactions/') && method === 'PATCH') {
    const id = path.replace('/api/transactions/', '');
    const txn = db.transactions.find((t) => t.id === id);
    if (!txn) return jsonResp({ error: 'Transaction not found.' }, 404);
    if (typeof body.title === 'string' && body.title.trim()) {
      txn.title = body.title.trim();
      txn.initials = makeInitials(txn.title);
    }
    if (typeof body.subtitle === 'string' && body.subtitle.trim()) txn.subtitle = body.subtitle.trim();
    if (body.amount !== undefined && Number(body.amount) > 0) txn.amount = Number(body.amount);
    if (typeof body.senderName === 'string' && body.senderName.trim()) txn.senderName = body.senderName.trim();
    if (typeof body.senderUpiId === 'string' && body.senderUpiId.trim()) txn.senderUpiId = body.senderUpiId.trim();
    if (body.category) txn.category = body.category as Transaction['category'];
    if (body.status) txn.status = body.status as 'success' | 'failed';
    writeDb(db);
    return jsonResp({ transaction: txn, state: sanitizePublicDb(db) });
  }

  if (path.startsWith('/api/transactions/') && method === 'DELETE') {
    const id = path.replace('/api/transactions/', '');
    db.transactions = db.transactions.filter((t) => t.id !== id);
    writeDb(db);
    return jsonResp({ state: sanitizePublicDb(db) });
  }

  if (path === '/api/gold/trade' && method === 'POST') {
    const numericAmount = Number(body.amount);
    if (!numericAmount || numericAmount < 10) return jsonResp({ error: 'Minimum Digital Gold order is ₹10.' }, 400);
    const account = db.accounts.find((a) => a.id === ((body.sourceAccountId as string) || 'acc_wallet'));
    if (!account) return jsonResp({ error: 'Account not found.' }, 404);
    if (body.action === 'buy' && account.type === 'bank' && !isAnyValidPin(body.pin as string)) {
      return jsonResp({ error: 'Enter a valid 4-digit UPI PIN.' }, 401);
    }
    const gramsDelta = Number((numericAmount / db.gold.pricePerGram).toFixed(4));
    const coinsDelta = Math.max(1, Math.round(numericAmount / 100));
    if (body.action === 'sell') {
      if (db.gold.grams < gramsDelta) return jsonResp({ error: 'Insufficient gold holdings to sell.' }, 400);
      db.gold.grams = Number((db.gold.grams - gramsDelta).toFixed(4));
      db.gold.coins = Math.max(0, db.gold.coins - coinsDelta);
      const wallet = db.accounts.find((a) => a.id === 'acc_wallet');
      if (wallet) wallet.balance = Number((wallet.balance + numericAmount).toFixed(2));
    } else {
      if (account.balance < numericAmount) return jsonResp({ error: `Insufficient balance in ${account.name}.` }, 400);
      account.balance = Number((account.balance - numericAmount).toFixed(2));
      db.gold.grams = Number((db.gold.grams + gramsDelta).toFixed(4));
      db.gold.coins += coinsDelta;
    }
    const txn: Transaction = {
      id: `txn_${Date.now()}`,
      title: body.action === 'sell' ? 'Paytm Digital Gold Sale' : 'Paytm Digital Gold',
      subtitle: body.action === 'sell' ? `Sold ${gramsDelta}g 24K Gold` : `Bought ${gramsDelta}g · +${coinsDelta} Coins`,
      initials: 'AU',
      avatarBg: '#FFF3D6',
      avatarText: '#8D5800',
      amount: numericAmount,
      direction: body.action === 'sell' ? 'credit' : 'debit',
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
    };
    db.transactions.unshift(txn);
    writeDb(db);
    return jsonResp({ transaction: txn, state: sanitizePublicDb(db) });
  }

  if (path === '/api/cashback/claim' && method === 'POST') {
    if (db.user.exclusiveOfferClaimed) return jsonResp({ error: 'Exclusive cashback offer already claimed.' }, 400);
    const reward = 51;
    db.user.exclusiveOfferClaimed = true;
    db.user.cashbackEarned = Number((db.user.cashbackEarned + reward).toFixed(2));
    const wallet = db.accounts.find((a) => a.id === 'acc_wallet');
    if (wallet) wallet.balance = Number((wallet.balance + reward).toFixed(2));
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
    };
    db.transactions.unshift(txn);
    writeDb(db);
    return jsonResp({ reward, transaction: txn, state: sanitizePublicDb(db) });
  }

  if (path === '/api/postpaid/activate' && method === 'POST') {
    db.user.postpaidActive = true;
    writeDb(db);
    return jsonResp({ state: sanitizePublicDb(db) });
  }

  if (path === '/api/notifications/read-all' && method === 'POST') {
    db.notifications = db.notifications.map((n) => ({ ...n, read: true }));
    writeDb(db);
    return jsonResp({ state: sanitizePublicDb(db) });
  }

  if (path === '/api/statement' && method === 'GET') {
    const header = 'Date,Title,UPI ID,Category,Direction,Amount(INR),Status,Source,UPI Ref ID\n';
    const rows = db.transactions
      .map(
        (t) =>
          `"${t.displayTime}","${t.title.replace(/"/g, '""')}","${t.subtitle}","${t.category}","${t.direction}","${t.amount}","${t.status}","${t.sourceLabel}","${t.upiRefId}"`
      )
      .join('\n');
    return new Response(header + rows, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="paytm-statement-dec-2026.csv"',
      },
    });
  }

  return jsonResp({ error: 'Not found' }, 404);
}

export function installNativeApiInterceptor(): void {
  if (typeof window === 'undefined') return;
  const win = window as unknown as {
    Capacitor?: { isNativePlatform?: () => boolean };
    __paytmNativeFetchPatched?: boolean;
  };
  const isNative =
    Boolean(win.Capacitor?.isNativePlatform?.()) ||
    window.location.protocol === 'capacitor:' ||
    (window.location.hostname === 'localhost' && window.location.port === '');

  if (!isNative || win.__paytmNativeFetchPatched) return;
  win.__paytmNativeFetchPatched = true;

  const originalFetch = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const urlStr = typeof input === 'string' ? input : input instanceof URL ? input.pathname : input.url;
    if (urlStr.startsWith('/api/')) {
      return handleNativeApi(urlStr, init);
    }
    return originalFetch(input, init);
  };
}
