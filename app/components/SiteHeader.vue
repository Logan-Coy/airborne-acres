<template>
  <header 
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-earth-800 shadow-rustic-lg' : 'bg-transparent'"
  >
    <div class="section-container">
      <div 
        class="flex items-center justify-between transition-all duration-300"
        :class="scrolled ? 'h-20' : 'h-36'"
      >
        <!-- Logo (always white version since both states have dark background) -->
        <NuxtLink to="/" class="flex items-center">
          <img 
            src="/images/logo-white.webp" 
            alt="Airborne Acres" 
            class="w-auto transition-all duration-300"
            :class="scrolled ? 'h-14' : 'h-28'"
          />
        </NuxtLink>
        
        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-8">
          <NuxtLink 
            to="/about" 
            class="font-medium transition-colors"
            :class="isActive('/about') ? 'text-cream-50 underline underline-offset-4 decoration-2 decoration-earth-400' : 'text-cream-100 hover:text-cream-50'"
          >About Us</NuxtLink>
          <NuxtLink 
            to="/tandem" 
            class="font-medium transition-colors"
            :class="isActive('/tandem') ? 'text-cream-50 underline underline-offset-4 decoration-2 decoration-sky-400' : 'text-cream-100 hover:text-cream-50'"
          >Discovery</NuxtLink>
          <NuxtLink 
            to="/training" 
            class="font-medium transition-colors"
            :class="isActive('/training') ? 'text-cream-50 underline underline-offset-4 decoration-2 decoration-rust-400' : 'text-cream-100 hover:text-cream-50'"
          >Training</NuxtLink>
          <NuxtLink 
            to="/#community" 
            class="font-medium transition-colors"
            :class="route.hash === '#community' ? 'text-cream-50 underline underline-offset-4 decoration-2 decoration-forest-400' : 'text-cream-100 hover:text-cream-50'"
          >Community</NuxtLink>
          <a href="#classes" class="btn-secondary !px-6 !py-3">Book Now</a>
        </nav>
        
        <!-- Mobile Menu Button -->
        <button 
          @click="mobileMenuOpen = !mobileMenuOpen" 
          class="md:hidden p-2 text-cream-50"
        >
          <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
    
    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div v-if="mobileMenuOpen" class="md:hidden bg-earth-800 border-t border-earth-700">
        <nav class="section-container py-6 flex flex-col gap-4">
          <NuxtLink 
            to="/about" 
            @click="mobileMenuOpen = false" 
            class="font-medium py-2 transition-colors"
            :class="isActive('/about') ? 'text-cream-50 underline underline-offset-4 decoration-2 decoration-earth-400' : 'text-cream-200 hover:text-cream-50'"
          >About Us</NuxtLink>
          <NuxtLink 
            to="/tandem" 
            @click="mobileMenuOpen = false" 
            class="font-medium py-2 transition-colors"
            :class="isActive('/tandem') ? 'text-cream-50 underline underline-offset-4 decoration-2 decoration-sky-400' : 'text-cream-200 hover:text-cream-50'"
          >Discovery</NuxtLink>
          <NuxtLink 
            to="/training" 
            @click="mobileMenuOpen = false" 
            class="font-medium py-2 transition-colors"
            :class="isActive('/training') ? 'text-cream-50 underline underline-offset-4 decoration-2 decoration-rust-400' : 'text-cream-200 hover:text-cream-50'"
          >Training</NuxtLink>
          <NuxtLink 
            to="/#community" 
            @click="mobileMenuOpen = false" 
            class="font-medium py-2 transition-colors"
            :class="route.hash === '#community' ? 'text-cream-50 underline underline-offset-4 decoration-2 decoration-forest-400' : 'text-cream-200 hover:text-cream-50'"
          >Community</NuxtLink>
          <a href="#classes" @click="mobileMenuOpen = false" class="btn-secondary text-center mt-2">Book Now</a>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const scrolled = ref(false)
const mobileMenuOpen = ref(false)
const route = useRoute()

const isActive = (path: string) => route.path === path

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}
</script>
