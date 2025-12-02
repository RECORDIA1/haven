import { UserProfile, Match, ChatDictionary, Transaction } from '../types';

const KEYS = {
  USER: 'haven_user_v1',
  MATCHES: 'haven_matches_v1',
  CHATS: 'haven_chats_v1',
  TRANSACTIONS: 'haven_transactions_v1',
};

export const saveUser = (user: UserProfile) => {
  try {
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
  } catch (e) {
    console.error("Failed to save user", e);
  }
};

export const loadUser = (): UserProfile | null => {
  try {
    const data = localStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
};

export const saveMatches = (matches: Match[]) => {
  try {
    localStorage.setItem(KEYS.MATCHES, JSON.stringify(matches));
  } catch (e) {
    console.error("Failed to save matches", e);
  }
};

export const loadMatches = (): Match[] | null => {
  try {
    const data = localStorage.getItem(KEYS.MATCHES);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
};

export const saveChats = (chats: ChatDictionary) => {
  try {
    localStorage.setItem(KEYS.CHATS, JSON.stringify(chats));
  } catch (e) {
    console.error("Failed to save chats", e);
  }
};

export const loadChats = (): ChatDictionary | null => {
  try {
    const data = localStorage.getItem(KEYS.CHATS);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
};

export const saveTransactions = (transactions: Transaction[]) => {
  try {
    localStorage.setItem(KEYS.TRANSACTIONS, JSON.stringify(transactions));
  } catch (e) {
    console.error("Failed to save transactions", e);
  }
};

export const loadTransactions = (): Transaction[] => {
  try {
    const data = localStorage.getItem(KEYS.TRANSACTIONS);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

// Helper for image upload
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};