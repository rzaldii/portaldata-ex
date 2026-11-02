<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuth } from '@/composables/useAuth';
import BaseInput from '@/components/base/BaseInput.vue';
import BaseButton from '@/components/base/BaseButton.vue';
import PageContainer from '@/components/layout/PageContainer.vue';

const router = useRouter();
const route = useRoute();
const { login } = useAuth();

const email = ref('');
const password = ref('');
const isLoading = ref(false);
const error = ref('');

const redirect = (route.query.redirect as string) || '/admin/infografis';

async function handleSubmit() {
  error.value = '';
  isLoading.value = true;

  try {
    await login(email.value, password.value);
    router.push(redirect);
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Login gagal';
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
    <PageContainer class="w-full max-w-md">
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6" :style="{ backgroundColor: 'var(--primary)' }">
          <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Admin KAMASUTA</h1>
        <p class="text-slate-500 dark:text-slate-400 mt-2">Masuk untuk mengelola infografis</p>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
        <form @submit.prevent="handleSubmit" class="space-y-5">
          <div v-if="error" class="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
            {{ error }}
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
            <BaseInput
              id="email"
              v-model="email"
              type="email"
              placeholder="admin@malangkab.go.id"
              :disabled="isLoading"
              required
              autocomplete="email"
            />
          </div>

          <div>
            <label for="password" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Kata Sandi</label>
            <BaseInput
              id="password"
              v-model="password"
              type="password"
              placeholder="••••••••"
              :disabled="isLoading"
              required
              autocomplete="current-password"
            />
          </div>

          <BaseButton
            type="submit"
            :loading="isLoading"
            class="w-full"
            size="lg"
          >
            Masuk
          </BaseButton>
        </form>

        <div class="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <p class="text-xs text-slate-500 dark:text-slate-400 text-center">
            Demo credentials: <code class="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-700 dark:text-slate-300">admin@malangkab.go.id</code> / <code class="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-700 dark:text-slate-300">admin123</code>
          </p>
        </div>
      </div>
    </PageContainer>
  </div>
</template>