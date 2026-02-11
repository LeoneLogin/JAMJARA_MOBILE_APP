import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

import { createBoundStore } from '@/store/createBoundStore';

const ONBOARDING_KEY = 'jjb_onboarding_seen';

type StorageAdapter = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  deleteItem: (key: string) => Promise<void>;
};

const webStorage: StorageAdapter = {
  getItem: async (key) => (typeof window === 'undefined' ? null : window.localStorage.getItem(key)),
  setItem: async (key, value) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  },
  deleteItem: async (key) => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(key);
    }
  },
};

const nativeStorage: StorageAdapter = {
  getItem: SecureStore.getItemAsync,
  setItem: SecureStore.setItemAsync,
  deleteItem: SecureStore.deleteItemAsync,
};

const storage: StorageAdapter = Platform.OS === 'web' ? webStorage : nativeStorage;

type OnboardingState = {
  hasSeen: boolean;
  hydrated: boolean;
  markSeen: () => Promise<void>;
  reset: () => Promise<void>;
  hydrate: () => Promise<void>;
};

export const useOnboardingStore = createBoundStore<OnboardingState>((set) => ({
  hasSeen: false,
  hydrated: Platform.OS === 'web',
  markSeen: async () => {
    set({ hasSeen: true });
    try {
      await storage.setItem(ONBOARDING_KEY, '1');
    } catch {
      // Ignore storage failures.
    }
  },
  reset: async () => {
    set({ hasSeen: false });
    try {
      await storage.deleteItem(ONBOARDING_KEY);
    } catch {
      // Ignore storage failures.
    }
  },
  hydrate: async () => {
    try {
      const value = await storage.getItem(ONBOARDING_KEY);
      set({ hasSeen: value === '1', hydrated: true });
    } catch {
      set({ hasSeen: false, hydrated: true });
    }
  },
}));
