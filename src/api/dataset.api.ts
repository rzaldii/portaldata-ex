import apiClient from './client';
import { isHiddenCategoryId, isHiddenCategoryName, isHiddenDatasetCategory } from '@/data/categories';

export interface ApiDataset {
  id: number;

  slug: string;

  judul: string;

  tahun: number | string;

  sumberData: string;

  opd: string;

  kategoriId?: number | string;

  kategori?: {
    id: number;
    nama: string;
    slug: string;
  } | string;

  createdAt?: string | null;

  updatedAt?: string | null;
}

export interface DatasetListResponse {
  success: boolean;

  data: ApiDataset[];

  meta: {
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
  };
}

export interface DatasetDetailResponse {
  success: boolean;

  data: {
    id: number;
    slug: string;
    judul: string;
    tahun: number | string;
    opd: string;
    sumberData: string;
    deskripsi: string;

    createdAt?: string | null;

    updatedAt?: string | null;

    indikator: {
      id: number;
      nama: string;
      satuan: string;
    }[];
  };
}

export interface DatasetTableResponse {
  success: boolean;

  data: {
    columns: {
      key: string;
      label: string;
    }[];

    rows: Record<string, string | number>[];

    total: number;
  };
}

export async function getDatasets(params?: {
  page?: number;

  perPage?: number;

  search?: string;

  tahun?: string;

  opd?: string;

  categoryId?: string | number;

  category?: string;

  sort?: string;
}) {
  const queryParams: any = { ...params };
  if (params?.category && !isHiddenCategoryId(params.category)) {
    queryParams.kategoriId = params.category;
  }
  delete queryParams.category;

  const response = await apiClient.get<DatasetListResponse>('/datasets', {
    params: queryParams,
  });

  // Kategori 29 & 34 tidak boleh tampil di katalog dataset.
  response.data.data = response.data.data.filter(item => !isHiddenDatasetCategory(item));

  return response.data;
}

export async function getDatasetCategories() {
  const response = await apiClient.get<{ success: boolean; data: { id: number; nama: string; slug: string; deskripsi?: string }[] }>('/datasets/categories');
  if (response.data.data) {
    response.data.data = response.data.data.filter(
      category => !isHiddenCategoryId(category.id) && !isHiddenCategoryName(category.nama)
    );
  }
  return response.data;
}

export async function getDatasetDetail(slug: string) {
  const response = await apiClient.get<DatasetDetailResponse>(`/datasets/${slug}`);

  return response.data;
}

export async function getDatasetTable(slug: string) {
  const response = await apiClient.get<DatasetTableResponse>(`/datasets/${slug}/table`);

  return response.data;
}

export async function getDatasetMetadata(slug: string) {
  const response = await apiClient.get<any>(`/datasets/${slug}/metadata`);

  return response.data;
}
