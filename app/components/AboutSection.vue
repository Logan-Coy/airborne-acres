<template>
  <section id="about" class="py-32 bg-cream-100">
    <div class="section-container">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Content -->
        <div>
          <span class="inline-block text-rust-600 font-semibold mb-4 tracking-wider uppercase text-sm">About Us</span>
          <h2 class="text-3xl md:text-4xl text-earth-900 mb-6 font-bold">
            {{ content?.title || 'Welcome to Airborne Acres' }}
          </h2>
          <p class="text-lg text-earth-600 leading-relaxed mb-8">
            {{ content?.content || 'More than just a training facility — Airborne Acres is your paramotoring home base. Picture yourself launching at sunrise with fellow pilots, gathering around the fire pit to share flight stories, and embarking on cross-country missions with a community that shares your passion for the sky.' }}
          </p>
          
          <!-- Learn More Button -->
          <NuxtLink to="/about" class="btn-secondary">
            Learn More About Us
            <svg class="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
        </div>
        
        <!-- Single Feature Image -->
        <div class="relative">
          <div class="aspect-[4/3] rounded-2xl overflow-hidden shadow-rustic-lg">
            <img 
              src="/images/above-clouds.webp" 
              alt="Flying above the clouds" 
              class="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AboutContent } from '~/types/content'

defineProps<{
  content?: AboutContent | null
}>()
</script>
