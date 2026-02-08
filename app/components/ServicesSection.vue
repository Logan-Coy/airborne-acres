<template>
  <section id="services" class="py-24 bg-earth-900">
    <div class="section-container">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <span class="inline-block text-rust-400 font-semibold mb-4 tracking-wider uppercase text-sm">Start Your Journey</span>
        <h2 class="text-3xl md:text-4xl text-cream-50 mb-4 font-bold">
          Two Ways to Take Flight
        </h2>
        <p class="text-xl text-cream-200 max-w-2xl mx-auto">
          Whether you want to experience the thrill or become a pilot yourself, we've got you covered
        </p>
      </div>
      
      <!-- Two Service Cards -->
      <div class="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
        
        <!-- Discovery Flight Card -->
        <NuxtLink to="/tandem" class="group block">
          <div class="bg-earth-800 rounded-rustic-lg overflow-hidden border border-earth-700 shadow-rustic hover:shadow-rustic-lg transition-all duration-300 hover:-translate-y-2 h-full">
            <!-- Image -->
            <div class="h-56 overflow-hidden relative">
              <img 
                src="/images/gallery-3.webp" 
                alt="Tandem discovery flight" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-earth-900/60 to-transparent"></div>
              <div class="absolute bottom-4 left-4">
                <span class="inline-block px-3 py-1 bg-sky-500 text-cream-50 text-xs font-semibold rounded-full">
                  No Experience Needed
                </span>
              </div>
            </div>
            
            <!-- Content -->
            <div class="p-6">
              <div class="flex items-start justify-between mb-3">
                <h3 class="text-xl font-bold text-cream-50">Tandem Discovery Flight</h3>
                <div class="text-2xl font-bold text-sky-400">$200</div>
              </div>
              
              <p class="text-cream-300 mb-4">
                Experience the thrill of powered paragliding with a certified instructor. The perfect first step into the world of flight.
              </p>
              
              <div class="flex items-center text-sky-400 font-semibold group-hover:gap-3 transition-all">
                Book Your Flight
                <svg class="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </div>
        </NuxtLink>

        <!-- Training Card -->
        <NuxtLink to="/training" class="group block">
          <div class="bg-earth-800 rounded-rustic-lg overflow-hidden border-2 border-rust-500 shadow-rustic hover:shadow-rustic-lg transition-all duration-300 hover:-translate-y-2 h-full relative">
            <!-- Featured Badge -->
            <div class="absolute top-4 right-4 z-10">
              <span class="inline-block px-3 py-1 bg-rust-500 text-cream-50 text-xs font-bold rounded-full">
                2026 Classes Open
              </span>
            </div>
            
            <!-- Image -->
            <div class="h-56 overflow-hidden relative">
              <img 
                src="/images/traning-2-high.webp" 
                alt="Paramotor training" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-earth-900/60 to-transparent"></div>
              <div class="absolute bottom-4 left-4">
                <span class="inline-block px-3 py-1 bg-rust-500 text-cream-50 text-xs font-semibold rounded-full">
                  Beginner & Advanced
                </span>
              </div>
            </div>
            
            <!-- Content -->
            <div class="p-6">
              <div class="flex items-start justify-between mb-3">
                <h3 class="text-xl font-bold text-cream-50">Paramotor Training</h3>
                <div class="text-2xl font-bold text-rust-400">$3,000</div>
              </div>
              
              <p class="text-cream-300 mb-4">
                Become a confident, certified pilot with our comprehensive 10-14 day program. All equipment included.
              </p>
              
              <div class="flex items-center text-rust-400 font-semibold group-hover:gap-3 transition-all">
                View 2026 Schedule
                <svg class="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </div>
        </NuxtLink>
      </div>
      
      <!-- Club Membership Teaser -->
      <div class="bg-earth-800/50 rounded-rustic-lg border border-earth-700 p-8 text-center max-w-3xl mx-auto">
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
          <div class="w-16 h-16 rounded-full bg-forest-500/20 flex items-center justify-center flex-shrink-0">
            <svg class="w-8 h-8 text-forest-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </div>
          <div class="text-center sm:text-left">
            <h3 class="text-xl font-bold text-cream-50 mb-1">Already a Pilot? Join the Club</h3>
            <p class="text-cream-300">
              Access to the field, events, demo gear, and a community of fellow pilots.
            </p>
          </div>
          <a href="#community" class="btn-secondary whitespace-nowrap flex-shrink-0">
            Learn More
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>
