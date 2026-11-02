import { ref, computed } from 'vue';

interface AdminUser {
  email: string;
  role: 'admin';
}

const token = ref<string | null>(localStorage.getItem('admin_token'));
const user = ref<AdminUser | null>(null);

if (token.value) {
  user.value = { email: 'admin@malangkab.go.id', role: 'admin' };
}

const isAuthenticated = computed(() => !!token.value && !!user.value);

async function login(email: string, password: string): Promise<boolean> {
  // Mock Kamasuta /api/login call
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (email === 'admin@malangkab.go.id' && password === 'admin123') {
    const mockToken = `mock-jwt-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    token.value = mockToken;
    user.value = { email, role: 'admin' };
    localStorage.setItem('admin_token', mockToken);
    return true;
  }

  throw new Error('Kredensial tidak valid');
}

function logout() {
  token.value = null;
  user.value = null;
  localStorage.removeItem('admin_token');
}

function initAuth() {
  const storedToken = localStorage.getItem('admin_token');
  if (storedToken) {
    token.value = storedToken;
    user.value = { email: 'admin@malangkab.go.id', role: 'admin' };
  }
}

export function useAuth() {
  return {
    token: computed(() => token.value),
    user: computed(() => user.value),
    isAuthenticated,
    login,
    logout,
    initAuth,
  };
}