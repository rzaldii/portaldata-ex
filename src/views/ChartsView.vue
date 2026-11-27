<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import PageContainer from '@/components/layout/PageContainer.vue'
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import LoadingState from '@/components/common/LoadingState.vue'
import CategoryBarChart from '@/components/chart/CategoryBarChart.vue'
import YearTrendChart from '@/components/chart/YearTrendChart.vue'
import TopOpdChart from '@/components/chart/TopOpdChart.vue'
// import SourceDonutChart from '@/components/chart/SourceDonutChart.vue'
import {
  getChartSummary,
  getChartByCategory,
  getChartByYear,
  getChartTopOpd,
  getChartYears,
  getChartBySource,
  getChartNarrative,
  type DatasetStatsSummary,
  type CategoryStats,
  type YearStats,
  type OpdStats,
  type SourceStats,
} from '@/api/chart.api'

const breadcrumbs = [{ label: 'Beranda', to: '/' }, { label: 'Grafik' }]

const summary = ref<DatasetStatsSummary | null>(null)
const byCategory = ref<CategoryStats[]>([])
const byYear = ref<YearStats[]>([])
const topOpd = ref<OpdStats[]>([])
const bySource = ref<SourceStats[]>([])
const allCategories = ref<CategoryStats[]>([])
const years = ref<number[]>([])

const selectedYear = ref('')
const selectedCategory = ref('')
const apiFilteredNarrative = ref('')

const isLoading = ref(true)
const isChartLoading = ref(false)
const hasError = ref(false)

const yearOptions = computed(() => [
  { value: '', label: 'Semua Tahun' },
  ...years.value.map((year) => ({ value: String(year), label: String(year) })),
])

const categoryOptions = computed(() => [
  { value: '', label: 'Semua Kategori' },
  ...allCategories.value
    .filter((item) => item.kategoriId != null)
    .map((item) => ({ value: String(item.kategoriId), label: item.kategori })),
])

const tahunRange = computed(() => {
  const data = summary.value
  if (!data || data.tahunTerlama == null || data.tahunTerbaru == null) return '-'
  return `${data.tahunTerlama} – ${data.tahunTerbaru}`
})

const filterLabelCategory = computed(() => {
  if (selectedYear.value) return `Tahun ${selectedYear.value}`
  return 'Semua Tahun'
})

const filterLabelTrend = computed(() => {
  if (selectedCategory.value) {
    const cat = allCategories.value.find((c) => String(c.kategoriId) === selectedCategory.value)
    if (cat) return `Kategori ${cat.kategori}`
  }
  return 'Semua Kategori'
})

const totalKategori = computed(() => {
  const unique = Array.from(
    new Map(allCategories.value.map((c) => [c.kategori, c])).values()
  )
  return unique.filter((c) => c.kategoriId != null).length
})

const kpiNarrative = computed(() => {
  const s = summary.value
  if (!s) return ''
  const tahunTerlama = s.tahunTerlama ?? '-'
  const tahunTerbaru = s.tahunTerbaru ?? '-'
  return `Total ${s.totalDataset} dataset tersebar di ${totalKategori.value} kategori, ${s.totalSumberData} sumber data, dan ${s.totalTahun} tahun (dari ${tahunTerlama} hingga ${tahunTerbaru}).`
})

const selectedCategoryName = computed(() => {
  if (!selectedCategory.value) return ''
  return (
    allCategories.value.find((c) => String(c.kategoriId) === selectedCategory.value)?.kategori ??
    selectedCategory.value
  )
})

const kpiNarrativeFiltered = computed(() => {
  if (apiFilteredNarrative.value) return apiFilteredNarrative.value
  const yearPart = selectedYear.value ? `tahun ${selectedYear.value} ` : ''
  const catPart = selectedCategoryName.value ? `kategori ${selectedCategoryName.value} ` : ''
  const scope = yearPart || catPart ? `pada filter ${yearPart}${catPart}`.trimEnd() : 'secara keseluruhan'
  return `Data ${scope} menampilkan ${byCategory.value.length} kategori dalam distribusi.`
})

const filterLabelTopOpd = computed(() => {
  if (selectedYear.value) return `Tahun ${selectedYear.value}`
  return 'Semua Tahun'
})

// const filterLabelSource = 'Semua Data'

const hasFilter = computed(() => Boolean(selectedYear.value || selectedCategory.value))

async function loadByCategory() {
  isChartLoading.value = true
  try {
    byCategory.value = (await getChartByCategory(selectedYear.value)) ?? []
  } catch (error) {
    console.error('Gagal memuat grafik kategori:', error)
    byCategory.value = []
  } finally {
    isChartLoading.value = false
  }
}

async function loadByYear() {
  try {
    byYear.value = (await getChartByYear(selectedCategory.value)) ?? []
  } catch (error) {
    console.error('Gagal memuat grafik tahun:', error)
    byYear.value = []
  }
}

async function loadTopOpd() {
  try {
    topOpd.value = (await getChartTopOpd(10, selectedYear.value || undefined)) ?? []
  } catch (error) {
    console.error('Gagal memuat grafik OPD:', error)
    topOpd.value = []
  }
}

async function loadNarrative() {
  if (!hasFilter.value) {
    apiFilteredNarrative.value = ''
    return
  }
  try {
    apiFilteredNarrative.value = await getChartNarrative({
      tahun: selectedYear.value || undefined,
      kategoriId: selectedCategory.value || undefined,
    })
  } catch (error) {
    console.error('Gagal memuat narasi grafik:', error)
    apiFilteredNarrative.value = ''
  }
}

async function loadInitial() {
  isLoading.value = true
  hasError.value = false

  try {
    const [summaryData, yearsData, categoryData, sourceData] = await Promise.all([
      getChartSummary(),
      getChartYears(),
      getChartByCategory(),
      getChartBySource(),
    ])

    summary.value = summaryData
    years.value = yearsData ?? []
    byCategory.value = categoryData ?? []
    allCategories.value = categoryData ?? []
    bySource.value = sourceData ?? []

    await Promise.all([loadByYear(), loadTopOpd()])
  } catch (error) {
    console.error('Gagal memuat data grafik:', error)
    hasError.value = true
  } finally {
    isLoading.value = false
  }
}

function resetFilters() {
  selectedYear.value = ''
  selectedCategory.value = ''
}

watch(selectedYear, () => {
  loadByCategory()
  loadTopOpd()
})

watch(selectedCategory, loadByYear)

watch([selectedYear, selectedCategory], loadNarrative)

onMounted(loadInitial)
</script>

<template>
  <div class="min-h-[calc(100dvh-52px)] bg-[#e8e7e4]">
    <PageContainer>
      <AppBreadcrumb :items="breadcrumbs" />

      <div class="mb-8">
        <h1 class="mb-2 font-display text-[32px] leading-[1.2] tracking-[-0.8px] text-ink md:text-[40px]">
          Grafik Data
        </h1>
        <p class="text-sm text-[#6b6b65] dark:text-[#b3b2ab]">
          Visualisasi grafik dataset berdasarkan kategori, tahun, OPD, dan sumber data.
        </p>
      </div>

      <!-- States -->
      <LoadingState v-if="isLoading" type="detail" />

      <div v-else-if="hasError" class="rounded-xl border border-[#e8e7e4] bg-white dark:border-[#2e323b] dark:bg-[#1c1f26]">
        <ErrorState message="Data grafik belum dapat dimuat." @retry="loadInitial" />
      </div>

      <template v-else>
        <!-- KPI -->
        <div class="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4 text-center">
          <div class="rounded-xl border border-[#e8e7e4] bg-white p-4 dark:border-[#2e323b] py-4 md:py-8">
            <div class="font-display text-2xl leading-tight text-primary-500 dark:text-[#e8e7e4]">
              {{ summary?.totalDataset ?? 0 }}
            </div>
            <div class="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#6b6b65]">
              Total Dataset
            </div>
          </div>
          <div class="rounded-xl border border-[#e8e7e4] bg-white p-4 dark:border-[#2e323b] py-4 md:py-8">
            <div class="font-display text-2xl leading-tight text-primary-500 dark:text-[#e8e7e4]">
              {{ totalKategori }}
            </div>
            <div class="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#6b6b65]">
              Kategori
            </div>
          </div>
          <div class="rounded-xl border border-[#e8e7e4] bg-white p-4 dark:border-[#2e323b] py-4 md:py-8">
            <div class="font-display text-2xl leading-tight text-primary-500 dark:text-[#e8e7e4]">
              {{ tahunRange }}
            </div>
            <div class="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#6b6b65]">
              Rentang Tahun
            </div>
          </div>
          <div class="rounded-xl border border-[#e8e7e4] bg-white p-4 dark:border-[#2e323b] py-4 md:py-8">
            <div class="font-display text-2xl leading-tight text-primary-500 dark:text-[#e8e7e4]">
              {{ summary?.totalSumberData ?? 0 }}
            </div>
            <div class="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#6b6b65]">
              Sumber Data
            </div>
          </div>
        </div>

      <!-- Filters -->
      <div class="sticky top-[52px] z-20 mb-6 grid grid-cols-1 gap-3 rounded-xl border border-[#e8e7e4] bg-white p-4 shadow-sm dark:border-[#2e323b] dark:bg-[#1c1f26] sm:grid-cols-3">
          <BaseSelect v-model="selectedYear" :options="yearOptions" />
          <BaseSelect v-model="selectedCategory" :options="categoryOptions" />
          <BaseButton variant="outline" class="w-full" @click="resetFilters">Reset Filter</BaseButton>
        </div>

        <div v-if="isChartLoading" class="mb-3 text-xs text-[#9a9a95] dark:text-[#8a897f]">
          Memuat grafik…
        </div>

        <!-- Narrative -->
        <div class="rounded-xl border border-[#e8e7e4] bg-white p-5 dark:border-[#2e323b] dark:bg-[#1c1f26] mb-6">
          <h3 class="mb-3 font-display text-lg text-ink dark:text-[#e8e7e4]">Ringkasan Naratif</h3>
          <p
            v-if="(hasFilter ? kpiNarrativeFiltered : kpiNarrative)"
            class="text-sm leading-relaxed text-[#6b6b65] dark:text-[#b3b2ab]"
          >
            {{ hasFilter ? kpiNarrativeFiltered : kpiNarrative }}
          </p>
          <p v-else class="text-sm text-[#9a9a95] dark:text-[#8a897f]">
            Belum ada narasi untuk data ini.
          </p>
        </div>

        <!-- Charts -->
        <div class="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-1">
          <CategoryBarChart :data="byCategory" :filter-label="filterLabelCategory" />
          <YearTrendChart :data="byYear" :filter-label="filterLabelTrend" />
          <TopOpdChart :data="topOpd" :filter-label="filterLabelTopOpd" />
          <!-- <SourceDonutChart :data="bySource" :filter-label="filterLabelSource" /> -->
        </div>

      </template>
    </PageContainer>
  </div>
</template>
