import type { UmkmPoint } from '@/types'

const jenisUsahaList = ['Kuliner', 'Fashion', 'Kerajinan', 'Retail', 'Jasa', 'Pertanian Olahan'] as const
const skalaList = ['Mikro', 'Kecil', 'Menengah'] as const

interface KecamatanCoord {
  name: string
  lat: number
  lng: number
  spread: number
}

const kecamatans: KecamatanCoord[] = [
  { name: 'Kepanjen', lat: -8.1331, lng: 112.5688, spread: 0.015 },
  { name: 'Singosari', lat: -7.8875, lng: 112.6650, spread: 0.015 },
  { name: 'Lawang', lat: -7.8383, lng: 112.6944, spread: 0.012 },
  { name: 'Turen', lat: -8.1486, lng: 112.6908, spread: 0.015 },
  { name: 'Pakis', lat: -7.9706, lng: 112.7194, spread: 0.012 },
  { name: 'Karangploso', lat: -7.9097, lng: 112.5994, spread: 0.012 },
  { name: 'Gondanglegi', lat: -8.1692, lng: 112.6347, spread: 0.012 },
  { name: 'Pujon', lat: -7.8661, lng: 112.4569, spread: 0.015 },
]

function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function generateUmkmPoints(): UmkmPoint[] {
  const points: UmkmPoint[] = []
  const rand = seededRandom(42)
  let id = 1

  const namaPrefix = [
    'Usaha', 'Toko', 'Warung', 'Bengkel', 'Kios', 'Rumah Produksi',
    'Gerai', 'Depot', 'Sanggar', 'Sentra',
  ]

  const namaSuffix: Record<string, string[]> = {
    Kuliner: ['Nusantara', 'Sejahtera', 'Berkah', 'Makmur', 'Rasa', 'Dapur', 'Sari', 'Lestari'],
    Fashion: ['Indah', 'Cantik', 'Busana', 'Gaya', 'Trendi', 'Modis', 'Elegan'],
    Kerajinan: ['Kreatif', 'Seni', 'Karya', 'Cipta', 'Handal', 'Mandiri'],
    Retail: ['Jaya', 'Pratama', 'Utama', 'Sentosa', 'Abadi', 'Maju'],
    Jasa: ['Teknik', 'Solusi', 'Prima', 'Andalan', 'Profesional', 'Cepat'],
    'Pertanian Olahan': ['Tani', 'Hasil Bumi', 'Pangan', 'Organik', 'Subur', 'Hijau'],
  }

  for (const kec of kecamatans) {
    const count = Math.floor(rand() * 6) + 8 // 8-13 UMKM per kecamatan
    for (let i = 0; i < count; i++) {
      const jenis = jenisUsahaList[Math.floor(rand() * jenisUsahaList.length)]
      const skala = skalaList[Math.floor(rand() * skalaList.length)]
      const prefix = namaPrefix[Math.floor(rand() * namaPrefix.length)]
      const suffixes = namaSuffix[jenis]
      const suffix = suffixes[Math.floor(rand() * suffixes.length)]

      points.push({
        id: `umkm-${id}`,
        name: `${prefix} ${suffix} ${id}`,
        jenisUsaha: jenis,
        skalaUsaha: skala,
        kecamatan: kec.name,
        lat: kec.lat + (rand() - 0.5) * kec.spread * 2,
        lng: kec.lng + (rand() - 0.5) * kec.spread * 2,
      })
      id++
    }
  }
  return points
}

export const umkmPoints: UmkmPoint[] = generateUmkmPoints()

export const kecamatanList = kecamatans.map((k) => k.name)
export const jenisUsahaOptions = [...jenisUsahaList]
export const skalaUsahaOptions = [...skalaList]
