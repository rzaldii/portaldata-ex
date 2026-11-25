import apiClient from './client';

export interface ApiPublication {
  id: number;
  file_name: string;
  file_url: string;
  created_at: string;
  updated_at: string;
}

export interface PublicationListResponse {
  success: boolean;
  message: string;
  data: ApiPublication[];
  meta: {
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
  };
}

export async function getPublications(params?: {
  page?: number;
  perPage?: number;
  search?: string;
  sort?: string;
}) {
  const response = await apiClient.get<PublicationListResponse>('/publications', {
    params,
  });
  return response.data;
}
