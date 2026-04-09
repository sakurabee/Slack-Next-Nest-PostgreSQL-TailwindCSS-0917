import type { BillingTab } from '../types/billingTypes';

export const BILLING_TABS: BillingTab[] = [
  'Overview',
  'History',
  'Settings',
  'Contacts',
  'Member Changes',
  'Payment Methods',
];

export const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;

export const COUNTRIES = [
  'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Australia', 'Austria',
  'Bangladesh', 'Belgium', 'Brazil', 'Canada', 'Chile', 'China', 'Colombia',
  'Denmark', 'Egypt', 'Finland', 'France', 'Germany', 'Ghana', 'Greece',
  'Hungary', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel',
  'Italy', 'Japan', 'Jordan', 'Kenya', 'Malaysia', 'Mexico', 'Morocco',
  'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Pakistan', 'Peru',
  'Philippines', 'Poland', 'Portugal', 'Romania', 'Russia', 'Saudi Arabia',
  'South Africa', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Thailand',
  'Turkey', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States',
  'Vietnam',
] as const;

export const PRO_FEATURES = [
  { icon: 'check', text: 'Unlimited message and file history*' },
  { icon: 'check', text: 'Securely work with external partners' },
  { icon: 'ai',    text: 'Summarize threads and channels' },
  { icon: 'ai',    text: 'Group meetings with AI notes' },
  { icon: 'ai',    text: 'Unlimited app integrations, including AI assistants' },
] as const;

export const GREEN = '#1a7a4a';
export const GREEN_HOVER = '#166040';
