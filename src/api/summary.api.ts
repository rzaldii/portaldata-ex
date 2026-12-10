import apiClient from './client';

export interface SummaryStats {
  totalVisitors: number;
  totalDatasets: number;
  totalPublications: number;
  totalCategories: number;
}

export interface LatestDatasetItem {
  id: number;
  slug: string;
  judul: string;
  opd: string;
  tahun: string;
  kategori: string;
  kategoriId: number | null;
  sumberData: string;
}

export async function getSummaryStats(): Promise<SummaryStats> {
  const response = await apiClient.get<{ success: boolean; data: SummaryStats }>('/dashboard/summary');
  return response.data.data;
}

export async function getLatestDatasets(limit: number = 5): Promise<LatestDatasetItem[]> {
  const response = await apiClient.get<{ success: boolean; data: LatestDatasetItem[] }>(
    `/dashboard/latest-datasets?limit=${limit}`
  );
  return response.data.data;
}