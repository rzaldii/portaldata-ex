import apiClient from './client';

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
  const response = await apiClient.post<{ success: boolean; data: ApiInfographic }>('/infographics', data);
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
  const response = await apiClient.put<{ success: boolean; data: ApiInfographic }>(`/infographics/${id}`, data);
  return response.data.data;
}

// Admin: Delete infographic
export async function deleteInfographic(id: number): Promise<boolean> {
  const response = await apiClient.delete<{ success: boolean }>(`/infographics/${id}`);
  return response.data.success;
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
