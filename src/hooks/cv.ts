import { useQuery } from '@tanstack/react-query';

import { cvApi } from '@/api/cv';
import { useAuthStore } from '@/store/authStore';

export function useCv() {
  const accessToken = useAuthStore((s) => s.accessToken);

  return useQuery({
    queryKey: ['cv'],
    queryFn: cvApi.get,
    enabled: !!accessToken,
  });
}
