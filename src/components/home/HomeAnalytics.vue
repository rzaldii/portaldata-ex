<script setup lang="ts">
import type { SummaryStats } from '@/api/summary.api'

defineProps<{
  summary: SummaryStats | null
  isLoading: boolean
}>()

const metrics = [
  { id: 'visitors', label: 'Pengunjung', key: 'totalVisitors' },
  { id: 'publications', label: 'Publikasi Dokumen', key: 'totalPublications' },
  { id: 'datasets', label: 'Dataset', key: 'totalDatasets' },
] as const
</script>

<template>
  <div class="hero-metrics" role="group" aria-label="Ringkasan portal" :aria-busy="isLoading">
    <article v-for="metric in metrics" :key="metric.id" class="hero-metric" :class="`hero-metric-${metric.id}`">
      <svg v-if="metric.id === 'visitors'" class="metric-watermark" viewBox="0 0 104 104" fill="none" aria-hidden="true">
        <circle cx="52" cy="33" r="16" stroke="currentColor" stroke-width="5" />
        <path d="M19 88c2-20 14-31 33-31s31 11 33 31M13 82c1-12 7-20 18-24M91 82c-1-12-7-20-18-24" stroke="currentColor" stroke-width="5" stroke-linecap="round" />
      </svg>
      <svg v-else-if="metric.id === 'publications'" class="metric-watermark" viewBox="0 0 104 104" fill="none" aria-hidden="true">
        <path d="M29 17h33l17 17v53H29V17Z" stroke="currentColor" stroke-width="5" stroke-linejoin="round" />
        <path d="M61 18v18h17M40 51h28M40 63h28M40 75h18" stroke="currentColor" stroke-width="5" stroke-linecap="round" />
      </svg>
      <svg v-else class="metric-watermark" viewBox="0 0 104 104" fill="none" aria-hidden="true">
        <ellipse cx="52" cy="27" rx="31" ry="12" stroke="currentColor" stroke-width="5" />
        <path d="M21 27v48c0 7 14 13 31 13s31-6 31-13V27M21 51c0 7 14 13 31 13s31-6 31-13" stroke="currentColor" stroke-width="5" />
      </svg>
      <p class="metric-value" :class="{ 'metric-value-unavailable': !isLoading && !summary }">
        {{ isLoading ? '—' : (summary?.[metric.key].toLocaleString('id-ID') ?? 'Tidak tersedia') }}
      </p>
      <p class="metric-label">{{ metric.label }}</p>
    </article>
  </div>
</template>

<style scoped>
.hero-metrics {
  display: grid;
  grid-template-columns: 150fr 153fr 157fr;
  min-width: 0;
  height: 136px;
}

.hero-metric {
  position: relative;
  min-width: 0;
  overflow: hidden;
  padding-top: 27px;
}

.hero-metric + .hero-metric {
  border-left: 1px solid rgba(104, 143, 147, 0.4);
  padding-left: 14px;
}

.metric-watermark {
  position: absolute;
  top: 16px;
  right: 0;
  width: 104px;
  height: 104px;
  color: #4e9090;
  opacity: 0.13;
}

.metric-value,
.metric-label {
  position: relative;
  z-index: 1;
  margin: 0;
  white-space: nowrap;
}

.metric-value {
  color: #163a44;
  font-family: var(--font-display, 'DM Serif Display', Georgia, serif);
  font-size: clamp(34px, 3.8vw, 49px);
  font-weight: 400;
  line-height: 55px;
  font-variant-numeric: tabular-nums;
}

.metric-value-unavailable {
  max-width: 12ch;
  padding-top: 14px;
  color: #25474a;
  font-family: var(--font-sans, Inter, ui-sans-serif, sans-serif);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
  white-space: normal;
}

.metric-label {
  margin-top: 4px;
  color: #25474a;
  font-size: 15px;
  line-height: 21px;
}

@media (max-width: 1023px) {
  .hero-metrics {
    width: 100%;
  }
}

@media (max-width: 639px) {
  .hero-metrics {
    height: auto;
    min-height: 88px;
  }

  .hero-metric {
    padding: 16px 6px 8px 0;
  }

  .hero-metric + .hero-metric {
    padding-left: 8px;
  }

  .metric-value {
    font-size: clamp(21px, 7vw, 32px);
    line-height: 36px;
  }

  .metric-value.metric-value-unavailable {
    padding-top: 8px;
    font-size: 12px;
    line-height: 1.35;
  }

  .metric-label {
    white-space: normal;
    font-size: 12px;
    line-height: 14px;
  }

  .metric-watermark {
    top: 8px;
    right: 0;
    width: 68px;
    height: 68px;
  }
}
</style>
