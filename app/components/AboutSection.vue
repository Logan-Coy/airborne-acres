<template>
  <section id="about" class="py-24 bg-cream-100">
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
          
          <!-- Features list -->
          <div class="space-y-5">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-rustic bg-rust-100 flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <h4 class="text-earth-900 font-semibold mb-1">Sunrise Launches</h4>
                <p class="text-earth-600">Start your day above the clouds in the golden morning light</p>
              </div>
            </div>
            
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-rustic bg-rust-100 flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h4 class="text-earth-900 font-semibold mb-1">Pilot Community</h4>
                <p class="text-earth-600">Share stories and build lasting friendships with fellow pilots</p>
              </div>
            </div>
            
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-rustic bg-forest-100 flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-forest-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <div>
                <h4 class="text-earth-900 font-semibold mb-1">X-Country Adventures</h4>
                <p class="text-earth-600">Explore breathtaking landscapes on group expeditions</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Image Grid with real photos -->
        <div class="relative">
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-4">
              <div class="aspect-[4/3] rounded-rustic overflow-hidden shadow-rustic">
                <img 
                  src="/images/sunrise-training.webp" 
                  alt="Sunrise training session" 
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="aspect-square rounded-rustic overflow-hidden shadow-rustic">
                <img 
                  src="/images/community-pilots.webp" 
                  alt="Community pilots" 
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <div class="space-y-4 pt-8">
              <div class="aspect-square rounded-rustic overflow-hidden shadow-rustic">
                <img 
                  src="/images/above-clouds.webp" 
                  alt="Flying above the clouds" 
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="aspect-[4/3] rounded-rustic overflow-hidden shadow-rustic">
                <img 
                  src="/images/takeoff.webp" 
                  alt="Pilot taking off" 
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          
          <!-- Floating badge -->
          <div class="absolute -bottom-4 -left-4 card px-6 py-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-forest-500 flex items-center justify-center">
                <svg class="w-6 h-6 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <div class="text-earth-900 font-bold">USPPA Certified</div>
                <div class="text-earth-500 text-sm">Training Facility</div>
              </div>
            </div>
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
