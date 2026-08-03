import type { DatasetRow } from '@/types'

const months2023 = ['Jan 2023','Feb 2023','Mar 2023','Apr 2023','Mei 2023','Jun 2023','Jul 2023','Agu 2023','Sep 2023','Okt 2023','Nov 2023','Des 2023']
const months2024 = ['Jan 2024','Feb 2024','Mar 2024','Apr 2024','Mei 2024','Jun 2024']

export const datasetRows: DatasetRow[] = [
  {
    datasetId: 'ds-1',
    rows: [
      { tahun: 2018, jumlahPenduduk: 265.0, satuan: 'Juta Jiwa' },
      { tahun: 2019, jumlahPenduduk: 267.7, satuan: 'Juta Jiwa' },
      { tahun: 2020, jumlahPenduduk: 270.2, satuan: 'Juta Jiwa' },
      { tahun: 2021, jumlahPenduduk: 272.7, satuan: 'Juta Jiwa' },
      { tahun: 2022, jumlahPenduduk: 275.4, satuan: 'Juta Jiwa' },
      { tahun: 2023, jumlahPenduduk: 277.1, satuan: 'Juta Jiwa' },
      { tahun: 2024, jumlahPenduduk: 278.7, satuan: 'Juta Jiwa' },
    ],
  },
  {
    datasetId: 'ds-2',
    rows: [
      { tahun: 2018, persentase: 55.3, satuan: '%' },
      { tahun: 2019, persentase: 55.8, satuan: '%' },
      { tahun: 2020, persentase: 56.4, satuan: '%' },
      { tahun: 2021, persentase: 57.0, satuan: '%' },
      { tahun: 2022, persentase: 57.5, satuan: '%' },
      { tahun: 2023, persentase: 58.1, satuan: '%' },
      { tahun: 2024, persentase: 58.7, satuan: '%' },
    ],
  },
  {
    datasetId: 'ds-3',
    rows: [
      { tahun: 2018, ahh: 71.2, satuan: 'Tahun' },
      { tahun: 2019, ahh: 71.3, satuan: 'Tahun' },
      { tahun: 2020, ahh: 71.5, satuan: 'Tahun' },
      { tahun: 2021, ahh: 71.6, satuan: 'Tahun' },
      { tahun: 2022, ahh: 71.9, satuan: 'Tahun' },
      { tahun: 2023, ahh: 72.2, satuan: 'Tahun' },
      { tahun: 2024, ahh: 72.4, satuan: 'Tahun' },
    ],
  },
  {
    datasetId: 'ds-4',
    rows: [
      { tahun: 2018, akba: 24.8, satuan: 'Per 1.000' },
      { tahun: 2019, akba: 24.0, satuan: 'Per 1.000' },
      { tahun: 2020, akba: 23.5, satuan: 'Per 1.000' },
      { tahun: 2021, akba: 23.0, satuan: 'Per 1.000' },
      { tahun: 2022, akba: 22.4, satuan: 'Per 1.000' },
      { tahun: 2023, akba: 21.8, satuan: 'Per 1.000' },
      { tahun: 2024, akba: 21.2, satuan: 'Per 1.000' },
    ],
  },
  {
    datasetId: 'ds-5',
    rows: [
      { tahun: 2018, apk: 88.5, satuan: '%' },
      { tahun: 2019, apk: 89.0, satuan: '%' },
      { tahun: 2020, apk: 89.4, satuan: '%' },
      { tahun: 2021, apk: 89.8, satuan: '%' },
      { tahun: 2022, apk: 90.3, satuan: '%' },
      { tahun: 2023, apk: 90.9, satuan: '%' },
      { tahun: 2024, apk: 91.4, satuan: '%' },
    ],
  },
  {
    datasetId: 'ds-6',
    rows: [
      { tahun: 2018, persentase: 64.8, satuan: '%' },
      { tahun: 2019, persentase: 67.5, satuan: '%' },
      { tahun: 2020, persentase: 70.2, satuan: '%' },
      { tahun: 2021, persentase: 73.7, satuan: '%' },
      { tahun: 2022, persentase: 75.5, satuan: '%' },
      { tahun: 2023, persentase: 77.3, satuan: '%' },
      { tahun: 2024, persentase: 79.5, satuan: '%' },
    ],
  },
  {
    datasetId: 'ds-7',
    rows: [
      { tahun: 2018, persentase: 31.5, satuan: '%' },
      { tahun: 2019, persentase: 31.2, satuan: '%' },
      { tahun: 2020, persentase: 31.0, satuan: '%' },
      { tahun: 2021, persentase: 30.8, satuan: '%' },
      { tahun: 2022, persentase: 30.5, satuan: '%' },
      { tahun: 2023, persentase: 30.3, satuan: '%' },
      { tahun: 2024, persentase: 30.1, satuan: '%' },
    ],
  },
  {
    datasetId: 'ds-8',
    rows: [
      { tahun: 2018, persentase: 50.1, satuan: '%' },
      { tahun: 2019, persentase: 49.9, satuan: '%' },
      { tahun: 2020, persentase: 49.7, satuan: '%' },
      { tahun: 2021, persentase: 49.6, satuan: '%' },
      { tahun: 2022, persentase: 49.4, satuan: '%' },
      { tahun: 2023, persentase: 49.2, satuan: '%' },
      { tahun: 2024, persentase: 49.1, satuan: '%' },
    ],
  },
  {
    datasetId: 'ds-9',
    rows: [
      ...months2023.map((m, i) => ({
        tanggal: m,
        lokasi: 'Kepanjen',
        curahHujan: [320, 290, 270, 180, 90, 45, 30, 25, 40, 110, 220, 310][i],
        satuan: 'mm',
      })),
      ...months2024.map((m, i) => ({
        tanggal: m,
        lokasi: 'Kepanjen',
        curahHujan: [305, 280, 260, 170, 85, 145][i],
        satuan: 'mm',
      })),
      ...months2023.map((m, i) => ({
        tanggal: m,
        lokasi: 'Singosari',
        curahHujan: [340, 310, 290, 200, 100, 55, 35, 30, 50, 130, 240, 330][i],
        satuan: 'mm',
      })),
    ],
  },
  {
    datasetId: 'ds-10',
    rows: [
      ...months2023.map((m, i) => ({
        tanggal: m,
        lokasi: 'Kepanjen',
        suhu: [25.8, 25.9, 26.0, 25.5, 24.8, 24.2, 23.8, 24.0, 24.5, 25.2, 25.6, 25.8][i],
        satuan: '°C',
      })),
      ...months2024.map((m, i) => ({
        tanggal: m,
        lokasi: 'Kepanjen',
        suhu: [25.7, 25.8, 25.9, 25.4, 24.7, 25.3][i],
        satuan: '°C',
      })),
      ...months2023.map((m, i) => ({
        tanggal: m,
        lokasi: 'Lawang',
        suhu: [23.5, 23.6, 23.8, 23.2, 22.5, 22.0, 21.6, 21.8, 22.2, 23.0, 23.3, 23.5][i],
        satuan: '°C',
      })),
    ],
  },
  {
    datasetId: 'ds-11',
    rows: [
      ...months2023.map((m, i) => ({
        tanggal: m,
        komoditas: 'Beras',
        harga: [11200, 11300, 11500, 11800, 12000, 11900, 11700, 11600, 11800, 12100, 12300, 12500][i],
        satuan: 'Rp/kg',
      })),
      ...months2023.map((m, i) => ({
        tanggal: m,
        komoditas: 'Cabai',
        harga: [45000, 38000, 32000, 28000, 35000, 42000, 55000, 62000, 48000, 40000, 36000, 44000][i],
        satuan: 'Rp/kg',
      })),
      ...months2023.map((m, i) => ({
        tanggal: m,
        komoditas: 'Bawang Merah',
        harga: [32000, 28000, 26000, 30000, 35000, 38000, 42000, 40000, 36000, 33000, 30000, 34000][i],
        satuan: 'Rp/kg',
      })),
    ],
  },
  {
    datasetId: 'ds-12',
    rows: [
      { kecamatan: 'Kepanjen', jenisUsaha: 'Kuliner', jumlah: 45, tahun: 2024 },
      { kecamatan: 'Kepanjen', jenisUsaha: 'Fashion', jumlah: 28, tahun: 2024 },
      { kecamatan: 'Kepanjen', jenisUsaha: 'Kerajinan', jumlah: 15, tahun: 2024 },
      { kecamatan: 'Singosari', jenisUsaha: 'Kuliner', jumlah: 52, tahun: 2024 },
      { kecamatan: 'Singosari', jenisUsaha: 'Retail', jumlah: 34, tahun: 2024 },
      { kecamatan: 'Singosari', jenisUsaha: 'Jasa', jumlah: 22, tahun: 2024 },
      { kecamatan: 'Lawang', jenisUsaha: 'Kuliner', jumlah: 38, tahun: 2024 },
      { kecamatan: 'Lawang', jenisUsaha: 'Fashion', jumlah: 20, tahun: 2024 },
      { kecamatan: 'Turen', jenisUsaha: 'Pertanian Olahan', jumlah: 42, tahun: 2024 },
      { kecamatan: 'Turen', jenisUsaha: 'Kuliner', jumlah: 35, tahun: 2024 },
      { kecamatan: 'Pakis', jenisUsaha: 'Retail', jumlah: 30, tahun: 2024 },
      { kecamatan: 'Pakis', jenisUsaha: 'Jasa', jumlah: 18, tahun: 2024 },
      { kecamatan: 'Karangploso', jenisUsaha: 'Kuliner', jumlah: 40, tahun: 2024 },
      { kecamatan: 'Karangploso', jenisUsaha: 'Kerajinan', jumlah: 25, tahun: 2024 },
      { kecamatan: 'Gondanglegi', jenisUsaha: 'Pertanian Olahan', jumlah: 48, tahun: 2024 },
      { kecamatan: 'Gondanglegi', jenisUsaha: 'Kuliner', jumlah: 30, tahun: 2024 },
      { kecamatan: 'Pujon', jenisUsaha: 'Pertanian Olahan', jumlah: 55, tahun: 2024 },
      { kecamatan: 'Pujon', jenisUsaha: 'Kuliner', jumlah: 25, tahun: 2024 },
      { kecamatan: 'Kepanjen', jenisUsaha: 'Kuliner', jumlah: 40, tahun: 2023 },
      { kecamatan: 'Kepanjen', jenisUsaha: 'Fashion', jumlah: 25, tahun: 2023 },
      { kecamatan: 'Singosari', jenisUsaha: 'Kuliner', jumlah: 48, tahun: 2023 },
      { kecamatan: 'Singosari', jenisUsaha: 'Retail', jumlah: 30, tahun: 2023 },
      { kecamatan: 'Lawang', jenisUsaha: 'Kuliner', jumlah: 35, tahun: 2023 },
      { kecamatan: 'Turen', jenisUsaha: 'Pertanian Olahan', jumlah: 38, tahun: 2023 },
    ],
  },
]
