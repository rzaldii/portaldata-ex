<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuth } from '@/composables/useAuth';

const router = useRouter();
const route = useRoute();
const { login } = useAuth();

const username = ref('');
const password = ref('');
const showPassword = ref(false);
const isLoading = ref(false);
const error = ref('');

const redirect = (route.query.redirect as string) || '/admin/infografis';

async function handleSubmit() {
  error.value = '';
  isLoading.value = true;

  try {
    await login(username.value, password.value);
    router.push(redirect);
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Login gagal';
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#f2f1ef] flex justify-center px-4 pt-[130px] pb-24">
    <!-- Card -->
    <div class="bg-white rounded-lg shadow-[0_1px_1px_rgba(0,0,0,0.05)] w-full max-w-[440px] h-fit p-10 flex flex-col gap-6">
      <!-- Header -->
      <div class="flex flex-col gap-1">
        <h1 class="font-sans font-bold text-[32px] leading-8 tracking-[-0.6px] text-[#0d1c2d]">Login Admin</h1>
        <p class="text-sm leading-5 text-[#45474c]">Website Portal Data Kabupaten Malang</p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
        <div v-if="error" class="p-3 rounded-[2px] bg-[#fee2e2] text-[#d00000] text-sm">
          {{ error }}
        </div>

        <!-- Username -->
        <div class="flex flex-col gap-1.5">
          <label for="username" class="text-sm font-medium leading-5 text-[#0d1c2d]">Email Admin</label>
          <div class="relative">
            <svg class="absolute left-3 top-3 w-[13.333px] h-[13.333px] text-[#64748b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
            <input
              id="username"
              v-model="username"
              type="email"
              placeholder="nama@malangkab.go.id"
              required
              autocomplete="username"
              :disabled="isLoading"
              class="w-full h-11 bg-[#f8f9ff] rounded-[2px] pl-10 pr-3.5 text-sm text-[#0d1c2d] placeholder:text-[#64748b] outline-none disabled:opacity-60"
            />
          </div>
        </div>

        <!-- Password -->
        <div class="flex flex-col gap-1.5 pb-2">
          <label for="password" class="text-sm font-medium leading-5 text-[#0d1c2d]">Password</label>
          <div class="relative">
            <svg class="absolute left-3 top-[15px] h-[10px] w-[19.167px] text-[#64748b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
            </svg>
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••••••"
              required
              autocomplete="current-password"
              :disabled="isLoading"
              class="w-full h-11 bg-[#f8f9ff] rounded-[2px] pl-10 pr-11 text-sm text-[#0d1c2d] placeholder:text-[#75777d] outline-none disabled:opacity-60"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              :aria-label="showPassword ? 'Sembunyikan password' : 'Tampilkan password'"
              class="absolute right-2.5 top-2 p-1 rounded-[2px] text-[#64748b] hover:text-[#0d1c2d] transition-colors"
            >
              <svg v-if="!showPassword" class="h-[12.5px] w-[18.333px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <svg v-else class="h-[12.5px] w-[18.333px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full h-11 bg-[#76abae] hover:bg-[#659a9d] disabled:opacity-60 rounded-[2px] shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center gap-1 text-white text-sm font-medium leading-5 transition-colors cursor-pointer"
        >
          <svg class="w-[13.5px] h-[13.5px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
          </svg>
          Masuk ke Portal
        </button>
      </form>

      <!-- Security note -->
      <div class="flex flex-col gap-1 pt-4">
        <div class="flex items-start gap-1">
          <svg class="mt-0.5 h-[15.333px] w-[10.667px] shrink-0 text-[#76abae]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          <p class="text-xs leading-[19.5px] text-[#45474c]">
            Akses terbatas khusus administrator berwenang<br />
            Diskominfo Pemerintah Kabupaten Malang.
          </p>
        </div>
        <div class="h-6" />
      </div>
    </div>
  </div>
</template>
