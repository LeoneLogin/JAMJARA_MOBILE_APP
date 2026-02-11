import { api, cachedGet } from './client';
import type { AuthLoginResponse, AuthMeResponse, AuthTokens, UserOut } from './types';

export type LoginInput = { email: string; password: string };
export type RegisterInput = {
  name?: string;
  email: string;
  password: string;
  role?: 'CANDIDATE' | 'COMPANY' | 'ENTERPRISE';
};
export type ForgotPasswordInput = { email: string };
export type ResetPasswordInput = { token: string; newPassword: string; confirmPassword: string };
export type ResendPasswordInput = { email: string };

const toTokens = (token: AuthLoginResponse['token']): AuthTokens => ({
  accessToken: token.access_token,
  tokenType: token.token_type ?? 'bearer',
  expiresAt: token.expires_at,
});

export const authApi = {
  login: async (payload: LoginInput): Promise<AuthLoginResponse> => {
    const body = new URLSearchParams({
      username: payload.email,
      password: payload.password,
    });
    const { data } = await api.post<AuthLoginResponse>('/auth/login', body, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return data;
  },
  register: async (payload: RegisterInput): Promise<{ tokens: AuthTokens; user: UserOut }> => {
    const { data, headers } = await api.post<UserOut>('/auth/register', {
      email: payload.email,
      password: payload.password,
      role: payload.role ?? 'CANDIDATE',
      name: payload.name,
    });

    const accessToken = headers['x-access-token'] as string | undefined;
    const tokenType = headers['x-token-type'] as string | undefined;

    if (!accessToken) {
      throw new Error("Token d'accès manquant dans la réponse d'inscription.");
    }

    return {
      tokens: {
        accessToken,
        tokenType: tokenType ?? 'bearer',
      },
      user: data,
    };
  },
  forgotPassword: async (payload: ForgotPasswordInput): Promise<{ message?: string }> => {
    const { data } = await api.post<{ message?: string }>('/auth/password/forgot', payload);
    return data;
  },
  resendPassword: async (payload: ResendPasswordInput): Promise<{ message?: string }> => {
    const { data } = await api.post<{ message?: string }>('/auth/password/resend', payload);
    return data;
  },
  resetPassword: async (payload: ResetPasswordInput): Promise<{ message?: string }> => {
    const { data } = await api.post<{ message?: string }>('/auth/password/reset', {
      token: payload.token,
      new_password: payload.newPassword,
      confirm_password: payload.confirmPassword,
    });
    return data;
  },
  me: async (): Promise<AuthMeResponse> => cachedGet<AuthMeResponse>('/auth/me', undefined, 30000),
  mapTokens: toTokens,
};
