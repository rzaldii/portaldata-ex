import { ref, computed } from 'vue';
import type { ApiInfographic } from '@/api/infographic.api';
import apiClient from '@/api/client';
import {
  createInfographic,
  updateInfographic,
  deleteInfographic,
} from '@/api/infographic.api';

export interface AdminInfographic extends ApiInfographic {
  // Same structure, but image_urls are Google Drive links
}

const adminInfographics = ref<AdminInfographic[]>([]);
const isLoading = ref(false);
const error = ref<string | null>(null);

const categories = [
  'Kesehatan',
  'Pendidikan',
  'Pertanian',
  'Ekonomi',
  'Lingkungan',
  'Kependudukan',
  'Sosial',
];

// Admin-specific API call - uses /api/v1/infographics endpoint with auth
async function getAdminInfographics(params?: {
  page?: number;
  perPage?: number;
  search?: string;
  category?: string;
}) {
  const response = await apiClient.get<{
    success: boolean;
    message: string;
    data: AdminInfographic[];
    meta: { total: number; page: number; perPage: number; totalPages: number };
  }>('/infographics', { params });
  return response.data;
}

export function useAdminInfographics() {
  const items = computed(() => adminInfographics.value);
  const loading = computed(() => isLoading.value);
  const errorMsg = computed(() => error.value);
  const total = computed(() => adminInfographics.value.length);

  async function fetchAll(params?: {
    page?: number;
    perPage?: number;
    search?: string;
    category?: string;
  }): Promise<void> {
    isLoading.value = true;
    error.value = null;
    try {
      const response = await getAdminInfographics(params);
      adminInfographics.value = response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message ?? 'Gagal memuat infografis';
      console.error('Error fetching infographics:', err);
    } finally {
      isLoading.value = false;
    }
  }

  function getAll(): AdminInfographic[] {
    return [...adminInfographics.value].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  function getById(id: number): AdminInfographic | undefined {
    return adminInfographics.value.find((i) => i.id === id);
  }

  async function create(data: Omit<AdminInfographic, 'id' | 'createdAt' | 'updatedAt' | 'viewCount'>): Promise<AdminInfographic> {
    isLoading.value = true;
    error.value = null;
    try {
      const newItem = await createInfographic(data as any);
      adminInfographics.value.unshift(newItem);
      return newItem;
    } catch (err: any) {
      error.value = err.response?.data?.message ?? 'Gagal membuat infografis';
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function update(id: number, data: Partial<Omit<AdminInfographic, 'id' | 'createdAt'>>): Promise<AdminInfographic | null> {
    isLoading.value = true;
    error.value = null;
    try {
      const updated = await updateInfographic(id, data as any);
      if (updated) {
        const index = adminInfographics.value.findIndex((i) => i.id === id);
        if (index !== -1) {
          adminInfographics.value[index] = updated;
        }
      }
      return updated;
    } catch (err: any) {
      error.value = err.response?.data?.message ?? 'Gagal memperbarui infografis';
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function remove(id: number): Promise<boolean> {
    isLoading.value = true;
    error.value = null;
    try {
      const success = await deleteInfographic(id);
      if (success) {
        const index = adminInfographics.value.findIndex((i) => i.id === id);
        if (index !== -1) {
          adminInfographics.value.splice(index, 1);
        }
      }
      return success;
    } catch (err: any) {
      error.value = err.response?.data?.message ?? 'Gagal menghapus infografis';
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  // For publishing, we update the infographic with isPublished: true
  async function publishToPublic(id: number): Promise<AdminInfographic | null> {
    return update(id, { isPublished: true });
  }

  return {
    items,
    total,
    loading,
    error: errorMsg,
    fetchAll,
    getAll,
    getById,
    create,
    update,
    remove,
    publishToPublic,
    categories,
  };
}