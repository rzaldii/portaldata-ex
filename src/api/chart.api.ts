import type { AxiosResponse } from 'axios';
import apiClient from './client';

export interface DatasetStatsSummary {
  totalDataset: number;
  totalKategori: number;
  totalTahun: number;
  totalSumberData: number;
  tahunTerlama: number | null;
  tahunTerbaru: number | null;
  narrative: string;
}

export interface CategoryStats {
  kategoriId: number | null;
  kategori: string;
  jumlah: number;
}

export interface YearStats {
  tahun: number;
  jumlah: number;
}

export interface OpdStats {
  sumberData: string;
  jumlah: number;
}

export interface SourceStats {
  sumberData: string;
  jumlah: number;
}

interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data: T;
}

interface CategoryResponse {
  data: CategoryStats[];
  narrative?: string;
}

interface YearResponse {
  data: YearStats[];
  narrative?: string;
}

interface NarrativeResponse {
  narrative: string;
}

async function unwrap<T>(request: Promise<AxiosResponse<ApiEnvelope<T>>>): Promise<T> {
  const response = await request;
  if (!response.data || response.data.success === false) {
    throw new Error(response.data?.message || 'Permintaan data grafik gagal.');
  }
  return response.data.data;
}

export function getChartSummary(): Promise<DatasetStatsSummary> {
  return unwrap(apiClient.get<ApiEnvelope<DatasetStatsSummary>>('/charts/summary'));
}

export async function getChartByCategory(tahun?: string): Promise<CategoryStats[]> {
  const payload = await unwrap(
    apiClient.get<ApiEnvelope<CategoryResponse>>('/charts/by-category', {
      params: { tahun: tahun || undefined },
    })
  );
  return payload?.data ?? [];
}

export async function getChartByYear(kategoriId?: string): Promise<YearStats[]> {
  const payload = await unwrap(
    apiClient.get<ApiEnvelope<YearResponse>>('/charts/by-year', {
      params: { kategoriId: kategoriId || undefined },
    })
  );
  return payload?.data ?? [];
}

export function getChartTopOpd(limit = 10, tahun?: string): Promise<OpdStats[]> {
  return unwrap(
    apiClient.get<ApiEnvelope<OpdStats[]>>('/charts/top-opd', {
      params: { limit, tahun: tahun || undefined },
    })
  );
}

export function getChartYears(): Promise<number[]> {
  return unwrap(apiClient.get<ApiEnvelope<number[]>>('/charts/years'));
}

export function getChartBySource(): Promise<SourceStats[]> {
  return unwrap(apiClient.get<ApiEnvelope<SourceStats[]>>('/charts/by-source'));
}

export async function getChartNarrative(params: { tahun?: string; kategoriId?: string }): Promise<string> {
  const payload = await unwrap(
    apiClient.get<ApiEnvelope<NarrativeResponse>>('/charts/narrative', {
      params: { tahun: params.tahun || undefined, kategoriId: params.kategoriId || undefined },
    })
  );
  return payload?.narrative ?? '';
}
