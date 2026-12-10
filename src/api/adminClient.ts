import axios from 'axios';

const adminClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

adminClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_access_token');
  if (token && !config.headers.Authorization) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshPromise: Promise<string> | null = null;

adminClient.interceptors.response.use(
  response => response,
  async (error) => {
    const request = error.config;
    if (error.response?.status !== 401 || request?._retry || request?.url?.includes('/admin/auth/')) {
      return Promise.reject(error);
    }

    const refreshToken = localStorage.getItem('admin_refresh_token');
    if (!refreshToken) return Promise.reject(error);

    request._retry = true;
    refreshPromise ??= axios.post(
      `${import.meta.env.VITE_API_BASE_URL}/admin/auth/refresh`,
      {},
      { headers: { Authorization: `Bearer ${refreshToken}` }, withCredentials: true },
    ).then((response) => {
      const token = response.data?.accessToken;
      if (!response.data?.success || !token) throw new Error('Sesi admin kedaluwarsa');
      localStorage.setItem('admin_access_token', token);
      return token as string;
    }).finally(() => {
      refreshPromise = null;
    });

    try {
      const token = await refreshPromise;
      request.headers.Authorization = `Bearer ${token}`;
      return adminClient(request);
    } catch (refreshError) {
      localStorage.removeItem('admin_access_token');
      localStorage.removeItem('admin_refresh_token');
      if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/admin/login')) {
        window.location.assign('/admin/login');
      }
      return Promise.reject(refreshError);
    }
  },
);

export default adminClient;
