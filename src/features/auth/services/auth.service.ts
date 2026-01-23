import { api } from '@/lib/axios';
import { LoginCredentials, RegisterData, TokenResponse, UserPresenter } from '../types';

const TOKEN_KEY = 'auth_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

export const authService = {
  async login(credentials: LoginCredentials): Promise<TokenResponse> {
    const response = await api.post<TokenResponse>('/auth/login', credentials);
    this.setTokens(response.data);
    return response.data;
  },

  async register(data: RegisterData): Promise<UserPresenter> {
    const response = await api.post<UserPresenter>('/auth/register', data);
    return response.data;
  },

  async loginSocial(provider: string, code: string, state: string): Promise<TokenResponse> {
    const response = await api.post<TokenResponse>(
        `/auth/oauth2/callback/${provider}`,
        { code, state }
    );
    this.setTokens(response.data);
    return response.data;
  },

  async getProfile(): Promise<UserPresenter> {
    const response = await api.get<UserPresenter>('/auth/me');
    return response.data;
  },

  setTokens(tokens: TokenResponse): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, tokens.accessToken);
      localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
    }
  },

  getAccessToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  },

  getRefreshToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(REFRESH_TOKEN_KEY);
    }
    return null;
  },

  clearTokens(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    }
  },

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  },

  logout(): void {
    this.clearTokens();
  },

  getSocialLoginUrl(provider: 'google' | 'facebook'): string {
    const redirectUri = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/auth/callback`;
    const state = crypto.randomUUID();

    if (provider === 'google') {
      const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
      const scope = 'email profile openid';

      return `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${encodeURIComponent(scope)}&state=${state}`;
    }

    if (provider === 'facebook') {
      return '#';
    }

    return '#';
  },
};
