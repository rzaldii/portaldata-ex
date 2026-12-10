import apiClient from './client';

export interface PageViewStats {
  totalViews: number;
  uniqueVisitors: number;
  viewsByPath: { path: string; count: number }[];
  viewsByDate: { date: string; count: number }[];
}

export async function trackPageView(data: {
  path: string;
  referrer?: string;
  userAgent?: string;
}): Promise<{ success: boolean; data?: { id: number; path: string } }> {
  const response = await apiClient.post('/analytics/track', data);
  return response.data;
}

export async function getPageViewStats(): Promise<PageViewStats> {
  const response = await apiClient.get<{ success: boolean; data: PageViewStats }>('/analytics/stats');
  return response.data.data;
}

export async function getPageViewCount(path: string): Promise<{ path: string; count: number }> {
  const response = await apiClient.get<{ success: boolean; data: { path: string; count: number } }>(
    `/analytics/path/${encodeURIComponent(path)}`
  );
  return response.data.data;
}