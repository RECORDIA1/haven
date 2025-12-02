export type Language = 'en' | 'fr';

export enum ViewState {
  ONBOARDING = 'ONBOARDING',
  HOME = 'HOME',
  SEARCH = 'SEARCH',
  MATCHES = 'MATCHES',
  PROFILE = 'PROFILE',
  CHAT = 'CHAT',
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  budget: number;
  neighborhoods: string[];
  images: string[];
  attributes: string[]; // e.g. "Smoker", "Pets", "Early Bird"
  isListing: boolean; // true if renting out a room
  isSubscribed?: boolean;
  subscriptionExpiryDate?: string; // ISO String
  autoRenew?: boolean;
  coordinates?: { x: number; y: number }; // Percentage 0-100 for mock map
}

export interface SearchFilters {
  minBudget: number;
  maxBudget: number;
  minAge: number;
  maxAge: number;
  hobbies: string[];
  neighborhoods: string[];
}

export interface Match {
  id: string;
  profile: UserProfile;
  isUnlocked: boolean;
  lastMessage?: string;
  timestamp: string | Date; // Allow string for JSON serialization
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string | Date;
}

export type ChatDictionary = Record<string, ChatMessage[]>;

export interface Transaction {
  id: string;
  type: 'one_time' | 'subscription';
  amount: number;
  currency: string;
  date: string;
  status: 'succeeded' | 'failed';
  itemId?: string; // matchId
}

export interface Translation {
  welcome: string;
  findHaven: string;
  start: string;
  email: string;
  login: string;
  home: string;
  search: string;
  matches: string;
  profile: string;
  swipeTitle: string;
  budget: string;
  location: string;
  unlockChat: string;
  unlockPrice: string;
  subscribePrice: string;
  or: string;
  cancel: string;
  editProfile: string;
  aiPolish: string;
  save: string;
  bioPlaceholder: string;
  myBio: string;
  monthly: string;
  matchTitle: string;
  typeMessage: string;
  processing: string;
  success: string;
  paymentTitle: string;
  uploadPhoto: string;
  included: string;
  unlockIncluded: string;
  membership: string;
  status: string;
  active: string;
  renewsOn: string;
  expiresOn: string;
  cancelSubscription: string;
  paymentHistory: string;
  noTransactions: string;
  premium: string;
  oneTime: string;
  settings: string;
  map: string;
  list: string;
  ageRange: string;
  hobbies: string;
  notifications: string;
  privacy: string;
  deleteAccount: string;
  applyFilters: string;
  min: string;
  max: string;
}