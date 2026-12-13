<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { formatDate, getInfographics, type ApiInfographic } from '@/api/infographic.api'

const infographics = ref<ApiInfographic[]>([])
const isLoading = ref(true)

onMounted(async () => {
  try {
    const response = await getInfographics({ page: 1, perPage: 3 })
    infographics.value = response.data
      .filter(item => item.isPublished)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 3)
  } catch (error) {
    console.error('Failed to fetch latest infographics:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <section class="infographics-section" aria-labelledby="home-infographics-heading" :aria-busy="isLoading">
    <header class="section-heading">
      <div>
        <h2 id="home-infographics-heading">Infografis terbaru</h2>
        <p>Ringkasan visual informasi dan data Kabupaten Malang.</p>
      </div>
      <RouterLink to="/infografis" class="browse-link">Lihat semua infografis<span aria-hidden="true">→</span></RouterLink>
    </header>

    <div v-if="isLoading" class="infographic-grid" role="status" aria-label="Memuat infografis terbaru">
      <div v-for="index in 3" :key="index" class="infographic-skeleton" />
    </div>
    <div v-else-if="infographics.length" class="infographic-grid">
      <RouterLink v-for="item in infographics" :key="item.id" to="/infografis" class="infographic-card">
        <div class="image-frame">
          <img v-if="item.imageUrls[0]" :src="item.imageUrls[0]" :alt="item.title" loading="lazy" decoding="async">
          <span v-else class="image-placeholder">Infografis</span>
        </div>
        <div class="card-copy">
          <span class="card-category">{{ item.category }}</span>
          <h3>{{ item.title }}</h3>
          <time :datetime="item.createdAt">{{ formatDate(item.createdAt) }}</time>
        </div>
      </RouterLink>
    </div>
    <p v-else class="empty-state">Belum ada infografis yang dipublikasikan.</p>
  </section>
</template>

<style scoped>
.infographics-section { margin-top: 38px; }
.section-heading { display:flex; align-items:end; justify-content:space-between; gap:18px; margin-bottom:17px; }
.section-heading h2 { margin:0; color:#142c31; font:400 30px/1.15 var(--font-display, 'DM Serif Display', Georgia, serif); }
.section-heading p { margin:6px 0 0; color:#53696c; font-size:14px; line-height:21px; }
.browse-link { display:inline-flex; min-height:44px; align-items:center; gap:8px; border-radius:9px; padding:0 12px; color:#12665f; font-size:13px; font-weight:700; text-decoration:none; }
.browse-link:hover { background:#e5efec; }
.infographic-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; }
.infographic-card { min-width:0; overflow:hidden; border:1px solid #d7e3df; border-radius:16px; background:white; color:#173d43; text-decoration:none; transition:transform 160ms ease,box-shadow 160ms ease,border-color 160ms ease; }
.infographic-card:hover { transform:translateY(-3px); border-color:#9bbeba; box-shadow:0 12px 26px rgba(24,67,69,.1); }
.infographic-card:focus-visible,.browse-link:focus-visible { outline:2px solid #e84e20; outline-offset:3px; }
.image-frame { display:grid; aspect-ratio:16/10; place-items:center; overflow:hidden; background:#e8f0ec; }
.image-frame img { width:100%; height:100%; object-fit:cover; }
.image-placeholder { color:#53696c; font-size:13px; }
.card-copy { padding:15px 17px 17px; }
.card-category { display:inline-flex; border-radius:6px; background:#e7f1ef; padding:4px 8px; color:#28565c; font-size:11px; font-weight:700; }
.card-copy h3 { display:-webkit-box; overflow:hidden; min-height:46px; margin:10px 0 8px; color:#19373c; font-size:16px; font-weight:700; line-height:23px; -webkit-box-orient:vertical; -webkit-line-clamp:2; }
.card-copy time { color:#657b78; font-size:12px; }
.infographic-skeleton { aspect-ratio:0.96; border:1px solid #d7e3df; border-radius:16px; background:linear-gradient(100deg,#e6eeea 25%,#f4f7f5 45%,#e6eeea 65%); background-size:200% 100%; animation:shimmer 1.5s linear infinite; }
.empty-state { border:1px solid #d7e3df; border-radius:14px; background:#e8f0ec; padding:20px; color:#53696c; }
@keyframes shimmer { to { background-position-x:-200%; } }
@media(max-width:700px) { .infographic-grid { grid-template-columns:1fr; } .infographic-card { display:grid; grid-template-columns: minmax(110px, .8fr) 1.2fr; } .image-frame { aspect-ratio:auto; min-height:130px; } .section-heading { align-items:start; flex-direction:column; gap:8px; } }
@media(prefers-reduced-motion:reduce) { .infographic-card { transition:none; } .infographic-card:hover { transform:none; } .infographic-skeleton { animation:none; } }
</style>
