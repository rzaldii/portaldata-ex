import { createRouter, createWebHistory } from 'vue-router';
import { useAuth } from '@/composables/useAuth';

const comingSoonView = () => import('@/views/ComingSoonView.vue');
const infographicsView = () => import('@/views/InfographicsListView.vue');
const adminLoginView = () => import('@/views/admin/AdminLoginView.vue');
const adminInfografisView = () => import('@/views/admin/AdminInfografisView.vue');

const router = createRouter({
  history: createWebHistory(),

  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition;

    return { top: 0 };
  },

  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },

    // Dataset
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

    // Dashboard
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
      path: '/dashboard/katalog-produk-umkm',
      name: 'umkm-catalog',
      component: () => import('@/views/UmkmCatalogView.vue'),
      meta: {
        title: 'Katalog Produk UMKM',
      }
    },
    {
      path: '/dashboard/data-stunting',
      name: 'stunting-dashboard',
      component: comingSoonView,
      meta: {
        title: 'Data Stunting',
      }
    },

    // Main Navigation
    {
      path: '/infografis',
      name: 'infographics',
      component: infographicsView,
      meta: {
        title: 'Infografis',
      },
    },
    {
      path: '/permohonan',
      name: 'request',
      component: comingSoonView,
      meta: {
        title: 'Permohonan',
      },
    },
    {
      path: '/grafik',
      name: 'charts',
      component: () => import('@/views/ChartsView.vue'),
      meta: {
        title: 'Grafik',
      },
    },
    {
      path: '/publikasi',
      name: 'publications',
      component: () => import('@/views/PublicationListView.vue'),
      meta: {
        title: 'Publikasi',
      },
    },
    {
      path: '/jadwal-kegiatan',
      name: 'schedule',
      component: comingSoonView,
      meta: {
        title: 'Jadwal Kegiatan',
      },
    },

    // Information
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

    // 404
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },

    // Admin Routes
    {
      path: '/admin/login',
      name: 'admin-login',
      component: adminLoginView,
      meta: {
        title: 'Admin Login',
        public: true,
      },
    },
    {
      path: '/admin/infografis',
      name: 'admin-infografis',
      component: adminInfografisView,
      meta: {
        title: 'Kelola Infografis',
        requiresAuth: true,
      },
    },
    {
      path: '/admin/dashboards',
      name: 'admin-dashboards',
      component: () => import('@/views/admin/AdminDashboardsView.vue'),
      meta: {
        title: 'Kelola Dashboard',
        requiresAuth: true,
      },
    },
    // Redirect /admin to /admin/infografis
    {
      path: '/admin',
      redirect: '/admin/infografis',
    },
  ],
});

router.beforeEach(async (to) => {
  if (!to.path.startsWith('/admin')) return true;

  const auth = useAuth();
  await auth.initAuth();

  if (to.matched.some(record => record.meta.requiresAuth) && !auth.isAuthenticated.value) {
    return { name: 'admin-login', query: { redirect: to.fullPath } };
  }

  if (to.name === 'admin-login' && auth.isAuthenticated.value) {
    return { name: 'admin-infografis' };
  }

  return true;
});

export default router;
