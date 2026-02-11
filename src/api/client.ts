import axios, { AxiosHeaders, type AxiosError, type AxiosRequestConfig } from 'axios';

import { env } from '@/config/env';
import { useAuthStore } from '@/store/authStore';

export const api = axios.create({
  baseURL: env.API_URL,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const { accessToken, tokenType } = useAuthStore.getState();
  if (accessToken) {
    const authValue = `${tokenType ?? 'bearer'} ${accessToken}`;
    const headers = AxiosHeaders.from(config.headers ?? {});
    headers.set('Authorization', authValue);
    config.headers = headers;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      await useAuthStore.getState().clear();
    }

    return Promise.reject(error);
  }
);

type CacheEntry<T> = { expiresAt: number; data: T };
const cache = new Map<string, CacheEntry<unknown>>();

const buildCacheKey = (url: string, params?: unknown) => `${url}:${JSON.stringify(params ?? {})}`;

export async function cachedGet<T>(
  url: string,
  config?: AxiosRequestConfig,
  ttl = 30000
): Promise<T> {
  const key = buildCacheKey(url, config?.params);
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (entry && entry.expiresAt > Date.now()) {
    return entry.data;
  }

  const { data } = await api.get<T>(url, config);
  cache.set(key, { data, expiresAt: Date.now() + ttl });
  return data;
}
