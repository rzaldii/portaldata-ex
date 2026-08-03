<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ScrollReveal from '@/components/common/ScrollReveal.vue'
import StatCard from '@/components/common/StatCard.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import { categories } from '@/data/categories'
import { datasets } from '@/data/datasets'
import { dashboards } from '@/data/dashboards'

const latestDatasets = datasets.slice().sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()).slice(0, 4)

const features = [
  { title: 'Mudah Diakses', desc: 'Data terbuka yang dapat diakses oleh siapa saja, kapan saja, dan di mana saja melalui perangkat apapun.' },
  { title: 'Data Terstruktur', desc: 'Setiap dataset memiliki metadata yang mempermudah pemahaman konteks dan penggunaan data.' },
  { title: 'Visualisasi Dinamis', desc: 'Grafik dan dashboard interaktif membantu memahami pola dan tren data secara visual.' },
  { title: 'Format Terbuka', desc: 'Data tersedia dalam format CSV dan Excel yang dapat diolah dengan berbagai perangkat lunak.' },
  { title: 'Responsif', desc: 'Tampilan yang menyesuaikan di semua ukuran layar, dari desktop hingga perangkat mobile.' },
  { title: 'Mudah Dipahami', desc: 'Antarmuka yang intuitif dan informasi yang disajikan dengan bahasa yang mudah dipahami.' },
]

const categoryIcons: Record<string, string> = {
  health: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
  education: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z',
  agriculture: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064',
  food: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z',
  economy: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
  environment: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064',
  population: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  communication: 'M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0',
}

function getCategoryIcon(icon: string): string {
  return categoryIcons[icon] || categoryIcons['economy']
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

function getCategoryName(categoryId: string): string {
  return categories.find(c => c.id === categoryId)?.name || ''
}
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section
      class="pt-16 pb-16 md:pt-4 md:pb-24"
      :style="{
        backgroundColor: 'var(--bg)',
        backgroundImage: `url('/images/hero-bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1
              class="text-4xl md:text-4xl lg:text-6xl font-black leading-tight mb-6 text-[#1a1a2e]"
            >
              Data Terbuka untuk Kabupaten Malang yang
              <span class="text-primary-700">Lebih Baik</span>
            </h1>

            <p
              class="text-base md:text-lg leading-relaxed mb-8 text-[#1a1a2e] [-webkit-text-stroke:_3px_white] [paint-order:_stroke_fill]" 
            >
              PortalData menyediakan akses yang mudah terhadap berbagai dataset
              publik untuk mendukung transparansi, perencanaan, penelitian, dan
              pengambilan keputusan berbasis data.
            </p>

            <div class="flex flex-wrap gap-3">
              <RouterLink to="/dataset">
                <BaseButton variant="primary" size="lg">
                  Jelajahi Dataset
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </BaseButton>
              </RouterLink>

              <RouterLink to="/dashboard">
                <BaseButton variant="another" size="lg">
                  Lihat Dashboard
                </BaseButton>
              </RouterLink>
            </div>
          </div>

          <div class="hidden md:flex items-center justify-center p-12">
            <img
              src="/images/hero-data.png"
              alt="PortalData"
              class="w-full h-full object-cover"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-12" :style="{ backgroundColor: 'var(--bg-surface)' }">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard :value="12" label="Dataset" />
          <StatCard :value="8" label="Kategori" />
          <StatCard :value="6" label="OPD" />
          <StatCard :value="2" label="Dashboard" />
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="py-16" :style="{ backgroundColor: 'var(--bg)' }">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div class="text-center mb-10">
            <h2 class="text-2xl md:text-3xl font-bold mb-3" style="color: var(--text);">Kategori Dataset</h2>
            <p class="text-sm md:text-base" style="color: var(--text-secondary);">Jelajahi dataset berdasarkan kategori yang tersedia</p>
          </div>
        </ScrollReveal>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <ScrollReveal v-for="(cat, i) in categories" :key="cat.id">
            <RouterLink :to="`/dataset?category=${cat.slug}`">
              <BaseCard hoverable clickable>
                <div class="flex flex-col items-center text-center py-2">
                  <div
                    class="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                    :style="{ backgroundColor: 'var(--color-primary-50)' }"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                      <path stroke-linecap="round" stroke-linejoin="round" :d="getCategoryIcon(cat.icon)" />
                    </svg>
                  </div>
                  <h3 class="text-sm font-semibold mb-1" style="color: var(--text);">{{ cat.name }}</h3>
                  <p class="text-xs" style="color: var(--text-muted);">{{ cat.datasetCount }} dataset</p>
                </div>
              </BaseCard>
            </RouterLink>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <!-- Latest Datasets -->
    <section class="py-16" :style="{ backgroundColor: 'var(--bg-surface)' }">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div class="flex items-center justify-between mb-10">
            <div>
              <h2 class="text-2xl md:text-3xl font-bold mb-2" style="color: var(--text);">Dataset Terbaru</h2>
              <p class="text-sm" style="color: var(--text-secondary);">Dataset yang baru dipublikasikan</p>
            </div>
            <RouterLink to="/dataset" class="text-sm font-medium text-primary-700 hover:text-primary-800 transition-colors hidden md:block">
              Lihat Semua &rarr;
            </RouterLink>
          </div>
        </ScrollReveal>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ScrollReveal v-for="ds in latestDatasets" :key="ds.id">
            <RouterLink :to="`/dataset/${ds.slug}`">
              <BaseCard hoverable clickable>
                <div class="flex gap-4">
                  <div
                    class="w-20 h-20 md:w-28 md:h-20 shrink-0 rounded-lg flex items-center justify-center"
                    :style="{ backgroundColor: 'var(--bg-surface-2)' }"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" style="color: var(--text-muted);" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                    </svg>
                  </div>
                  <div class="min-w-0 flex-1">
                    <h3 class="text-sm font-semibold mb-1.5 line-clamp-2" style="color: var(--text);">{{ ds.title }}</h3>
                    <p class="text-xs mb-1.5" style="color: var(--text-secondary);">{{ getCategoryName(ds.categoryId) }}</p>
                    <p class="text-xs" style="color: var(--text-muted);">{{ formatDate(ds.releaseDate) }}</p>
                  </div>
                </div>
              </BaseCard>
            </RouterLink>
          </ScrollReveal>
        </div>
        <div class="mt-6 text-center md:hidden">
          <RouterLink to="/dataset" class="text-sm font-medium text-primary-700">Lihat Semua Dataset &rarr;</RouterLink>
        </div>
      </div>
    </section>

    <!-- Featured Dashboards -->
    <section class="py-16" :style="{ backgroundColor: 'var(--bg)' }">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div class="text-center mb-10">
            <h2 class="text-2xl md:text-3xl font-bold mb-3" style="color: var(--text);">Dashboard Unggulan</h2>
            <p class="text-sm md:text-base" style="color: var(--text-secondary);">Visualisasi data interaktif untuk analisis mendalam</p>
          </div>
        </ScrollReveal>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ScrollReveal v-for="dash in dashboards" :key="dash.id">
            <RouterLink :to="dash.route">
              <BaseCard hoverable clickable>
                <div
                  class="h-40 rounded-lg flex items-center justify-center mb-4"
                  :style="{ backgroundColor: 'var(--bg-surface-2)' }"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" style="color: var(--text-muted);" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 class="text-lg font-semibold mb-2" style="color: var(--text);">{{ dash.title }}</h3>
                <p class="text-sm mb-4" style="color: var(--text-secondary);">{{ dash.description }}</p>
                <span class="inline-flex items-center gap-1.5 text-sm font-medium text-primary-700">
                  Buka Dashboard
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </BaseCard>
            </RouterLink>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-16" :style="{ backgroundColor: 'var(--bg-surface)' }">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div class="text-center mb-10">
            <h2 class="text-2xl md:text-3xl font-bold mb-3" style="color: var(--text);">Keunggulan PortalData</h2>
            <p class="text-sm md:text-base" style="color: var(--text-secondary);">Dirancang untuk kemudahan akses data publik</p>
          </div>
        </ScrollReveal>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ScrollReveal v-for="(feat, i) in features" :key="i">
            <BaseCard>
              <div class="flex items-start gap-4">
                <div
                  class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  :style="{ backgroundColor: 'var(--color-primary-50)' }"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-sm font-semibold mb-1" style="color: var(--text);">{{ feat.title }}</h3>
                  <p class="text-xs leading-relaxed" style="color: var(--text-secondary);">{{ feat.desc }}</p>
                </div>
              </div>
            </BaseCard>
          </ScrollReveal>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20" :style="{ backgroundColor: 'var(--bg)' }">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div class="text-center">
            <h2 class="text-2xl md:text-3xl font-bold mb-4" style="color: var(--text);">Mulai Jelajahi Data Sekarang</h2>
            <p class="text-base mb-8 max-w-2xl mx-auto" style="color: var(--text-secondary);">
              Temukan dataset publik yang Anda butuhkan untuk riset, analisis, atau pengambilan keputusan.
            </p>
            <RouterLink to="/dataset">
              <BaseButton variant="primary" size="lg">Jelajahi Dataset</BaseButton>
            </RouterLink>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </div>
</template>
