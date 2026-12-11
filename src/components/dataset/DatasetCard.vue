<script setup lang="ts">
import type { Dataset } from '@/types'
import BaseCard from '@/components/base/BaseCard.vue'
import { categories } from '@/data/categories'
// import { agencies } from '@/data/agencies'

defineProps<{
  dataset: Dataset
}>()

function getCategoryName(dataset: Dataset): string {
  if (dataset.categoryName) return dataset.categoryName;
  const found = categories.find(c => c.slug === dataset.categoryId || c.id === dataset.categoryId);
  return found ? found.name : 'Umum';
}

function getCategoryImage(dataset: Dataset): string {
  const catSlug = (dataset.categoryId || '').toLowerCase();
  const catName = (dataset.categoryName || '').toLowerCase();
  
  const found = categories.find(c => 
    c.slug.toLowerCase() === catSlug || 
    c.name.toLowerCase() === catName || 
    c.id === catSlug ||
    c.name.toLowerCase().includes(catName) ||
    catName.includes(c.name.toLowerCase())
  );
  if (found && found.image) return found.image;

  // Fallback keyword mapping
  const text = `${catSlug} ${catName} ${dataset.title}`.toLowerCase();
  if (text.includes('kesehatan') || text.includes('rsud') || text.includes('medis')) return '/images/categories/health.png';
  if (text.includes('pendidikan') || text.includes('sekolah') || text.includes('guru')) return '/images/categories/education.png';
  if (text.includes('ekonomi') || text.includes('umkm') || text.includes('keuangan') || text.includes('harga')) return '/images/categories/economy.png';
  if (text.includes('pertanian') || text.includes('pangan') || text.includes('tani') || text.includes('peternakan')) return '/images/categories/agriculture.png';
  if (text.includes('kependudukan') || text.includes('penduduk') || text.includes('kerja')) return '/images/categories/employee.png';
  if (text.includes('pariwisata') || text.includes('wisata') || text.includes('transportasi') || text.includes('komunikasi')) return '/images/categories/destination.png';
  if (text.includes('pemerintahan')) return '/images/categories/government.png';
  if (text.includes('lingkungan')) return '/images/categories/environment.png';
  if (text.includes('industri') || text.includes('energi')) return '/images/categories/factory.png';
  if (text.includes('kecamatan')) return '/images/categories/cityscape.png';
  if (text.includes('kelurahan')) return '/images/categories/village.png';

  return '/images/categories/notes.png';
}

// function getAgencyName(id: string): string {
//   return agencies.find(a => a.id === id)?.name || ''
// }

function formatDate(dateStr: string): string {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })
}
</script>

<template>
  <RouterLink :to="`/dataset/${dataset.slug}`">
    <BaseCard hoverable clickable>
      <div class="flex items-center gap-3 md:gap-4 py-2 px-2">
        <div
          class="w-24 h-full md:w-28 md:h-full p-3 md:p-4 rounded-lg flex items-center justify-center">
          <img :src="getCategoryImage(dataset)" alt="Category" class="h-full w-full object-contain">
        </div>
        <div class="min-w-0 flex-1">
          <h3 class="font-display text-md md:text-xl leading-7 text-[#2d3340] mb-1.5 line-clamp-2">{{ dataset.title }}</h3>
          <div class="flex flex-col gap-0.5 text-sm text-[#6b6b65]">
            <span class="text-xs md:text-sm inline-flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-[#4e9090]" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              {{ getCategoryName(dataset) }}
            </span>
            <span class="text-xs md:text-sm inline-flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-[#4e9090]" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              {{ dataset.sumberData }}
            </span>
            <span class="text-xs md:text-sm inline-flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-[#4e9090]" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {{ formatDate(dataset.releaseDate) }}
            </span>
          </div>
        </div>
      </div>
    </BaseCard>
  </RouterLink>
</template>
