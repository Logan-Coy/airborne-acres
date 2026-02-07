<template>
  <div class="min-h-screen bg-navy-950 flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-navy-900 border-r border-white/10 flex flex-col">
      <div class="p-6 border-b border-white/10">
        <NuxtLink to="/" class="flex items-center gap-3">
          <img 
            src="/images/logo-white.webp" 
            alt="Airborne Acres" 
            class="h-12 w-auto"
          />
        </NuxtLink>
      </div>
      
      <nav class="flex-1 p-4">
        <ul class="space-y-2">
          <li>
            <NuxtLink 
              to="/admin" 
              class="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/5 hover:text-white transition-colors"
              active-class="bg-safety-500/10 text-safety-400 border-l-2 border-safety-500"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Dashboard
            </NuxtLink>
          </li>
          <li>
            <NuxtLink 
              to="/admin/content" 
              class="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/5 hover:text-white transition-colors"
              active-class="bg-safety-500/10 text-safety-400 border-l-2 border-safety-500"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Content Editor
            </NuxtLink>
          </li>
        </ul>
      </nav>
      
      <div class="p-4 border-t border-white/10">
        <button 
          @click="signOut"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign Out
        </button>
      </div>
    </aside>
    
    <!-- Main Content -->
    <div class="flex-1 flex flex-col">
      <header class="h-16 bg-navy-900/50 border-b border-white/10 flex items-center px-6">
        <h1 class="text-lg font-semibold text-white">{{ pageTitle }}</h1>
      </header>
      
      <main class="flex-1 p-6 overflow-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const client = useSupabaseClient()
const router = useRouter()
const route = useRoute()

// Protect admin routes
const user = useSupabaseUser()

watch(user, (newUser) => {
  if (!newUser && route.path.startsWith('/admin') && route.path !== '/admin/login') {
    navigateTo('/admin/login')
  }
}, { immediate: true })

const pageTitle = computed(() => {
  const path = route.path
  if (path === '/admin') return 'Dashboard'
  if (path === '/admin/content') return 'Content Editor'
  return 'Admin'
})

const signOut = async () => {
  await client.auth.signOut()
  navigateTo('/admin/login')
}
</script>
