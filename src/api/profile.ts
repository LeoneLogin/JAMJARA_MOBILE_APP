import { api, cachedGet } from './client';
import type { AuthMeResponse, CandidateProfile, Profile } from './types';

const computeCompletion = (candidate?: CandidateProfile | null) => {
  if (!candidate) return 0;
  const checks = [
    candidate.first_name,
    candidate.last_name,
    candidate.region,
    candidate.city,
    candidate.has_cv,
  ];
  const filled = checks.filter(Boolean).length;
  return Math.round((filled / checks.length) * 100);
};

export const profileApi = {
  me: async (): Promise<Profile> => {
    const data = await cachedGet<AuthMeResponse>('/auth/me', undefined, 30000);
    const candidate = data.profile?.candidate_profile ?? null;
    const fullName =
      [candidate?.first_name, candidate?.last_name].filter(Boolean).join(' ').trim() ||
      data.user.email;
    return {
      fullName,
      email: data.user.email,
      completion: computeCompletion(candidate),
      region: candidate?.region ?? null,
    };
  },
  update: async (payload: {
    name?: string | null;
    phone?: string | null;
    whatsapp?: string | null;
    region_id?: number | null;
    department_id?: number | null;
    city?: string | null;
  }): Promise<Profile> => {
    await api.put('/me', payload);
    return profileApi.me();
  },
};
