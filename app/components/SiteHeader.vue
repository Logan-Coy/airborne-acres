<template>
  <header 
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="[
      scrolled ? 'bg-earth-800 shadow-rustic-lg' : (mobileMenuOpen ? 'bg-earth-800/95 backdrop-blur-md' : 'bg-transparent')
    ]"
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
          class="md:hidden relative w-10 h-10 flex items-center justify-center focus:outline-none z-50"
          aria-label="Toggle Menu"
        >
          <div class="flex flex-col gap-1.5 w-6 items-center justify-center">
            <span 
              class="h-0.5 bg-cream-50 rounded-full transition-all duration-300 ease-in-out origin-center"
              :class="mobileMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'"
            ></span>
            <span 
              class="h-0.5 bg-cream-50 rounded-full transition-all duration-300 ease-in-out"
              :class="mobileMenuOpen ? 'w-0 opacity-0' : 'w-6'"
            ></span>
            <span 
              class="h-0.5 bg-cream-50 rounded-full transition-all duration-300 ease-in-out origin-center"
              :class="mobileMenuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-6'"
            ></span>
          </div>
        </button>
      </div>
    </div>
    
    <!-- Mobile Menu -->
    <Transition name="nav-slide">
      <div v-if="mobileMenuOpen" class="md:hidden border-t border-earth-700 overflow-hidden shadow-2xl">
        <nav class="section-container py-8 flex flex-col gap-6 items-center">
          <NuxtLink 
            v-for="(link, i) in [
              { to: '/about', text: 'About Us', color: 'earth-400' },
              { to: '/tandem', text: 'Discovery', color: 'sky-400' },
              { to: '/training', text: 'Training', color: 'rust-400' },
              { to: '/#community', text: 'Community', color: 'forest-400' }
            ]"
            :key="i"
            :to="link.to" 
            @click="mobileMenuOpen = false" 
            class="nav-link font-medium py-1 transition-all duration-300 text-lg hover:tracking-wide w-full text-center"
            :class="[
              isActive(link.to) ? `text-cream-50 underline underline-offset-8 decoration-2 decoration-${link.color}` : 'text-cream-200 hover:text-cream-50',
              `nav-link-item-${i}`
            ]"
          >{{ link.text }}</NuxtLink>
          
          <div class="flex justify-center mt-4 nav-link-item-4 w-full">
            <a href="#classes" @click="mobileMenuOpen = false" class="btn-secondary !px-10 !py-4 shadow-earth-700/50">Book Now</a>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.nav-slide-enter-active,
.nav-slide-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  max-height: 500px;
}

.nav-slide-enter-from,
.nav-slide-leave-to {
  max-height: 0;
  opacity: 0;
  transform: translateY(-10px);
}

/* Staggered entrance for links */
.nav-slide-enter-active .nav-link-item-0 { transition-delay: 0.1s; }
.nav-slide-enter-active .nav-link-item-1 { transition-delay: 0.15s; }
.nav-slide-enter-active .nav-link-item-2 { transition-delay: 0.2s; }
.nav-slide-enter-active .nav-link-item-3 { transition-delay: 0.25s; }
.nav-slide-enter-active .nav-link-item-4 { transition-delay: 0.3s; }

.nav-link {
  transition: all 0.2s ease;
}

.nav-link:hover {
  @apply text-cream-50;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.2);
}
</style>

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
