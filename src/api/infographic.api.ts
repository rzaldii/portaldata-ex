import apiClient from './client';
import adminClient from './adminClient';

export interface ApiInfographic {
  id: number;
  title: string;
  description: string | null;
  imageUrls: string[];
  category: string;
  tags: string[];
  viewCount: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface InfographicListResponse {
  success: boolean;
  message: string;
  data: ApiInfographic[];
  meta: {
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
  };
}

export interface InfographicDetailResponse {
  success: boolean;
  data: ApiInfographic;
}

export async function uploadInfographicImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('image', file);
  const response = await adminClient.post<{ success: boolean; data: { url: string } }>(
    '/infographics/images',
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } },
  );
  const apiOrigin = new URL(import.meta.env.VITE_API_BASE_URL).origin;
  return new URL(response.data.data.url, apiOrigin).toString();
}

export async function deleteUploadedInfographicImages(urls: string[]): Promise<void> {
  if (!urls.length) return;
  await adminClient.delete('/infographics/images', { data: { urls } });
}

// Get infographics list with pagination, search, category filter
export async function getInfographics(params?: {
  page?: number;
  perPage?: number;
  search?: string;
  category?: string;
}) {
  const response = await apiClient.get<InfographicListResponse>('/infographics', {
    params,
  });
  return response.data;
}

// Get single infographic by ID
export async function getInfographicById(id: number): Promise<ApiInfographic | null> {
  try {
    const response = await apiClient.get<InfographicDetailResponse>(`/infographics/${id}`);
    return response.data.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

// Admin: Create infographic
export async function createInfographic(data: {
  title: string;
  description?: string;
  imageUrls: string[];
  category: string;
  tags?: string[];
  isPublished?: boolean;
}) {
  const response = await adminClient.post<{ success: boolean; data: ApiInfographic }>('/infographics', data);
  return response.data.data;
}

// Admin: Update infographic
export async function updateInfographic(id: number, data: Partial<{
  title: string;
  description?: string;
  imageUrls: string[];
  category: string;
  tags?: string[];
  isPublished?: boolean;
}>) {
  const response = await adminClient.put<{ success: boolean; data: ApiInfographic }>(`/infographics/${id}`, data);
  return response.data.data;
}

// Admin: Delete infographic
export async function deleteInfographic(id: number): Promise<boolean> {
  const response = await adminClient.delete<{ success: boolean }>(`/infographics/${id}`);
  return response.data.success;
}

// Increment view count for an infographic
export async function incrementInfographicViewCount(id: number): Promise<number> {
  const response = await apiClient.post<{ success: boolean; data: { viewCount: number } }>(`/infographics/${id}/view`);
  return response.data.data.viewCount;
}

// Backward compatibility: get first image as main image
export function getMainImage(infographic: ApiInfographic): string {
  return infographic.imageUrls[0] ?? '';
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatViewCount(count: number): string {
  if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
  if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
  return count.toString();
}
