import apiClient from './client';

export interface DashboardApi {
  id: number;
  title: string;
  description: string;
  imagePath: string;
  imageUrl: string;
  url: string;
  status: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardQuery {
  page?: string;
  perPage?: string;
  search?: string;
  status?: string;
  _t?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
  };
}

export interface CreateDashboardInput {
  title: string;
  description: string;
  url: string;
  imagePath: string;
  status?: boolean;
}

export type UpdateDashboardInput = Partial<CreateDashboardInput>;

export interface UploadImageResponse {
  imagePath: string;
  imageUrl: string;
}

export interface ToggleStatusInput {
  status: boolean;
}

/* ---------- helpers ---------- */

function isSuccess(body: any): boolean {
  return body?.success !== false;
}

function extractData<T>(body: any): T {
  return (body?.data ?? body) as T;
}

/* ---------- API ---------- */

export async function uploadDashboardImage(file: File): Promise<UploadImageResponse> {
  const formData = new FormData();
  formData.append('image', file);
  const response = await apiClient.post<any>('/dashboards/upload', formData, {
    headers: {
      'Content-Type': undefined as any,
    },
  });
  const body = response.data;
  if (!isSuccess(body)) {
    throw new Error(body?.message || 'Gagal mengunggah gambar.');
  }
  return extractData<UploadImageResponse>(body);
}

export async function getDashboards(query?: DashboardQuery): Promise<PaginatedResponse<DashboardApi>> {
  const response = await apiClient.get<any>('/dashboards', {
    params: query,
  });
  const body = response.data;
  if (!isSuccess(body)) {
    throw new Error(body?.message || 'Gagal memuat dashboard.');
  }

  const raw = body?.data ?? body;
  // Terima baik { success, data: { data: [...], meta: {...} }} maupun { success, data: [...] }
  const data = Array.isArray(raw) ? raw : raw?.data ?? [];
  const meta = raw?.meta ?? { total: 0, page: 1, perPage: 15, totalPages: 0 };

  return { data, meta };
}

export async function getDashboardById(id: number): Promise<DashboardApi | null> {
  try {
    const response = await apiClient.get<any>(`/dashboards/${id}`);
    const body = response.data;
    if (!isSuccess(body)) return null;
    return extractData<DashboardApi>(body);
  } catch (error: any) {
    if (error.response?.status === 404) return null;
    throw error;
  }
}

export async function createDashboard(data: CreateDashboardInput): Promise<DashboardApi> {
  const response = await apiClient.post<any>('/dashboards', data);
  const body = response.data;
  if (!isSuccess(body)) {
    throw new Error(body?.message || 'Gagal membuat dashboard.');
  }
  return extractData<DashboardApi>(body);
}

export async function updateDashboard(id: number, data: UpdateDashboardInput): Promise<DashboardApi> {
  const response = await apiClient.put<any>(`/dashboards/${id}`, data);
  const body = response.data;
  if (!isSuccess(body)) {
    throw new Error(body?.message || 'Gagal memperbarui dashboard.');
  }
  return extractData<DashboardApi>(body);
}

export async function deleteDashboard(id: number): Promise<boolean> {
  const response = await apiClient.delete<any>(`/dashboards/${id}`);
  const body = response.data;
  return body?.success === true;
}

export async function toggleDashboardStatus(id: number, status: boolean): Promise<DashboardApi> {
  const response = await apiClient.patch<any>(`/dashboards/${id}/status`, { status });
  const body = response.data;
  if (!isSuccess(body)) {
    console.error('Toggle status error response:', body);
    throw new Error(body?.message || 'Gagal mengubah status dashboard.');
  }
  return extractData<DashboardApi>(body);
}

/**
 * Bangun full URL untuk gambar dashboard dari imagePath yang tersimpan di backend.
 * - Jika imagePath sudah full URL (http/https), kembalikan apa adanya.
 * - Jika imagePath relatif (contoh: uploads/dashboards/xxx.png), gabungkan dengan
 *   base URL backend (VITE_API_BASE_URL tanpa suffix /api/v1).
 * - Jika kosong, kembalikan string kosong.
 */
export function getDashboardImageUrl(imagePath?: string): string {
  if (!imagePath) return '';
  if (/^https?:\/\//i.test(imagePath)) return imagePath;

  const rawBase = import.meta.env.VITE_API_BASE_URL ?? '';
  // VITE_API_BASE_URL biasanya http://localhost:3000/api/v1
  const base = rawBase.replace(/\/api\/v1\/?$/, '');
  const path = imagePath.replace(/^\//, '');
  return `${base}/${path}`;
}
