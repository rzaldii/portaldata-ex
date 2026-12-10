import { trackPageView } from '@/api/analytics.api';
import type { Router } from 'vue-router';

let isInitialized = false;
let currentPath = '';

export function initPageTracking(router: Router) {
  if (isInitialized) return;
  isInitialized = true;

  // Track initial page view
  trackCurrentPage();

  // Track page views on route change
  router.afterEach((to) => {
    currentPath = to.fullPath;
    trackCurrentPage();
  });
}

async function trackCurrentPage() {
  try {
    await trackPageView({
      path: currentPath || window.location.pathname,
      referrer: document.referrer || undefined,
      userAgent: navigator.userAgent,
    });
  } catch (error) {
    // Silently fail - analytics shouldn't break the app
    console.debug('Page tracking failed:', error);
  }
}