import { cachedGet } from './client';
import type { Cv } from './types';

type CvListResponse = {
  items: {
    id: number;
    headline: string;
    summary: string;
    updated_at: string;
    pdf_url?: string | null;
  }[];
};

export const cvApi = {
  get: async (): Promise<Cv | null> => {
    const data = await cachedGet<CvListResponse>('/cvs/me', undefined, 60000);
    const first = data.items?.[0];
    if (!first) return null;
    return {
      id: first.id,
      headline: first.headline,
      summary: first.summary,
      updatedAt: first.updated_at,
      pdfUrl: first.pdf_url ?? null,
    };
  },
};
