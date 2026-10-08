<script setup lang="ts">
import type { MetadataKegiatan } from '@/types';

defineProps<{
  kegiatan: MetadataKegiatan;
}>();

function formatValue(val: unknown): string {
  if (val === null || val === undefined) return '-';
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && 'nama' in (val as any)) {
    return (val as any).nama || '-';
  }
  return '-';
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header Section A -->
    <div class="flex items-center gap-2 pb-2" :style="{ borderBottom: '2px solid #881337' }">
      <div class="w-2 h-6 rounded bg-primary-700" />
      <h2 class="text-lg font-bold" style="color: var(--text)">
        Metadata Kegiatan
      </h2>
    </div>

    <!-- Blok 1. Informasi Umum -->
    <div class="rounded-xl overflow-hidden shadow-sm" :style="{ border: '1px solid var(--border)' }">
      <div class="px-5 py-3 font-semibold text-sm text-white bg-primary-700 flex items-center justify-between">
        <span>Blok 1. Informasi Umum</span>
      </div>
      <div class="divide-y divide-[var(--border)] text-sm">
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Judul Kegiatan</div>
          <div class="md:col-span-8 font-semibold" :style="{ color: 'var(--text)' }">{{ kegiatan.blok1.judulKegiatan }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Tahun</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok1.tahun }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Jenis Statistik</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok1.jenisStatistik }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Cara Pengumpulan Data</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok1.caraPengumpulanData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Sektor Kegiatan</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok1.sektorKegiatan }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Identitas Rekomendasi</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok1.identitasRekomendasi }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Instansi Penyelenggara
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{
            formatValue(kegiatan.blok1.instansiPenyelenggara) }}</div>
        </div>
      </div>
    </div>

    <!-- Blok 2. Penanggung Jawab -->
    <div class="rounded-xl overflow-hidden shadow-sm" :style="{ border: '1px solid var(--border)' }">
      <div class="px-5 py-3 font-semibold text-sm text-white bg-primary-700">
        <span>Blok 2. Penanggung Jawab</span>
      </div>
      <div class="divide-y divide-[var(--border)] text-sm">
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Eselon 1</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok2.eselon1 }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Eselon 2</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok2.eselon2 }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Penanggung Jawab Teknis
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok2.penanggungJawabTeknis }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Jabatan</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok2.jabatan }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Alamat</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok2.alamat }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Telepon</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok2.telepon }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Faksimile</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok2.faksimile }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Email</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok2.email }}</div>
        </div>
      </div>
    </div>

    <!-- Blok 3. Perencanaan dan Persiapan -->
    <div class="rounded-xl overflow-hidden shadow-sm" :style="{ border: '1px solid var(--border)' }">
      <div class="px-5 py-3 font-semibold text-sm text-white bg-primary-700">
        <span>Blok 3. Perencanaan dan Persiapan</span>
      </div>
      <div class="divide-y divide-[var(--border)] text-sm">
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Latar Belakang</div>
          <div class="md:col-span-8 leading-relaxed" :style="{ color: 'var(--text)' }">{{ kegiatan.blok3.latarBelakang
            }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Tujuan Kegiatan</div>
          <div class="md:col-span-8 leading-relaxed" :style="{ color: 'var(--text)' }">{{ kegiatan.blok3.tujuanKegiatan
            }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Rencana Jadwal Kegiatan
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ formatValue(kegiatan.blok3.rencanaJadwal) }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Variabel Yang Dikumpulkan
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">
            <template v-if="kegiatan.blok3.variabelYangDikumpulkan.length">
              <div v-for="(v, i) in kegiatan.blok3.variabelYangDikumpulkan" :key="i">
                {{ kegiatan.blok3.variabelYangDikumpulkan.length > 1 ? `${i + 1}. ` : '' }}{{ v }}
              </div>
            </template>
            <span v-else>-</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Blok 4. Desain Kegiatan -->
    <div class="rounded-xl overflow-hidden shadow-sm" :style="{ border: '1px solid var(--border)' }">
      <div class="px-5 py-3 font-semibold text-sm text-white bg-primary-700">
        <span>Blok 4. Desain Kegiatan</span>
      </div>
      <div class="divide-y divide-[var(--border)] text-sm">
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Frekuensi Penyelenggaraan
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok4.frekuensiPenyelenggaraan }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Pelaksanaan Kegiatan
            Berulang
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok4.pelaksanaanKegiatanBerulang }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Tipe Pengumpulan Data</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok4.tipePengumpulanData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Cakupan Wilayah</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok4.cakupanWilayah }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Cakupan Kegiatan</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok4.cakupanKegiatan }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Metode Pengumpulan Data
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok4.metodePengumpulanData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Sarana Pengumpulan Data
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok4.saranaPengumpulanData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Unit Pengumpulan Data</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok4.unitPengumpulanData }}</div>
        </div>
      </div>
    </div>

    <!-- Blok 5. Pengumpulan Data -->
    <div class="rounded-xl overflow-hidden shadow-sm" :style="{ border: '1px solid var(--border)' }">
      <div class="px-5 py-3 font-semibold text-sm text-white bg-primary-700">
        <span>Blok 5. Pengumpulan Data</span>
      </div>
      <div class="divide-y divide-[var(--border)] text-sm">
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Uji Coba/Pilot Survey</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok5.ujiCobaSurvey }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Metode Pemeriksaan Kualitas
            Pengumpulan Data</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok5.metodePemeriksaanKualitas }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Penyesuaian Non-respon
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok5.penyesuaianNonRespon }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Petugas Pengumpulan Data
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok5.petugasPengumpulanData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Persyaratan Pendidikan
            Terendah
            Petugas</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok5.persyaratanPendidikanTerendah
            }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Jumlah Petugas</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ formatValue(kegiatan.blok5.jumlahPetugas) }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Pelatihan Petugas</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok5.pelatihanPetugas }}</div>
        </div>
      </div>
    </div>

    <!-- Blok 6. Pengolahan dan Analisis -->
    <div class="rounded-xl overflow-hidden shadow-sm" :style="{ border: '1px solid var(--border)' }">
      <div class="px-5 py-3 font-semibold text-sm text-white bg-primary-700">
        <span>Blok 6. Pengolahan dan Analisis</span>
      </div>
      <div class="divide-y divide-[var(--border)] text-sm">
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Tahapan Pengolahan Data
          </div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ formatValue(kegiatan.blok6.tahapanPengolahan)
          }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Metode Analisis</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok6.metodeAnalisis }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Unit Analisis</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok6.unitAnalisis }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--card-bg)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Tingkat Penyajian</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok6.tingkatPenyajian }}</div>
        </div>
      </div>
    </div>

    <!-- Blok 7. Diseminasi Hasil -->
    <div class="rounded-xl overflow-hidden shadow-sm" :style="{ border: '1px solid var(--border)' }">
      <div class="px-5 py-3 font-semibold text-sm text-white bg-primary-700">
        <span>Blok 7. Diseminasi Hasil</span>
      </div>
      <div class="divide-y divide-[var(--border)] text-sm">
        <div class="grid grid-cols-1 md:grid-cols-12 py-3 px-4" :style="{ backgroundColor: 'var(--bg-surface)' }">
          <div class="md:col-span-4 font-medium" :style="{ color: 'var(--text-secondary)' }">Produk Data</div>
          <div class="md:col-span-8" :style="{ color: 'var(--text)' }">{{ kegiatan.blok7.produkData }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
