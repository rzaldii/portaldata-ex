<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { BarChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'
import { GridComponent, TooltipComponent } from 'echarts/components'
import type { EChartsOption } from 'echarts'
import { getUmkmProductInsights, type UmkmProductInsights } from '@/api/umkmCatalog.api'

use([CanvasRenderer, BarChart, GridComponent, TooltipComponent])

const props = defineProps<{ search: string; marketplace: string }>()
const insights = ref<UmkmProductInsights | null>(null)
const isLoading = ref(true)
const errorMessage = ref('')
const palette = ref({ text: '#303841', muted: '#64736d', grid: '#e4ebe6' })
let debounceTimer: ReturnType<typeof setTimeout> | undefined
let themeObserver: MutationObserver | undefined
let requestSequence = 0

function readTheme() {
  const styles = getComputedStyle(document.documentElement)
  palette.value = {
    text: styles.getPropertyValue('--text').trim() || '#303841',
    muted: styles.getPropertyValue('--text-muted').trim() || '#64736d',
    grid: styles.getPropertyValue('--border').trim() || '#e4ebe6',
  }
}

async function fetchInsights() {
  const currentRequest = ++requestSequence
  isLoading.value = true
  errorMessage.value = ''
  try {
    insights.value = await getUmkmProductInsights({
      search: props.search.trim() || undefined,
      marketplace: props.marketplace,
    })
  } catch (error) {
    if (currentRequest !== requestSequence) return
    console.error('Failed to load UMKM product insights:', error)
    errorMessage.value = 'Ringkasan grafik belum dapat dimuat.'
  } finally {
    if (currentRequest === requestSequence) isLoading.value = false
  }
}

watch(() => [props.search, props.marketplace], () => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchInsights, 300)
}, { immediate: true })

onMounted(() => {
  readTheme()
  themeObserver = new MutationObserver(readTheme)
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] })
})

onUnmounted(() => {
  clearTimeout(debounceTimer)
  themeObserver?.disconnect()
})

const metricCards = computed(() => {
  if (!insights.value) return []
  const { totals } = insights.value
  return [
    { label: 'Produk terdata', value: formatCount(totals.products), detail: 'sesuai filter katalog' },
    { label: 'Toko terdata', value: formatCount(totals.stores), detail: 'dari data yang tercatat' },
    { label: 'Akumulasi terjual', value: formatCount(totals.soldCount), detail: 'angka listing marketplace' },
    { label: 'Rata-rata rating', value: totals.averageRating ? totals.averageRating.toFixed(2) : '—', detail: 'dari produk yang memiliki rating' },
  ]
})

function formatCount(value: number): string {
  return new Intl.NumberFormat('id-ID', { notation: value >= 100_000 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(value)
}

const topProductsOption = computed<EChartsOption>(() => ({
  animationDuration: 420,
  grid: { left: 12, right: 62, top: 10, bottom: 12, containLabel: true },
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: value => `${formatCount(Number(value))} terjual` },
  xAxis: { type: 'value', axisLabel: { color: palette.value.muted, formatter: (value: number) => formatCount(value) }, splitLine: { lineStyle: { color: palette.value.grid } } },
  yAxis: { type: 'category', inverse: true, data: insights.value?.topProducts.map(item => item.name) ?? [], axisTick: { show: false }, axisLine: { show: false }, axisLabel: { color: palette.value.text, width: 180, overflow: 'truncate', fontSize: 12 } },
  series: [{ type: 'bar', data: insights.value?.topProducts.map(item => item.soldCount) ?? [], barMaxWidth: 22, itemStyle: { color: '#d77749', borderRadius: [0, 7, 7, 0] }, label: { show: true, position: 'right', color: palette.value.text, formatter: params => formatCount(Number(params.value)) } }],
}))

const priceOption = computed<EChartsOption>(() => ({
  animationDuration: 420,
  grid: { left: 8, right: 12, top: 20, bottom: 12, containLabel: true },
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: value => `${formatCount(Number(value))} produk` },
  xAxis: { type: 'category', data: insights.value?.priceRanges.map(item => item.label) ?? [], axisTick: { show: false }, axisLine: { lineStyle: { color: palette.value.grid } }, axisLabel: { color: palette.value.muted, fontSize: 10, interval: 0 } },
  yAxis: { type: 'value', minInterval: 1, axisLabel: { color: palette.value.muted }, splitLine: { lineStyle: { color: palette.value.grid } } },
  series: [{ type: 'bar', data: insights.value?.priceRanges.map(item => item.count) ?? [], barMaxWidth: 38, itemStyle: { color: '#3d8172', borderRadius: [6, 6, 0, 0] }, label: { show: true, position: 'top', color: palette.value.text, fontSize: 11 } }],
}))

const ratingOption = computed<EChartsOption>(() => ({
  animationDuration: 420,
  grid: { left: 8, right: 12, top: 20, bottom: 12, containLabel: true },
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: value => `${formatCount(Number(value))} produk` },
  xAxis: { type: 'category', data: insights.value?.ratingRanges.map(item => item.label) ?? [], axisTick: { show: false }, axisLine: { lineStyle: { color: palette.value.grid } }, axisLabel: { color: palette.value.muted, fontSize: 11, interval: 0 } },
  yAxis: { type: 'value', minInterval: 1, axisLabel: { color: palette.value.muted }, splitLine: { lineStyle: { color: palette.value.grid } } },
  series: [{ type: 'bar', data: insights.value?.ratingRanges.map(item => item.count) ?? [], barMaxWidth: 38, itemStyle: { color: '#738c55', borderRadius: [6, 6, 0, 0] }, label: { show: true, position: 'top', color: palette.value.text, fontSize: 11 } }],
}))
</script>

<template>
  <section class="insights" aria-labelledby="umkm-insights-title" :aria-busy="isLoading">
    <header class="insights-header">
      <div>
        <h2 id="umkm-insights-title" class="font-display">Statistik Produk UMKM</h2>
        <p class="intro">Ringkasan mengikuti pencarian dan marketplace yang sedang dipilih.</p>
      </div>
      <span v-if="marketplace !== 'semua'" class="active-filter">{{ marketplace }}</span>
    </header>

    <div v-if="isLoading && !insights" class="metric-grid" role="status" aria-label="Memuat ringkasan katalog">
      <div v-for="n in 4" :key="n" class="metric-skeleton" />
    </div>
    <div v-else-if="errorMessage" class="insight-message" role="status" aria-live="polite">
      <span>{{ errorMessage }}</span>
      <button type="button" @click="fetchInsights">Coba lagi</button>
    </div>
    <template v-else-if="insights && insights.totals.products > 0">
      <div class="metric-grid" role="list" aria-label="Ringkasan produk dan toko">
        <article v-for="metric in metricCards" :key="metric.label" class="metric-card" role="listitem">
          <p>{{ metric.label }}</p>
          <strong>{{ metric.value }}</strong>
          <span>{{ metric.detail }}</span>
        </article>
      </div>

      <div class="chart-grid">
        <article class="chart-card top-products-card">
          <div class="chart-heading">
            <div><h3>Produk paling banyak terjual</h3><p>5 produk dengan jumlah terjual tertinggi</p></div>
          </div>
          <VChart role="img" aria-label="Grafik lima produk dengan jumlah penjualan tertinggi" :option="topProductsOption" autoresize class="top-products-chart" />
          <ul class="sr-only"><li v-for="item in insights.topProducts" :key="item.id">{{ item.name }}: {{ formatCount(item.soldCount) }} terjual di {{ item.marketplace }}</li></ul>
        </article>

        <article class="chart-card">
          <div class="chart-heading"><div><h3>Rentang harga produk</h3><p>Jumlah produk pada setiap rentang harga</p></div></div>
          <VChart role="img" aria-label="Grafik distribusi jumlah produk berdasarkan rentang harga" :option="priceOption" autoresize class="small-chart" />
        </article>

        <article class="chart-card">
          <div class="chart-heading"><div><h3>Distribusi rating</h3><p>Rating produk yang tersedia di marketplace</p></div></div>
          <VChart role="img" aria-label="Grafik distribusi rating produk" :option="ratingOption" autoresize class="small-chart" />
        </article>
      </div>
      <p class="data-note">Angka terjual adalah akumulasi yang tercatat pada listing saat data dikumpulkan. Data stok, omzet aktual, dan riwayat penjualan harian belum tersedia.</p>
    </template>
    <div v-else-if="insights" class="insight-message">Tidak ada data grafik untuk filter yang dipilih.</div>
  </section>
</template>

<style scoped>
.insights { margin-top: 40px; border-top: 1px solid var(--border); padding-top: 30px; color: var(--text); }
.insights-header { display:flex; align-items:end; justify-content:space-between; gap:16px; margin-bottom:20px; }
.insights-header h2 { margin:0 0 8px; color:var(--text); font-size:30px; font-weight:600; line-height:36px; letter-spacing:-.75px; }
.intro { margin:0; color:#6b6b65; font-size:14px; line-height:1.5; }
.active-filter { display:inline-flex; min-height:34px; align-items:center; border:1px solid var(--border); border-radius:999px; background:var(--card-bg); padding:0 12px; color:var(--text-secondary); font-size:12px; font-weight:700; text-transform:capitalize; }
.metric-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; margin-bottom:16px; }
.metric-card,.chart-card,.metric-skeleton { border:1px solid var(--border); border-radius:16px; background:var(--card-bg); }
.metric-card { min-width:0; padding:16px 18px; box-shadow:0 3px 12px rgba(24,54,46,.035); }
.metric-card p { margin:0; color:var(--text-muted); font-size:12px; font-weight:650; }
.metric-card strong { display:block; overflow:hidden; margin-top:8px; color:var(--text); font-size:clamp(22px,2.4vw,30px); font-variant-numeric:tabular-nums; line-height:1.1; text-overflow:ellipsis; white-space:nowrap; }
.metric-card span { display:block; margin-top:8px; color:var(--text-secondary); font-size:11px; line-height:1.4; }
.chart-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
.chart-card { min-width:0; padding:18px 18px 12px; }
.top-products-card { grid-column:1 / -1; }
.chart-heading { display:flex; align-items:center; justify-content:space-between; gap:12px; }
.chart-heading h3 { margin:0; color:var(--text); font-size:16px; font-weight:700; line-height:1.35; }
.chart-heading p { margin:4px 0 0; color:var(--text-muted); font-size:12px; line-height:1.4; }
.top-products-chart { width:100%; height:260px; margin-top:8px; }
.small-chart { width:100%; height:250px; margin-top:8px; }
.data-note { margin:12px 2px 0; color:var(--text-muted); font-size:12px; line-height:1.5; }
.metric-skeleton { height:112px; background:linear-gradient(100deg,rgba(120,140,130,.08) 25%,rgba(120,140,130,.16) 45%,rgba(120,140,130,.08) 65%); background-size:200% 100%; animation:shimmer 1.3s linear infinite; }
.insight-message { display:flex; min-height:72px; align-items:center; justify-content:space-between; gap:12px; border:1px solid var(--border); border-radius:14px; background:var(--card-bg); padding:16px 18px; color:var(--text-secondary); font-size:14px; }
.insight-message button { min-height:42px; border:1px solid var(--border); border-radius:9px; background:transparent; padding:0 13px; color:var(--primary-700); font-weight:700; cursor:pointer; }
.insight-message button:hover { background:rgba(61,129,114,.08); }
@keyframes shimmer { to { background-position-x:-200%; } }
@media(max-width:800px) { .metric-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } .chart-grid { grid-template-columns:1fr; } .top-products-card { grid-column:auto; } }
@media(max-width:520px) { .insights { margin-top:32px; padding-top:24px; } .insights-header { align-items:flex-start; flex-direction:column; } .insights-header h2 { font-size:26px; line-height:32px; } .metric-grid { gap:9px; } .metric-card { padding:14px 13px; } .metric-card span { min-height:30px; } .chart-card { padding:15px 12px 8px; } .top-products-chart { height:245px; } .small-chart { height:235px; } }
@media(prefers-reduced-motion:reduce) { .metric-skeleton { animation:none; } }
</style>
