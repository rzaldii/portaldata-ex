export type HomeStatIcon = 'visitors' | 'datasets' | 'publications' | 'categories'

export interface HomeStatistic {
  id: string
  label: string
  value: number
  icon: HomeStatIcon
}

export interface TrendingDataset {
  datasetId: string
  views: number
}

export const homeStatistics: HomeStatistic[] = [
  {
    id: 'visitors',
    label: 'Jumlah Pengunjung',
    value: 12540,
    icon: 'visitors',
  },
  {
    id: 'datasets',
    label: 'Jumlah Dataset',
    value: 18348,
    icon: 'datasets',
  },
  {
    id: 'publications',
    label: 'Publikasi Dokumen',
    value: 328,
    icon: 'publications',
  },
  {
    id: 'categories',
    label: 'Jumlah Kategori',
    value: 24,
    icon: 'categories',
  },
]

export const trendingDatasets: TrendingDataset[] = [
  {
    datasetId: 'ds-12',
    views: 1284,
  },
  {
    datasetId: 'ds-5',
    views: 987,
  },
  {
    datasetId: 'ds-9',
    views: 864,
  },
  {
    datasetId: 'ds-3',
    views: 742,
  },
  {
    datasetId: 'ds-6',
    views: 691,
  },
]