export type BillingTab =
  | 'Overview'
  | 'History'
  | 'Settings'
  | 'Contacts'
  | 'Member Changes'
  | 'Payment Methods';

export type HistoryRow = {
  date: string;
  item: string;
  charges: string;
  status: string;
};

export type MemberChange = {
  id: string;
  date: string;
  username: string;
  avatar: string | null;
  action: string;
  accountType: string;
};

export type PurchaseRole = 'any' | 'owners';
