<template>
  <section id="classes" class="py-24 bg-cream-200">
    <div class="section-container">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <span class="inline-block text-rust-600 font-semibold mb-4 tracking-wider uppercase text-sm">Training Programs</span>
        <h2 class="text-3xl md:text-display text-earth-900 mb-4">
          {{ content?.title || 'Training Packages' }}
        </h2>
        <p class="text-xl text-earth-600 max-w-2xl mx-auto">
          {{ content?.subtitle || 'From first flight to confident pilot' }}
        </p>
      </div>
      
      <!-- Pricing Cards -->
      <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div 
          v-for="(pkg, index) in packages" 
          :key="index"
          class="relative rounded-rustic transition-all duration-300 hover:-translate-y-1"
          :class="pkg.featured ? 'card-featured' : 'card'"
        >
          <!-- Featured badge -->
          <div v-if="pkg.featured" class="absolute -top-3 left-1/2 -translate-x-1/2">
            <span class="bg-rust-500 text-cream-50 text-sm font-semibold px-4 py-1 rounded-rustic shadow-rustic">
              Most Popular
            </span>
          </div>
          
          <div class="p-8">
            <!-- Package name & price -->
            <h3 class="text-xl font-bold text-earth-900 mb-2">{{ pkg.name }}</h3>
            <p class="text-earth-500 text-sm mb-6">{{ pkg.description }}</p>
            
            <div class="flex items-baseline gap-1 mb-8">
              <span class="text-4xl font-bold text-earth-900">{{ pkg.price }}</span>
            </div>
            
            <!-- Features -->
            <ul class="space-y-3 mb-8">
              <li v-for="(feature, i) in pkg.features" :key="i" class="flex items-start gap-3">
                <svg class="w-5 h-5 text-forest-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span class="text-earth-600 text-sm">{{ feature }}</span>
              </li>
            </ul>
            
            <!-- CTA -->
            <div class="flex justify-center">
              <button 
                :class="pkg.featured 
                  ? 'btn-primary' 
                  : 'btn-secondary'"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Trust badges -->
      <div class="mt-16 flex flex-wrap justify-center items-center gap-8 text-earth-400">
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span class="text-sm">100% Safety Focus</span>
        </div>
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="text-sm">Flexible Payment Plans</span>
        </div>
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span class="text-sm">Lifetime Community Access</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ClassesContent, ClassPackage } from '~/types/content'

const props = defineProps<{
  content?: ClassesContent | null
}>()

const defaultPackages: ClassPackage[] = [
  {
    name: 'Discovery Flight',
    price: '$249',
    description: 'Experience the thrill of paramotoring with a tandem flight',
    features: ['30-minute tandem flight', 'Ground school overview', 'Equipment introduction', 'Photo & video included'],
    featured: false
  },
  {
    name: 'Pilot Certification',
    price: '$3,500',
    description: 'Complete training program to become a certified paramotor pilot',
    features: ['10-day intensive program', 'Ground handling mastery', 'Solo flight training', 'Weather & safety courses', 'USPPA certification', 'Lifetime pilot community access'],
    featured: true
  },
  {
    name: 'Advanced Skills',
    price: '$1,200',
    description: 'Take your flying to the next level with advanced techniques',
    features: ['Cross-country navigation', 'Thermal flying basics', 'Emergency procedures', 'Night flight orientation'],
    featured: false
  }
]

const packages = computed(() => props.content?.packages || defaultPackages)
</script>
