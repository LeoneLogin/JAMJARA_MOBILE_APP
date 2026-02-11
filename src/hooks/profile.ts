import { useMutation, useQuery } from '@tanstack/react-query';

import { profileApi } from '@/api/profile';
import { useAuthStore } from '@/store/authStore';

export function useProfile() {
  const accessToken = useAuthStore((s) => s.accessToken);

  return useQuery({
    queryKey: ['profile'],
    queryFn: profileApi.me,
    enabled: !!accessToken,
  });
}

export function useUpdateProfile() {
  return useMutation({
    mutationFn: profileApi.update,
  });
}
