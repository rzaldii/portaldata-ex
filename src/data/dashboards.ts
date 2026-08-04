import type { Dashboard } from '@/types'

export const dashboards: Dashboard[] = [
  {
    id: 'dash-1',
    slug: 'sebaran-umkm',
    title: 'Dashboard Sebaran UMKM',
    description:
      'Visualisasi sebaran lokasi dan kategori UMKM menggunakan peta interaktif.',
    indicatorCount: 4,
    route: '/dashboard/sebaran-umkm',
    imageUrl: '/images/dashboards/sebaran-umkm.png',
  },
  {
    id: 'dash-2',
    slug: 'harga-komoditas',
    title: 'Panel Harga Komoditas',
    description:
      'Visualisasi tren dan perbandingan harga beberapa komoditas.',
    indicatorCount: 6,
    route: '/dashboard/harga-komoditas',
    imageUrl: '/images/dashboards/harga-komoditas.jpg',
  },
]
