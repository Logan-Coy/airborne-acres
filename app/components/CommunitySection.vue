<template>
  <section id="community" class="py-24 bg-cream-100">
    <div class="section-container">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <span class="inline-block text-forest-600 font-semibold mb-4 tracking-wider uppercase text-sm">Community</span>
        <h2 class="text-3xl md:text-4xl text-earth-900 mb-4 font-bold">
          {{ content?.title || 'The Airborne Acres Lifestyle' }}
        </h2>
        <p class="text-xl text-earth-600 max-w-2xl mx-auto">
          {{ content?.subtitle || 'Join a community of adventurers' }}
        </p>
      </div>
      
      <!-- Feature Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <div 
          v-for="(feature, index) in features" 
          :key="index"
          class="card p-6 hover:shadow-rustic-lg transition-all duration-300 hover:-translate-y-1"
        >
          <div class="w-14 h-14 rounded-rustic mb-5 flex items-center justify-center overflow-hidden">
            <img 
              :src="featureImages[index]" 
              :alt="feature.title"
              class="w-full h-full object-cover"
            />
          </div>
          <h3 class="text-lg font-bold text-earth-900 mb-2">{{ feature.title }}</h3>
          <p class="text-earth-600 text-sm">{{ feature.description }}</p>
        </div>
      </div>
      
      <!-- Gallery Grid with real photos -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="aspect-square rounded-rustic overflow-hidden group cursor-pointer shadow-rustic">
          <img 
            src="/images/sunset-flight.webp" 
            alt="Sunset flight" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div class="aspect-square rounded-rustic overflow-hidden group cursor-pointer shadow-rustic">
          <img 
            src="/images/hangar-class.webp" 
            alt="Training class in hangar" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div class="aspect-square rounded-rustic overflow-hidden group cursor-pointer shadow-rustic">
          <img 
            src="/images/tandem-training.webp" 
            alt="Tandem flight training" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div class="aspect-square rounded-rustic overflow-hidden group cursor-pointer shadow-rustic">
          <img 
            src="/images/above-clouds.webp" 
            alt="Flying above clouds" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
      
      <!-- CTA -->
      <div class="mt-16 text-center">
        <div class="card inline-block px-8 py-6">
          <p class="text-earth-600 mb-4">Ready to join the adventure?</p>
          <a href="#classes" class="btn-primary">
            Start Flying Today
            <svg class="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { CommunityContent, CommunityFeature } from '~/types/content'

const props = defineProps<{
  content?: CommunityContent | null
}>()

const featureImages = [
  '/images/sunrise-training.webp',
  '/images/community-pilots.webp',
  '/images/sunset-flight.webp',
  '/images/hangar-class.webp'
]

const defaultFeatures: CommunityFeature[] = [
  { title: 'Sunrise Launches', description: 'Start your day soaring through golden morning light' },
  { title: 'Fire Pit Gatherings', description: 'Share stories and plan adventures with fellow pilots' },
  { title: 'X-Country Missions', description: 'Explore breathtaking landscapes on group expeditions' },
  { title: 'Pilot Network', description: 'Connect with experienced mentors and flying buddies' }
]

const features = computed(() => props.content?.features || defaultFeatures)
</script>
