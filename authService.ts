import { User, UserRole } from '../types';
import { db } from './db';

const TOKEN_KEY = 'pathocare_jwt_token';
const USER_KEY = 'pathocare_current_user';

export interface LoginResponse {
  success: boolean;
  user: User;
  token: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  username?: string;
  password: string;
  role: UserRole;
  phone?: string;
  branchId?: string;
  labNameMarathi?: string;
  labNameEnglish?: string;
  regNo?: string;
  addressMarathi?: string;
}

export const authService = {
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
  },

  setToken(token: string, remember: boolean = true): void {
    if (remember) {
      localStorage.setItem(TOKEN_KEY, token);
      sessionStorage.removeItem(TOKEN_KEY);
    } else {
      sessionStorage.setItem(TOKEN_KEY, token);
      localStorage.removeItem(TOKEN_KEY);
    }
  },

  clearToken(): void {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(USER_KEY);
  },

  async login(identifier: string, password: string, remember: boolean = true): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ identifier, password })
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.error || 'Login failed. Please check your username and password.'
        };
      }

      const user: User = data.user;
      this.setToken(data.token, remember);
      
      // Sync local db current user and session
      db.setAuthSession(user, remember);

      return { success: true, user };
    } catch (networkErr: any) {
      console.warn('Backend API connection issue, falling back to local database check:', networkErr);
      
      // Fallback to local DB if backend server is unreachable
      const fallbackUser = db.login(identifier, password);
      if (fallbackUser) {
        db.setAuthSession(fallbackUser, remember);
        return { success: true, user: fallbackUser };
      }
      return {
        success: false,
        error: 'Unable to connect to authentication server. Please ensure the backend is running.'
      };
    }
  },

  async getMe(): Promise<User | null> {
    const token = this.getToken();
    if (!token) return null;

    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        this.clearToken();
        return null;
      }

      const data = await response.json();
      if (data.user) {
        db.setCurrentUser(data.user);
        return data.user;
      }
      return null;
    } catch (err) {
      // Return currently cached user if network fails temporarily
      return db.getCurrentUser();
    }
  },

  async register(payload: RegisterPayload): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.error || 'Registration failed. Please check your details.'
        };
      }

      const user: User = data.user;
      this.setToken(data.token, true);
      db.setAuthSession(user, true);

      return { success: true, user };
    } catch (err: any) {
      return {
        success: false,
        error: 'Connection error while contacting backend registration server.'
      };
    }
  },

  async logout(): Promise<void> {
    try {
      const token = this.getToken();
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` }
        }).catch(() => {});
      }
    } finally {
      this.clearToken();
      db.logout();
    }
  }
};
