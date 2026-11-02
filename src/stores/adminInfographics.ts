import { ref, computed } from 'vue';
import type { ApiInfographic } from '@/api/infographic.api';
import { MOCK_INFOGRAPHICS } from '@/api/infographic.api';

export interface AdminInfographic extends ApiInfographic {
  // Same structure, but image_urls are Google Drive links
}

const adminInfographics = ref<AdminInfographic[]>([
  ...MOCK_INFOGRAPHICS.map((item: ApiInfographic) => ({ ...item })),
]);

let nextId = Math.max(...adminInfographics.value.map((i) => i.id)) + 1;

const categories = [
  'Kesehatan',
  'Pendidikan',
  'Pertanian',
  'Ekonomi',
  'Lingkungan',
  'Kependudukan',
  'Sosial',
];

export function useAdminInfographics() {
  const items = computed(() => adminInfographics.value);

  const total = computed(() => adminInfographics.value.length);

  function getAll(): AdminInfographic[] {
    return [...adminInfographics.value].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  function getById(id: number): AdminInfographic | undefined {
    return adminInfographics.value.find((i) => i.id === id);
  }

  function create(data: Omit<AdminInfographic, 'id' | 'created_at' | 'updated_at' | 'view_count'>): AdminInfographic {
    const now = new Date().toISOString();
    const newItem: AdminInfographic = {
      ...data,
      id: nextId++,
      view_count: 0,
      created_at: now,
      updated_at: now,
    };
    adminInfographics.value.unshift(newItem);
    return newItem;
  }

  function update(id: number, data: Partial<Omit<AdminInfographic, 'id' | 'created_at'>>): AdminInfographic | null {
    const index = adminInfographics.value.findIndex((i) => i.id === id);
    if (index === -1) return null;
    adminInfographics.value[index] = {
      ...adminInfographics.value[index],
      ...data,
      updated_at: new Date().toISOString(),
    };
    return adminInfographics.value[index];
  }

  function remove(id: number): boolean {
    const index = adminInfographics.value.findIndex((i) => i.id === id);
    if (index === -1) return false;
    adminInfographics.value.splice(index, 1);
    return true;
  }

  function publishToPublic() {
    // Copy admin data to public MOCK_INFOGRAPHICS (for prototype sync)
    // In real app, this would call an API to persist
    MOCK_INFOGRAPHICS.length = 0;
    MOCK_INFOGRAPHICS.push(...adminInfographics.value.map((i) => ({ ...i })));
  }

  return {
    items,
    total,
    getAll,
    getById,
    create,
    update,
    remove,
    publishToPublic,
    categories,
  };
}