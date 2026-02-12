<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <!-- Video Background (if video exists) -->
    <div class="absolute inset-0">
      <!-- Video element - will only show if video file exists -->
      <video
        v-if="showVideo"
        autoplay
        loop
        muted
        playsinline
        class="absolute inset-0 w-full h-full object-cover"
        @canplay="videoLoaded = true"
      >
        <source :src="videoSrc" type="video/mp4" />
      </video>
      
      <!-- Fallback background image (always present, hidden when video loads) -->
      <img
        v-show="!videoLoaded"
        src="/images/Paramotor-cover.jpg"
        alt="Paramotor flying at sunset"
        class="absolute inset-0 w-full h-full object-cover"
      />
      
      <!-- Overlay for text legibility -->
      <div class="absolute inset-0 bg-gradient-to-b from-earth-900/70 via-earth-800/50 to-earth-900/80"></div>
    </div>
    
    <!-- Content -->
    <div class="relative z-10 section-container text-center pt-48 md:pt-24 pb-12">
      <div class="max-w-3xl mx-auto">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-rustic bg-cream-50/10 border border-cream-100/20 mb-8 backdrop-blur-sm">
          <span class="text-sm text-cream-100">Now Accepting Students for Spring 2026</span>
        </div>
        
        <!-- Headline -->
        <h1 class="text-4xl md:text-5xl lg:text-6xl text-cream-50 mb-6 leading-tight font-bold">
          {{ content?.headline || 'Soar Above the Ordinary' }}
        </h1>
        
        <!-- Subheadline -->
        <p class="text-xl md:text-2xl text-cream-200 max-w-2xl mx-auto mb-10 leading-relaxed">
          {{ content?.subheadline || 'Experience the freedom of powered paragliding at Airborne Acres' }}
        </p>
        
        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a :href="content?.cta_link || '#classes'" class="btn-primary group">
            <span>{{ content?.cta_text || 'Start Your Pilot Journey' }}</span>
            <svg class="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a href="#about" class="btn-secondary">
            Learn More
          </a>
        </div>
        
      </div>
    </div>
    
    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
      <svg class="w-6 h-6 text-cream-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { HeroContent } from '~/types/content'

defineProps<{
  content?: HeroContent | null
}>()

const showVideo = ref(false)
const videoLoaded = ref(false)
const videoSrc = ref('')

onMounted(async () => {
  // Check if video exists by fetching it
  try {
    const response = await fetch('/videos/hero.mp4', { method: 'HEAD' })
    if (response.ok) {
      videoSrc.value = '/videos/hero.mp4'
      showVideo.value = true
    }
  } catch {
    // Video doesn't exist, use image fallback
    showVideo.value = false
  }
})
</script>
