import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import {
  authApi,
  type ForgotPasswordInput,
  type LoginInput,
  type RegisterInput,
  type ResetPasswordInput,
  type ResendPasswordInput,
} from '@/api/auth';
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  resendPasswordSchema,
} from '@/lib/validators';
import { useAuthStore } from '@/store/authStore';

export function useLogin() {
  const queryClient = useQueryClient();
  const setTokens = useAuthStore((s) => s.setTokens);
  const setUser = useAuthStore((s) => s.setUser);
  const setProfile = useAuthStore((s) => s.setProfile);

  return useMutation({
    mutationFn: async (payload: LoginInput) => authApi.login(loginSchema.parse(payload)),
    onSuccess: async (data) => {
      await setTokens(authApi.mapTokens(data.token));
      setUser(data.user);
      setProfile(data.profile);
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });
}

export function useRegister() {
  const queryClient = useQueryClient();
  const setTokens = useAuthStore((s) => s.setTokens);
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    mutationFn: async (payload: RegisterInput) => authApi.register(registerSchema.parse(payload)),
    onSuccess: async (data) => {
      await setTokens(data.tokens);
      setUser({
        id: data.user.id,
        email: data.user.email,
        role: data.user.role,
        roles: [data.user.role],
        is_active: true,
      });
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: async (payload: ForgotPasswordInput) =>
      authApi.forgotPassword(forgotPasswordSchema.parse(payload)),
  });
}

export function useResendPassword() {
  return useMutation({
    mutationFn: async (payload: ResendPasswordInput) =>
      authApi.resendPassword(resendPasswordSchema.parse(payload)),
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: async (payload: ResetPasswordInput) =>
      authApi.resetPassword(resetPasswordSchema.parse(payload)),
  });
}

export function useMe() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const setUser = useAuthStore((s) => s.setUser);
  const setProfile = useAuthStore((s) => s.setProfile);

  const query = useQuery({
    queryKey: ['me'],
    queryFn: authApi.me,
    enabled: !!accessToken,
  });

  useEffect(() => {
    if (query.data) {
      setUser(query.data.user);
      setProfile(query.data.profile);
    }
  }, [query.data, setProfile, setUser]);

  return query;
}

export function useLogout() {
  const queryClient = useQueryClient();
  const clear = useAuthStore((s) => s.clear);

  return async () => {
    await clear();
    queryClient.clear();
  };
}
