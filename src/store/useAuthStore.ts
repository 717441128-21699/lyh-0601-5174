import { create } from 'zustand';
import type { User, UserRole } from '@/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  setUser: (user: User) => void;
}

const mockUsers: Record<UserRole, User> = {
  national: {
    id: 'user-001',
    username: 'admin',
    name: '国家管理员',
    role: 'national',
    permissions: ['all'],
  },
  provincial: {
    id: 'user-002',
    username: 'province',
    name: '广东省管理员',
    role: 'provincial',
    provinceId: '44',
    provinceName: '广东省',
    permissions: ['view', 'warn', 'approve'],
  },
  municipal: {
    id: 'user-003',
    username: 'city',
    name: '广州市管理员',
    role: 'municipal',
    provinceId: '44',
    provinceName: '广东省',
    cityId: '4401',
    cityName: '广州市',
    permissions: ['view'],
  },
  project_manager: {
    id: 'user-004',
    username: 'project',
    name: '项目负责人',
    role: 'project_manager',
    provinceId: '44',
    provinceName: '广东省',
    permissions: ['view', 'project'],
  },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (username: string, password: string, role: UserRole) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (username && password) {
      const user = { ...mockUsers[role], username };
      const token = `mock-token-${Date.now()}`;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, token, isAuthenticated: true, isLoading: false });
      return true;
    }

    set({ isLoading: false });
    return false;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ user: null, token: null, isAuthenticated: false });
  },

  setUser: (user: User) => {
    set({ user });
  },
}));

export function initializeAuth() {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  if (token && userStr) {
    try {
      const user = JSON.parse(userStr) as User;
      useAuthStore.setState({ user, token, isAuthenticated: true });
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }
}
