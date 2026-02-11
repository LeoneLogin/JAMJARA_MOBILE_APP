import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query';

import { jobsApi, type JobsQuery } from '@/api/jobs';

export function useJobs(params: JobsQuery) {
  return useInfiniteQuery({
    queryKey: ['jobs', params],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => jobsApi.list({ ...params, page: pageParam as number }),
    getNextPageParam: (lastPage) =>
      lastPage.nextPage ??
      (lastPage.page < (lastPage.totalPages ?? 1) ? lastPage.page + 1 : undefined),
  });
}

export function useJob(id: string) {
  return useQuery({
    queryKey: ['job', id],
    queryFn: () => jobsApi.get(id),
    enabled: !!id,
  });
}

export function useApplyJob() {
  return useMutation({
    mutationFn: (id: string) => jobsApi.apply(id),
  });
}
