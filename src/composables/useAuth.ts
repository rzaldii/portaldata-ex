import { ref, computed } from 'vue';
import apiClient from '@/api/client';

interface AdminUser {
  id: number;
  email: string;
  name: string | null;
  role: string;
}

const token = ref<string | null>(localStorage.getItem('admin_access_token'));
const user = ref<AdminUser | null>(null);

const isAuthenticated = computed(() => !!token.value && !!user.value);

async function login(email: string, password: string): Promise<boolean> {
  try {
    const response = await apiClient.post<{
      success: boolean;
      data: { user: AdminUser; tokens: { accessToken: string; refreshToken: string } };
    }>('/admin/auth/login', { email, password });

    if (response.data.success && response.data.data) {
      const { user: userData, tokens } = response.data.data;
      token.value = tokens.accessToken;
      user.value = userData;
      localStorage.setItem('admin_access_token', tokens.accessToken);
      localStorage.setItem('admin_refresh_token', tokens.refreshToken);
      // Set auth header for future requests
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${tokens.accessToken}`;
      return true;
    }
    throw new Error('Login gagal');
  } catch (error: any) {
    const message = error.response?.data?.message ?? 'Kredensial tidak valid';
    throw new Error(message);
  }
}

async function logout(): Promise<void> {
  try {
    await apiClient.post('/admin/auth/logout');
  } catch {
    // Ignore logout errors
  } finally {
    token.value = null;
    user.value = null;
    localStorage.removeItem('admin_access_token');
    localStorage.removeItem('admin_refresh_token');
    delete apiClient.defaults.headers.common['Authorization'];
  }
}

async function initAuth(): Promise<void> {
  const storedToken = localStorage.getItem('admin_access_token');
  const storedRefreshToken = localStorage.getItem('admin_refresh_token');

  if (storedToken) {
    token.value = storedToken;
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;

    try {
      // Try to get current user info
      const response = await apiClient.get<{ success: boolean; data: { user: AdminUser } }>('/admin/auth/me');
      if (response.data.success && response.data.data) {
        user.value = response.data.data.user;
      } else {
        // Token might be expired, try to refresh
        await refreshToken();
      }
    } catch {
      // If /me fails, try to refresh the token
      await refreshToken();
    }
  } else if (storedRefreshToken) {
    // No access token but have refresh token, try to refresh
    await refreshToken();
  }
}

async function refreshToken(): Promise<boolean> {
  const refreshToken = localStorage.getItem('admin_refresh_token');
  if (!refreshToken) return false;

  try {
    const response = await apiClient.post<{ success: boolean; accessToken: string }>('/admin/auth/refresh', {}, {
      headers: { Authorization: `Bearer ${refreshToken}` },
    });

    if (response.data.success && response.data.accessToken) {
      token.value = response.data.accessToken;
      localStorage.setItem('admin_access_token', response.data.accessToken);
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${response.data.accessToken}`;

      // Now get user info
      const userResponse = await apiClient.get<{ success: boolean; data: { user: AdminUser } }>('/admin/auth/me');
      if (userResponse.data.success && userResponse.data.data) {
        user.value = userResponse.data.data.user;
        return true;
      }
    }
    return false;
  } catch {
    // Refresh failed, clear everything
    token.value = null;
    user.value = null;
    localStorage.removeItem('admin_access_token');
    localStorage.removeItem('admin_refresh_token');
    delete apiClient.defaults.headers.common['Authorization'];
    return false;
  }
}

export function useAuth() {
  return {
    token: computed(() => token.value),
    user: computed(() => user.value),
    isAuthenticated,
    login,
    logout,
    initAuth,
  };
}