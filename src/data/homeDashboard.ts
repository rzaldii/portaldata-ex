export type HomeStatIcon = 'visitors' | 'publications' | 'downloads'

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
    id: 'publications',
    label: 'Publikasi Dokumen',
    value: 328,
    icon: 'publications',
  },
  {
    id: 'downloads',
    label: 'Unduhan Dokumen',
    value: 7892,
    icon: 'downloads',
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