import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';

import { showToast } from '@/lib/format';

const handleError = (error: unknown) => {
  const message = error instanceof Error ? error.message : 'Une erreur est survenue';
  showToast(message, 'Erreur');
};

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => handleError(error),
  }),
  mutationCache: new MutationCache({
    onError: (error) => handleError(error),
  }),
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
