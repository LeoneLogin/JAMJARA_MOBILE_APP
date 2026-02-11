import { api, cachedGet } from './client';
import type { Job, Paginated } from './types';

export type JobsQuery = {
  page?: number;
  limit?: number;
  search?: string;
  region?: string;
  type?: string;
};

type OpportunitiesResponse = {
  items?: unknown[];
  data?: unknown[];
  results?: unknown[];
  page?: number;
  page_size?: number;
  total?: number;
  total_pages?: number;
  next_page?: number | null;
};

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' && value.trim() ? value : undefined;

const asRecord = (value: unknown): Record<string, unknown> | undefined =>
  value && typeof value === 'object' ? (value as Record<string, unknown>) : undefined;

const mapJob = (item: Record<string, unknown>, index: number): Job => {
  const companyObj = asRecord(item.company);
  const locationObj = asRecord(item.location);
  const idValue =
    item.id ?? item.job_id ?? item.jobId ?? item.uuid ?? item.slug ?? item.reference ?? index;

  return {
    id: String(idValue),
    title:
      asString(item.title) ??
      asString(item.job_title) ??
      asString(item.position) ??
      asString(item.name) ??
      'Poste',
    company:
      asString(item.company) ??
      asString(companyObj?.name) ??
      asString(item.company_name) ??
      'Entreprise',
    region:
      asString(item.region) ??
      asString(locationObj?.region) ??
      asString(item.city) ??
      asString(locationObj?.city) ??
      '—',
    type:
      asString(item.contract_type) ??
      asString(item.type) ??
      asString(item.employment_type) ??
      '—',
    postedAt:
      asString(item.posted_at) ??
      asString(item.created_at) ??
      asString(item.updated_at) ??
      new Date().toISOString(),
    summary: asString(item.summary) ?? asString(item.description) ?? asString(item.headline),
  };
};

const normalizeResponse = (
  data: OpportunitiesResponse,
  params: JobsQuery
): Paginated<Job> => {
  const rawItems = data.items ?? data.data ?? data.results ?? [];
  const items = rawItems.map((item, index) => mapJob(item as Record<string, unknown>, index));
  const page = data.page ?? params.page ?? 1;
  const pageSize = data.page_size ?? params.limit ?? Math.max(1, rawItems.length);
  const total = data.total ?? rawItems.length;
  const totalPages = data.total_pages ?? Math.max(1, Math.ceil(total / pageSize));
  const nextPage = data.next_page ?? (page < totalPages ? page + 1 : null);

  return { items, page, total, totalPages, nextPage };
};

export const jobsApi = {
  list: async (params: JobsQuery): Promise<Paginated<Job>> => {
    const { data } = await api.get<OpportunitiesResponse>('/dashboard/candidate/opportunities', {
      params: {
        page: params.page,
        page_size: params.limit,
        search: params.search,
        region: params.region,
        contract_type: params.type,
      },
    });
    return normalizeResponse(data, params);
  },
  get: async (id: string): Promise<Job> => {
    try {
      return await cachedGet<Job>(`/jobs/${id}`, undefined, 30000);
    } catch {
      const list = await jobsApi.list({ page: 1, limit: 50 });
      const found = list.items.find((job) => job.id === id);
      if (!found) {
        throw new Error('Job introuvable');
      }
      return found;
    }
  },
  apply: async (id: string): Promise<unknown> => {
    const { data } = await api.post(`/jobs/${id}/apply`);
    return data;
  },
};
