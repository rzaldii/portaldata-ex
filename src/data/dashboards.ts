import type { Dashboard } from '@/types'

export const dashboards: Dashboard[] = [
  {
    id: 'dash-1',
    slug: 'katalog-produk-umkm',
    title: 'Katalog Produk UMKM Kabupaten Malang',
    description:
      'Produk - produk dari UMKM online yang tersebar di marketplace.',
    route: '/dashboard/katalog-produk-umkm',
    imageUrl: '/images/dashboards/katalog-produk-umkm.jpeg',
  },
  {
    id: 'dash-2',
    slug: 'data-stunting',
    title: 'Data Stunting pada Balita di Kabupaten Malang',
    description:
      'Visualisasi grafik data stunting pada balita di Kabupaten Malang.',
    route: '/dashboard/data-stunting',
    imageUrl: '/images/dashboards/data-stunting.jpg',
    externalUrl: 'https://dasting.malangkab.go.id/',
  },
  {
    id: 'dash-3',
    slug: 'harga-komoditas',
    title: 'Panel Harga Komoditas Kabupaten Malang',
    description:
      'Visualisasi tren dan perbandingan harga beberapa komoditas.',
    route: '/dashboard/harga-komoditas',
    imageUrl: '/images/dashboards/harga-komoditas.jpg',
    externalUrl: 'https://siharkepo.malangkab.go.id/',
  },
]
