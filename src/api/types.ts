export type AuthTokens = {
  accessToken: string;
  tokenType?: string;
  expiresAt?: string;
};

export type LoginToken = {
  access_token: string;
  token_type?: string;
  expires_at: string;
};

export type LoginUser = {
  id: number;
  email: string;
  role: string;
  roles: string[];
  is_active: boolean;
  last_login_at?: string | null;
  created_at?: string | null;
};

export type CandidateProfile = {
  id?: number | null;
  first_name?: string | null;
  last_name?: string | null;
  city?: string | null;
  region?: string | null;
  has_cv?: boolean;
  cv_status?: string | null;
};

export type LoginProfile = {
  type: 'CANDIDATE' | 'COMPANY' | 'ADMIN';
  candidate_profile?: CandidateProfile | null;
  company_profile?: unknown | null;
};

export type AuthLoginResponse = {
  success?: boolean;
  message?: string;
  token: LoginToken;
  user: LoginUser;
  profile: LoginProfile;
  permissions?: Record<string, Record<string, boolean>>;
  feature_flags?: Record<string, boolean>;
  menus?: string[];
  claims?: unknown;
};

export type AuthMeResponse = {
  success?: boolean;
  message?: string;
  user: LoginUser;
  profile: LoginProfile;
  permissions?: Record<string, Record<string, boolean>>;
  feature_flags?: Record<string, boolean>;
  menus?: string[];
  claims?: unknown;
};

export type UserOut = {
  id: number;
  name: string;
  email: string;
  role: string;
  phone?: string | null;
  whatsapp?: string | null;
  avatar_url?: string | null;
  created_at: string;
};

export type Job = {
  id: string;
  title: string;
  company: string;
  region: string;
  type: string;
  postedAt: string;
  summary?: string;
};

export type Paginated<T> = {
  items: T[];
  page: number;
  totalPages?: number;
  total: number;
  nextPage?: number | null;
};

export type Profile = {
  fullName: string;
  email: string;
  completion: number;
  region?: string | null;
};

export type Cv = {
  id: number;
  headline: string;
  summary: string;
  updatedAt: string;
  pdfUrl?: string | null;
};
