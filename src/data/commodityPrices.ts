import type { CommodityPrice } from '@/types'

const komoditasList = ['Beras', 'Cabai', 'Bawang Merah', 'Gula', 'Jagung', 'Kedelai'] as const

function generateCommodityPrices(): CommodityPrice[] {
  const prices: CommodityPrice[] = []
  let id = 1

  const basePrice: Record<string, number> = {
    Beras: 12000,
    Cabai: 40000,
    'Bawang Merah': 32000,
    Gula: 16000,
    Jagung: 6500,
    Kedelai: 11000,
  }

  const months = [
    'Jan 2023', 'Feb 2023', 'Mar 2023', 'Apr 2023', 'Mei 2023', 'Jun 2023',
    'Jul 2023', 'Agu 2023', 'Sep 2023', 'Okt 2023', 'Nov 2023', 'Des 2023',
    'Jan 2024', 'Feb 2024', 'Mar 2024', 'Apr 2024', 'Mei 2024', 'Jun 2024',
  ]

  const variations: Record<string, number[]> = {
    Beras: [0.95, 0.96, 0.98, 1.0, 1.02, 1.01, 0.99, 0.98, 1.0, 1.03, 1.05, 1.07, 1.08, 1.06, 1.04, 1.05, 1.07, 1.08],
    Cabai: [1.1, 0.9, 0.75, 0.65, 0.85, 1.0, 1.3, 1.5, 1.15, 0.95, 0.85, 1.05, 1.15, 0.95, 0.80, 0.70, 0.90, 1.1],
    'Bawang Merah': [1.0, 0.88, 0.82, 0.94, 1.1, 1.2, 1.32, 1.25, 1.13, 1.03, 0.94, 1.06, 1.08, 0.92, 0.86, 0.98, 1.14, 1.22],
    Gula: [0.98, 0.99, 1.0, 1.02, 1.03, 1.04, 1.05, 1.06, 1.04, 1.03, 1.02, 1.04, 1.06, 1.07, 1.05, 1.04, 1.06, 1.08],
    Jagung: [0.96, 0.98, 1.0, 1.05, 1.08, 1.06, 1.02, 0.98, 1.0, 1.04, 1.06, 1.08, 1.10, 1.08, 1.06, 1.08, 1.10, 1.12],
    Kedelai: [0.95, 0.97, 1.0, 1.02, 1.05, 1.08, 1.10, 1.08, 1.06, 1.04, 1.02, 1.05, 1.08, 1.10, 1.08, 1.06, 1.08, 1.10],
  }

  for (const komoditas of komoditasList) {
    const base = basePrice[komoditas]
    const vars = variations[komoditas]
    for (let i = 0; i < months.length; i++) {
      prices.push({
        id: `cp-${id}`,
        komoditas,
        tanggal: months[i],
        harga: Math.round(base * vars[i]),
        satuan: 'Rp/kg',
        sumber: 'Dinas Pertanian (Data Demonstrasi)',
        mataUang: 'IDR',
      })
      id++
    }
  }

  return prices
}

export const commodityPrices: CommodityPrice[] = generateCommodityPrices()
export const komoditasOptions = [...komoditasList]
export const periodeOptions = [
  '3 Bulan Terakhir',
  '6 Bulan Terakhir',
  '12 Bulan Terakhir',
  'Semua',
]
