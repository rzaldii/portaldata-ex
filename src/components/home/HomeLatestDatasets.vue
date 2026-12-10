<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { getLatestDatasets, type LatestDatasetItem } from '@/api/summary.api'

const latestDatasets = ref<LatestDatasetItem[]>([])
const isLoading = ref(true)
const hasError = ref(false)

async function fetchLatestDatasets() {
  isLoading.value = true
  hasError.value = false
  try {
    latestDatasets.value = await getLatestDatasets(6)
  } catch (error) {
    console.error('Failed to fetch latest datasets:', error)
    latestDatasets.value = []
    hasError.value = true
  } finally {
    isLoading.value = false
  }
}

function getCategoryTone(categoryId: number | null): string {
  if (categoryId === 16 || categoryId === 28) return 'tone-orange'
  if (categoryId === 14 || categoryId === 19 || categoryId === 23) return 'tone-green'
  if (categoryId === 17 || categoryId === 18 || categoryId === 26) return 'tone-blue'
  return 'tone-teal'
}

onMounted(fetchLatestDatasets)
</script>

<template>
  <section class="latest-section" aria-labelledby="latest-heading" :aria-busy="isLoading">
    <header class="latest-heading-row">
      <div class="latest-heading-copy">
        <h2 id="latest-heading">Dataset terbaru</h2>
        <p class="latest-description">Data yang baru dipublikasikan, siap untuk Anda jelajahi.</p>
      </div>
      <RouterLink to="/dataset" class="browse-link">
        Jelajahi semua dataset
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </RouterLink>
    </header>

    <div v-if="isLoading" class="latest-layout" role="status" aria-label="Memuat dataset terbaru">
      <div class="featured-skeleton">
        <i /><i /><i /><span />
      </div>
      <div class="latest-list">
        <div v-for="index in 5" :key="index" class="list-skeleton"><i /><span /><span /></div>
      </div>
    </div>

    <div v-else-if="latestDatasets.length" class="latest-layout">
      <RouterLink
        :to="`/dataset/${latestDatasets[0].slug}`"
        class="featured-dataset"
        :class="getCategoryTone(latestDatasets[0].kategoriId)"
      >
        <div class="featured-topline">
          <span class="new-label">Baru ditambahkan</span>
        </div>
        <div class="featured-main">
          <span class="featured-category">{{ latestDatasets[0].kategori }}</span>
          <h3>{{ latestDatasets[0].judul }}</h3>
          <p class="featured-source">{{ latestDatasets[0].sumberData || latestDatasets[0].opd }}</p>
        </div>
        <div class="featured-bottom">
          <span>Tahun data <strong>{{ latestDatasets[0].tahun || '—' }}</strong></span>
          <span class="open-dataset">Buka dataset
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </div>
      </RouterLink>

      <div v-if="latestDatasets.length > 1" class="latest-list" aria-label="Dataset lainnya yang baru ditambahkan">
        <RouterLink
          v-for="item in latestDatasets.slice(1, 6)"
          :key="item.id"
          :to="`/dataset/${item.slug}`"
          class="latest-row"
        >
          <span class="row-copy">
            <span class="row-title">{{ item.judul }}</span>
            <span class="row-meta">
              <span class="row-category" :class="getCategoryTone(item.kategoriId)">{{ item.kategori }}</span>
              <span class="row-source">{{ item.sumberData || item.opd }}</span>
            </span>
          </span>
          <svg class="row-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m7 4 6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </RouterLink>
      </div>
    </div>

    <div v-else-if="hasError" class="latest-message" role="status" aria-live="polite">
      <div class="latest-message-copy">
        <p class="latest-message-title">Dataset terbaru belum dapat dimuat.</p>
        <p>Periksa koneksi Anda, lalu coba lagi.</p>
      </div>
      <button type="button" class="retry-button" @click="fetchLatestDatasets">Coba lagi</button>
    </div>
    <div v-else class="latest-message" role="status">
      <div class="latest-message-copy">
        <p class="latest-message-title">Belum ada dataset terbaru.</p>
        <p>Silakan jelajahi seluruh katalog dataset.</p>
      </div>
      <RouterLink to="/dataset" class="retry-button">Jelajahi dataset</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.latest-section {
  margin-top: 34px;
}

.latest-heading-row {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 18px;
}

.latest-heading-copy h2 {
  margin: 0;
  color: #142c31;
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: 30px;
  font-weight: 400;
  line-height: 1.15;
}

.latest-description {
  margin: 6px 0 0;
  color: #53696c;
  font-size: 14px;
  line-height: 21px;
}

.browse-link {
  display: inline-flex;
  min-height: 44px;
  flex: 0 0 auto;
  align-items: center;
  gap: 7px;
  border-radius: 9px;
  padding: 0 12px;
  color: #12665f;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 140ms ease;
}

.browse-link:hover {
  background: #e5efec;
}

.browse-link svg,
.open-dataset svg {
  width: 18px;
  height: 18px;
  flex: 0 0 auto;
}

.latest-layout {
  display: grid;
  min-width: 0;
  min-height: 330px;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  gap: 14px;
}

.featured-dataset {
  display: flex;
  min-width: 0;
  min-height: 330px;
  flex-direction: column;
  justify-content: space-between;
  border: 1px solid #b9d3d1;
  border-radius: 18px;
  background: linear-gradient(145deg, #e2efec 0%, #d2e6e2 55%, #c3dedb 100%);
  padding: 22px 24px 18px;
  position: relative;
  color: #15383d;
  text-decoration: none;
  transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
}

.featured-dataset:hover {
  transform: translateY(-2px);
  border-color: #78aaa7;
  box-shadow: 0 12px 26px rgba(24, 67, 69, 0.1);
}

.featured-dataset:focus-visible,
.latest-row:focus-visible,
.browse-link:focus-visible,
.retry-button:focus-visible {
  outline: 2px solid #e84e20;
  outline-offset: 3px;
}

.featured-topline,
.featured-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.new-label {
  display: block;
  color: #1c5c57;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
}

.featured-main {
  padding: 28px 0;
}

.featured-category {
  display: inline-flex;
  max-width: 100%;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.58);
  padding: 5px 9px;
  color: #28565c;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
}

.featured-main h3 {
  max-width: 28ch;
  margin: 13px 0 8px;
  color: #14363c;
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: clamp(23px, 2.4vw, 31px);
  font-weight: 400;
  line-height: 1.18;
  text-wrap: pretty;
}

.featured-source {
  overflow-wrap: anywhere;
  margin: 0;
  color: #3d6264;
  font-size: 13px;
  line-height: 20px;
}

.featured-bottom {
  border-top: 1px solid rgba(40, 86, 92, 0.18);
  padding-top: 14px;
  color: #3d6264;
  font-size: 12px;
}

.featured-bottom strong {
  margin-left: 4px;
  color: #173d43;
  font-variant-numeric: tabular-nums;
}

.open-dataset {
  display: inline-flex;
  min-height: 40px;
  align-items: center;
  gap: 5px;
  color: #145e59;
  font-size: 13px;
  font-weight: 700;
}

.latest-list {
  display: grid;
  min-width: 0;
  min-height: 330px;
  grid-template-rows: repeat(5, minmax(0, 1fr));
  overflow: hidden;
  border: 1px solid #d7e3df;
  border-radius: 18px;
  background: #fff;
  padding: 4px 16px;
}

.latest-row {
  display: grid;
  position: relative;
  min-width: 0;
  min-height: 0;
  grid-template-columns: minmax(0, 1fr) 20px;
  align-items: center;
  gap: 11px;
  padding-left: 12px;
  border-bottom: 1px solid #e9efec;
  color: #173d43;
  text-decoration: none;
  transition: background-color 140ms ease;
}

.latest-row::before {
  position: absolute;
  top: 50%;
  left: 0;
  width: 3px;
  height: 24px;
  border-radius: 99px;
  background: #e84e20;
  content: '';
  transform: translateY(-50%);
  transition: height 140ms ease, background-color 140ms ease;
}

.latest-row:last-child {
  border-bottom: 0;
}

.latest-row:hover {
  background: #f5f9f7;
}

.latest-row:hover::before {
  height: 32px;
  background: #c83d17;
}

.row-copy {
  display: grid;
  min-width: 0;
  gap: 4px;
  padding: 6px 0;
}

.row-title {
  display: -webkit-box;
  overflow: hidden;
  color: #19373c;
  font-size: 14px;
  font-weight: 650;
  line-height: 19px;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.row-meta {
  display: flex;
  min-width: 0;
  align-items: center;
  overflow: hidden;
  gap: 8px;
  white-space: nowrap;
}

.row-category {
  max-width: 135px;
  overflow: hidden;
  flex: 0 1 auto;
  border-radius: 5px;
  padding: 2px 6px;
  font-size: 10px;
  font-weight: 650;
  line-height: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tone-orange .row-category { background: #fff0e9; color: #754029; }
.tone-green .row-category { background: #eaf3eb; color: #305944; }
.tone-blue .row-category { background: #eaf0f3; color: #26444f; }
.tone-teal .row-category { background: #e7f1ef; color: #28565c; }

.row-source {
  min-width: 0;
  overflow: hidden;
  color: #657b78;
  font-size: 11px;
  line-height: 16px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.row-arrow {
  width: 18px;
  height: 18px;
  color: #78928e;
  transition: transform 140ms ease, color 140ms ease;
}

.latest-row:hover .row-arrow {
  transform: translateX(2px);
  color: #17665f;
}

.featured-skeleton,
.list-skeleton {
  border: 1px solid #d7e3df;
  border-radius: 18px;
  background: #fff;
}

.featured-skeleton {
  display: flex;
  min-height: 330px;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px;
}

.featured-skeleton i,
.list-skeleton i,
.list-skeleton span {
  display: block;
  border-radius: 7px;
  background: #e6eeea;
  animation: skeleton-pulse 1.8s ease-in-out infinite;
}

.featured-skeleton i:first-child { width: 145px; height: 28px; }
.featured-skeleton i:nth-child(2) { width: 72%; height: 24px; }
.featured-skeleton i:nth-child(3) { width: 45%; height: 14px; }
.featured-skeleton span { width: 100%; height: 1px; background: #e6eeea; }

.list-skeleton {
  display: grid;
  min-height: 0;
  grid-template-columns: minmax(0, 1fr);
  align-content: center;
  gap: 7px;
  border: 0;
  border-bottom: 1px solid #e9efec;
  border-radius: 0;
  padding: 8px 12px;
}

.list-skeleton i { display: none; }
.list-skeleton span { width: 88%; height: 12px; }
.list-skeleton span:last-child { width: 62%; height: 10px; }

.latest-message {
  display: flex;
  min-height: 112px;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border: 1px solid #d7e3df;
  border-radius: 16px;
  background: #e8f0ec;
  padding: 20px 24px;
  color: #53696c;
  font-size: 14px;
  line-height: 1.5;
}

.latest-message-copy p { margin: 0; }
.latest-message-copy .latest-message-title { margin-bottom: 3px; color: #173d43; font-size: 16px; font-weight: 700; }

.retry-button {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  margin-top: 0;
  border: 1px solid #9bbeba;
  border-radius: 9px;
  background: #f8fbfa;
  padding: 0 14px;
  color: #125d59;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}

.retry-button:hover { background: #eaf4f2; }

@media (max-width: 760px) {
  .latest-layout { grid-template-columns: 1fr; }
  .latest-list { min-height: 330px; }
  .featured-dataset, .featured-skeleton { min-height: 280px; }
}

@media (max-width: 560px) {
  .latest-section { margin-top: 28px; }
  .latest-heading-row { align-items: start; flex-direction: column; gap: 8px; }
  .latest-heading-copy h2 { font-size: 27px; }
  .browse-link { margin-left: -10px; }
  .featured-dataset { min-height: 300px; padding: 18px; }
  .featured-main { padding: 22px 0; }
  .featured-main h3 { font-size: 25px; }
  .latest-list { padding-right: 10px; padding-left: 10px; }
  .latest-row { grid-template-columns: minmax(0, 1fr) 18px; gap: 8px; }
  .row-meta { gap: 4px 7px; }
  .latest-message { align-items: flex-start; flex-direction: column; gap: 12px; padding: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .featured-dataset, .latest-row, .row-arrow, .latest-row::before { transition: none; }
  .featured-dataset:hover, .row-arrow { transform: none; }
  .featured-skeleton i, .list-skeleton i, .list-skeleton span { animation: none; }
}
</style>
