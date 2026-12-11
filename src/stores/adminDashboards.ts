import { ref, computed } from 'vue';
import {
  createDashboard,
  deleteDashboard,
  getDashboards,
  toggleDashboardStatus,
  updateDashboard,
} from '@/api/dashboard.api';
import type {
  DashboardApi,
  CreateDashboardInput,
  UpdateDashboardInput,
} from '@/api/dashboard.api';

const dashboards = ref<DashboardApi[]>([]);
const isLoading = ref(false);
const error = ref<string | null>(null);

async function fetchAll(params?: {
  page?: number;
  perPage?: number;
  search?: string;
  status?: string;
}): Promise<void> {
  isLoading.value = true;
  error.value = null;
  try {
    const response = await getDashboards({
      page: params?.page?.toString() ?? '1',
      perPage: params?.perPage?.toString() ?? '15',
      search: params?.search,
      status: params?.status,
      // Cache-buster agar browser tidak mengembalikan 304 (Not Modified)
      // setelah create/update/delete.
      _t: Date.now().toString(),
    });
    dashboards.value = response.data;
  } catch (err: any) {
    error.value = err.response?.data?.message ?? 'Gagal memuat dashboard';
    console.error('Error fetching dashboards:', err);
  } finally {
    isLoading.value = false;
  }
}

function getAll(): DashboardApi[] {
  return [...dashboards.value].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

function getById(id: number): DashboardApi | undefined {
  return dashboards.value.find((i) => i.id === id);
}

async function create(data: CreateDashboardInput): Promise<DashboardApi> {
  isLoading.value = true;
  error.value = null;
  try {
    const newItem = await createDashboard(data);
    dashboards.value.unshift(newItem);
    return newItem;
  } catch (err: any) {
    error.value = err.response?.data?.message ?? 'Gagal membuat dashboard';
    throw err;
  } finally {
    isLoading.value = false;
  }
}

async function update(
  id: number,
  data: Partial<Omit<DashboardApi, 'id' | 'createdAt'>>
): Promise<DashboardApi | null> {
  isLoading.value = true;
  error.value = null;
  try {
    const updated = await updateDashboard(id, data as UpdateDashboardInput);
    if (updated) {
      const index = dashboards.value.findIndex((i) => i.id === id);
      if (index !== -1) {
        dashboards.value[index] = updated;
      }
    }
    return updated;
  } catch (err: any) {
    error.value = err.response?.data?.message ?? 'Gagal memperbarui dashboard';
    throw err;
  } finally {
    isLoading.value = false;
  }
}

async function remove(id: number): Promise<boolean> {
  isLoading.value = true;
  error.value = null;
  try {
    const success = await deleteDashboard(id);
    if (success) {
      const index = dashboards.value.findIndex((i) => i.id === id);
      if (index !== -1) {
        dashboards.value.splice(index, 1);
      }
    }
    return success;
  } catch (err: any) {
    error.value = err.response?.data?.message ?? 'Gagal menghapus dashboard';
    throw err;
  } finally {
    isLoading.value = false;
  }
}

async function toggleStatus(id: number, status: boolean): Promise<DashboardApi | null> {
  isLoading.value = true;
  error.value = null;
  try {
    const updated = await toggleDashboardStatus(id, status);
    if (updated) {
      const index = dashboards.value.findIndex((i) => i.id === id);
      if (index !== -1) {
        dashboards.value[index] = updated;
      }
    }
    return updated;
  } catch (err: any) {
    error.value = err.response?.data?.message ?? 'Gagal mengubah status dashboard';
    throw err;
  } finally {
    isLoading.value = false;
  }
}

export function useAdminDashboards() {
  const items = computed(() => dashboards.value);
  const loading = computed(() => isLoading.value);
  const errorMsg = computed(() => error.value);

  return {
    items,
    loading,
    error: errorMsg,
    fetchAll,
    getAll,
    getById,
    create,
    update,
    remove,
    toggleStatus,
  };
}
