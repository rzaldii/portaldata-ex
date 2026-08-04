export interface Category {
  id: string
  name: string
  slug: string
  datasetCount: number
  icon: string
  image: string
}

export interface Agency {
  id: string
  name: string
  slug: string
}

export interface SummaryStatistic {
  label: string
  value: string | number
  icon?: string
}

export interface MetadataItem {
  kode: string
  nama: string
  konsep: string
  definisi: string
  metodeRumusPerhitungan: string
  ukuran: string
  satuan: string
  klasifikasi: string
  topik: string
  subTopik: string
  interpretasi: string
  produsenData: string
  bidangUrusan: string
  frekuensi: string
  kodeSdsn: string
}

export interface ColumnDef {
  key: string
  label: string
  sortable?: boolean
  type?: 'string' | 'number' | 'date'
}

export interface ChartConfig {
  type: 'line' | 'area' | 'bar' | 'horizontal-bar' | 'grouped-bar' | 'donut'
  xKey?: string
  yKeys?: string[]
  labels?: string[]
  seriesNames?: string[]
  unit?: string
  source?: string
  filterKeys?: string[]
}

export interface Dataset {
  id: string
  slug: string
  title: string
  summary: string
  description: string
  categoryId: string
  agencyId: string
  releaseDate: string
  updatedAt: string
  frequency: string
  availableYears: number[]
  imageUrl?: string
  isDemo: boolean
  summaryStatistics: SummaryStatistic[]
  metadata: MetadataItem
  columns: ColumnDef[]
  chartConfig: ChartConfig
}

export interface DatasetRow {
  datasetId: string
  rows: Record<string, string | number>[]
}

export interface Dashboard {
  id: string
  slug: string
  title: string
  description: string
  indicatorCount: number
  imageUrl?: string
  route: string
}

export interface UmkmPoint {
  id: string
  name: string
  jenisUsaha: string
  skalaUsaha: 'Mikro' | 'Kecil' | 'Menengah'
  kecamatan: string
  lat: number
  lng: number
}

export interface CommodityPrice {
  id: string
  komoditas: string
  tanggal: string
  harga: number
  satuan: string
  sumber: string
  mataUang: string
}

export type SortOrder = 'latest' | 'oldest' | 'az' | 'za'

export interface FilterState {
  q: string
  category: string
  agency: string
  year: string
  sort: SortOrder
}

export type ThemeMode = 'light' | 'dark'
