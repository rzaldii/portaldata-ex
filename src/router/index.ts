import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/dataset',
      name: 'dataset-list',
      component: () => import('@/views/DatasetListView.vue'),
    },
    {
      path: '/dataset/:slug',
      name: 'dataset-detail',
      component: () => import('@/views/DatasetDetailView.vue'),
    },
    {
      path: '/dashboard',
      name: 'dashboard-list',
      component: () => import('@/views/DashboardListView.vue'),
    },
    {
      path: '/dashboard/sebaran-umkm',
      name: 'umkm-dashboard',
      component: () => import('@/views/UmkmDashboardView.vue'),
    },
    {
      path: '/dashboard/harga-komoditas',
      name: 'commodity-dashboard',
      component: () => import('@/views/CommodityDashboardView.vue'),
    },
    {
      path: '/tentang',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
    },
    {
      path: '/kebijakan-privasi',
      name: 'privacy',
      component: () => import('@/views/PrivacyView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

export default router
