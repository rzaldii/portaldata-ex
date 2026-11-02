import { ref, computed } from 'vue';
import { categories as initialCategories } from '@/data/categories';
import type { Category } from '@/types';

const adminCategories = ref<Category[]>([
  ...initialCategories.map((cat) => ({ ...cat })),
]);

let nextIdNum = Math.max(...adminCategories.value.map((c) => parseInt(c.id.split('-')[1] || '0'))) + 1;

export function useAdminCategories() {
  const items = computed(() => adminCategories.value);

  const total = computed(() => adminCategories.value.length);

  function getAll(): Category[] {
    return [...adminCategories.value].sort((a, b) => a.name.localeCompare(b.name));
  }

  function getById(id: string): Category | undefined {
    return adminCategories.value.find((c) => c.id === id);
  }

  function generateSlug(name: string): string {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  function create(data: Omit<Category, 'id'>): Category {
    const baseSlug = generateSlug(data.name);
    let slug = baseSlug;
    let counter = 1;
    while (adminCategories.value.some((c) => c.slug === slug)) {
      slug = `${baseSlug}-${counter++}`;
    }

    const newItem: Category = {
      ...data,
      slug,
      id: `cat-${nextIdNum++}`,
    };
    adminCategories.value.unshift(newItem);
    return newItem;
  }

  function update(id: string, data: Partial<Omit<Category, 'id'>>): Category | null {
    const index = adminCategories.value.findIndex((c) => c.id === id);
    if (index === -1) return null;

    let slug = data.slug ?? adminCategories.value[index].slug;
    if (data.name && data.name !== adminCategories.value[index].name) {
      const baseSlug = generateSlug(data.name);
      slug = baseSlug;
      let counter = 1;
      while (adminCategories.value.some((c) => c.slug === slug && c.id !== id)) {
        slug = `${baseSlug}-${counter++}`;
      }
    }

    adminCategories.value[index] = {
      ...adminCategories.value[index],
      ...data,
      slug,
    };
    return adminCategories.value[index];
  }

  function remove(id: string): boolean {
    const index = adminCategories.value.findIndex((c) => c.id === id);
    if (index === -1) return false;
    adminCategories.value.splice(index, 1);
    return true;
  }

  function publishToPublic() {
    // In real app, this would call an API to persist
    // For prototype, we just log
    console.log('Publishing categories to public:', adminCategories.value);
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
  };
}