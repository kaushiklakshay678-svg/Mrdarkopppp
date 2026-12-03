export type AccountType = 'bank' | 'wallet' | 'upi_lite';

export interface BankOrWalletAccount {
  id: string;
  name: string;
  shortName: string;
  accountLabel: string;
  last4: string;
  type: AccountType;
  brandColor: string;
  brandBadge: string;
  balance: number;
  active: boolean;
  isPrimary?: boolean;
  upiId?: string;
}

export interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  amount: number;
  direction: 'debit' | 'credit';
  status: 'success' | 'failed';
  category: 'Money Transfer' | 'Wallet Top-up' | 'Bill Payment' | 'Recharge' | 'Cashback' | 'Gold' | 'Shopping';
  sourceAccountId: string;
  sourceLabel: string;
  sourceType: AccountType;
  senderName?: string;
  senderUpiId?: string;
  upiRefId: string;
  timestamp: string;
  displayTime: string;
  monthGroup?: string;
  note?: string;
  completionSeconds?: string;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  upiId: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  verifiedName: string;
  recentAmount?: number;
}

export interface PendingBill {
  id: string;
  billerName: string;
  consumerNumber: string;
  category: string;
  amount: number;
  dueDate: string;
  paid: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface AppDatabase {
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
    upiPin: string;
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
