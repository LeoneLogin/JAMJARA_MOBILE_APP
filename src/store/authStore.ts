import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

import type { AuthTokens, LoginProfile, LoginUser } from '@/api/types';
import { createBoundStore } from '@/store/createBoundStore';

const ACCESS_KEY = 'jjb_access_token';
const TOKEN_TYPE_KEY = 'jjb_token_type';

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

type AuthState = {
  accessToken: string | null;
  tokenType: string | null;
  user: LoginUser | null;
  profile: LoginProfile | null;
  hydrated: boolean;
  setTokens: (tokens: AuthTokens) => Promise<void>;
  setUser: (user: LoginUser | null) => void;
  setProfile: (profile: LoginProfile | null) => void;
  clear: () => Promise<void>;
  hydrate: () => Promise<void>;
};

export const useAuthStore = createBoundStore<AuthState>((set) => ({
  accessToken: null,
  tokenType: null,
  user: null,
  profile: null,
  hydrated: Platform.OS === 'web',
  setTokens: async (tokens) => {
    set({ accessToken: tokens.accessToken, tokenType: tokens.tokenType ?? 'bearer' });
    try {
      await storage.setItem(ACCESS_KEY, tokens.accessToken);
      if (tokens.tokenType) {
        await storage.setItem(TOKEN_TYPE_KEY, tokens.tokenType);
      }
    } catch {
      // Ignore storage failures (e.g. storage disabled in browser).
    }
  },
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  clear: async () => {
    set({ accessToken: null, tokenType: null, user: null, profile: null });
    try {
      await storage.deleteItem(ACCESS_KEY);
      await storage.deleteItem(TOKEN_TYPE_KEY);
    } catch {
      // Ignore storage failures (e.g. storage disabled in browser).
    }
  },
  hydrate: async () => {
    try {
      const [accessToken, tokenType] = await Promise.all([
        storage.getItem(ACCESS_KEY),
        storage.getItem(TOKEN_TYPE_KEY),
      ]);
      set({ accessToken, tokenType, hydrated: true });
    } catch {
      set({ accessToken: null, tokenType: null, hydrated: true });
    }
  },
}));
