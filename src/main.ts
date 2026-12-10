import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initPageTracking } from '@/composables/usePageTracking'
import './style.css'

const app = createApp(App)
app.use(router)
initPageTracking(router)
app.mount('#app')
