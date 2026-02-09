<template>
  <section id="community" class="py-32 bg-cream-100">
    <div class="section-container">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <span class="inline-block text-forest-600 font-semibold mb-4 tracking-wider uppercase text-sm">Community</span>
        <h2 class="text-3xl md:text-4xl text-earth-900 mb-4 font-bold">
          {{ content?.title || 'The Airborne Acres Lifestyle' }}
        </h2>
        <p class="text-xl text-earth-600 max-w-3xl mx-auto mb-6">
          {{ content?.subtitle || 'Join a community of adventurers' }}
        </p>
        <p class="text-earth-600 max-w-3xl mx-auto leading-relaxed">
          Becoming a member of Airborne Acres means more than just access to a flying field—it's your gateway to a thriving paramotor community. As a member, you'll connect with experienced pilots, get support as you progress, and enjoy access to events, training opportunities, and demo gear. Whether you're chasing airtime or just love being around the sport, this is the place to grow, fly, and belong.
        </p>
      </div>
      
      <!-- Feature Grid - Top Gradient Bar Cards (no images) -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <div 
          v-for="(feature, index) in features" 
          :key="index"
          class="bg-cream-50 rounded-xl overflow-hidden shadow-md"
        >
          <div class="h-1.5 bg-gradient-to-r from-forest-400 to-forest-600"></div>
          <div class="p-6">
            <h3 class="text-lg font-bold text-earth-900 mb-2">{{ feature.title }}</h3>
            <p class="text-earth-600 text-sm">{{ feature.description }}</p>
          </div>
        </div>
      </div>
      
      <!-- Gallery Grid - Masonry-style -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
        <div 
          @click="openLightbox(0)"
          class="md:col-span-2 md:row-span-2 rounded-xl overflow-hidden cursor-pointer shadow-md"
        >
          <img 
            :src="galleryImages[0]?.src" 
            :alt="galleryImages[0]?.alt" 
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div 
          @click="openLightbox(1)"
          class="rounded-xl overflow-hidden cursor-pointer shadow-md"
        >
          <img 
            :src="galleryImages[1]?.src" 
            :alt="galleryImages[1]?.alt" 
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div 
          @click="openLightbox(2)"
          class="rounded-xl overflow-hidden cursor-pointer shadow-md"
        >
          <img 
            :src="galleryImages[2]?.src" 
            :alt="galleryImages[2]?.alt" 
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div 
          @click="openLightbox(3)"
          class="md:col-span-2 rounded-xl overflow-hidden cursor-pointer shadow-md"
        >
          <img 
            :src="galleryImages[3]?.src" 
            :alt="galleryImages[3]?.alt" 
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
      
      <!-- CTA -->
      <div class="mt-16 text-center">
        <div class="card inline-block px-8 py-6">
          <p class="text-earth-600 mb-4">Ready to join the adventure?</p>
          <a href="#classes" class="btn-forest">
            Get In Touch
            <svg class="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>

    <!-- Lightbox Overlay -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-300"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-300"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div 
          v-if="lightboxOpen" 
          class="fixed inset-0 z-50 bg-earth-900/95 flex items-center justify-center"
          @click.self="closeLightbox"
          @keydown.escape="closeLightbox"
          @keydown.left="prevImage"
          @keydown.right="nextImage"
        >
          <!-- Close Button -->
          <button 
            @click="closeLightbox" 
            class="absolute top-6 right-6 text-cream-50 hover:text-cream-200 transition-colors z-10"
          >
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Previous Button -->
          <button 
            @click="prevImage" 
            class="absolute left-4 md:left-8 text-cream-50 hover:text-cream-200 transition-colors p-2"
          >
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <!-- Image -->
          <div class="max-w-5xl max-h-[85vh] px-16">
            <img 
              :src="galleryImages[currentImageIndex]?.src" 
              :alt="galleryImages[currentImageIndex]?.alt"
              class="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            />
            <p class="text-cream-200 text-center mt-4">{{ galleryImages[currentImageIndex]?.alt }}</p>
            <p class="text-cream-400 text-center text-sm mt-1">{{ currentImageIndex + 1 }} / {{ galleryImages.length }}</p>
          </div>

          <!-- Next Button -->
          <button 
            @click="nextImage" 
            class="absolute right-4 md:right-8 text-cream-50 hover:text-cream-200 transition-colors p-2"
          >
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import type { CommunityContent, CommunityFeature } from '~/types/content'

const props = defineProps<{
  content?: CommunityContent | null
}>()

// Gallery images
const galleryImages = [
  { src: '/images/sunset-flight.webp', alt: 'Sunset flight' },
  { src: '/images/hangar-class.webp', alt: 'Training class in hangar' },
  { src: '/images/tandem-training.webp', alt: 'Tandem flight training' },
  { src: '/images/above-clouds.webp', alt: 'Flying above clouds' }
]

// Lightbox state
const lightboxOpen = ref(false)
const currentImageIndex = ref(0)

const openLightbox = (index: number) => {
  currentImageIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
  // Focus on the lightbox for keyboard events
  nextTick(() => {
    document.addEventListener('keydown', handleKeydown)
  })
}

const closeLightbox = () => {
  lightboxOpen.value = false
  document.body.style.overflow = ''
  document.removeEventListener('keydown', handleKeydown)
}

const nextImage = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % galleryImages.length
}

const prevImage = () => {
  currentImageIndex.value = (currentImageIndex.value - 1 + galleryImages.length) % galleryImages.length
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') nextImage()
  if (e.key === 'ArrowLeft') prevImage()
}

// Feature cards
const defaultFeatures: CommunityFeature[] = [
  { title: 'Sunrise Launches', description: 'Start your day soaring through golden morning light' },
  { title: 'Fire Pit Gatherings', description: 'Share stories and plan adventures with fellow pilots' },
  { title: 'X-Country Missions', description: 'Explore breathtaking landscapes on group expeditions' },
  { title: 'Pilot Network', description: 'Connect with experienced mentors and flying buddies' }
]

const features = computed(() => props.content?.features || defaultFeatures)
</script>
