import { create } from 'zustand';
import { api, refreshSession, setAccessToken } from '../../shared/api/client';

export interface Me { id: string; email: string; fullName: string; roles: string[]; permissions: string[] }

interface AuthState {
  user: Me | null;
  bootstrap: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  can: (permission: string) => boolean;
}

export const useAuth = create<AuthState>((set, get) => ({
  user: null,
  async bootstrap() {
    if (await refreshSession()) {
      try { set({ user: await api<Me>('/auth/me') }); } catch { /* stay signed out */ }
    }
  },
  async login(email, password) {
    const { accessToken } = await api<{ accessToken: string }>('/auth/login', { method: 'POST', json: { email, password } });
    setAccessToken(accessToken);
    set({ user: await api<Me>('/auth/me') });
  },
  async logout() {
    try { await api('/auth/logout', { method: 'POST' }); } catch { /* ignore */ }
    setAccessToken(null);
    set({ user: null });
  },
  can: p => !!get().user?.permissions.includes(p),
}));

// Staff = anyone holding a role other than CUSTOMER
export const isStaff = (u: Me | null) => !!u && u.roles.some(r => r !== 'CUSTOMER');
