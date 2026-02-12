<template>
  <div class="min-h-screen bg-cream-100">
    <!-- Hero Section -->
    <section class="relative h-[50vh] min-h-[400px] flex items-center justify-center">
      <div class="absolute inset-0">
        <img 
          src="/images/above-clouds.webp" 
          alt="Flying above the clouds" 
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-earth-900/70 via-earth-900/50 to-earth-900/80"></div>
      </div>
      <div class="relative z-10 text-center px-6 pt-48 pb-12 md:pt-0 md:pb-0">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-cream-50 mb-4">
          About Airborne Acres
        </h1>
        <p class="text-xl md:text-2xl text-cream-200 max-w-2xl mx-auto">
          Your Paramotor Home Base
        </p>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="py-28 bg-cream-100">
      <div class="section-container">
        <div class="max-w-4xl mx-auto">
          <span class="inline-block text-rust-600 font-semibold mb-4 tracking-wider uppercase text-sm">What We're About</span>
          <h2 class="text-3xl md:text-4xl text-earth-900 mb-8 font-bold">
            More Than Just Flying
          </h2>
          <p class="text-lg text-earth-700 leading-relaxed">
            Airborne Acres is about more than just flying—it's about building a community around a shared love for aviation. We're here for sunrise launches, late-night fire pits, spontaneous cross-country missions, and those post-flight moments where everyone's just stoked to be in the air. Whether you're dialing in your skills or just out here for the ride, this is a place to grow as a pilot, connect with good people, and be part of something that feels a little bigger than yourself.
          </p>
        </div>
      </div>
    </section>

    <!-- Meet the Team Section -->
    <section class="py-28 bg-cream-50">
      <div class="section-container">
        <div class="text-center mb-16">
          <span class="inline-block text-rust-600 font-semibold mb-4 tracking-wider uppercase text-sm">Our People</span>
          <h2 class="text-3xl md:text-4xl text-earth-900 font-bold">
            Meet the Team
          </h2>
        </div>

        <div class="flex justify-center">
          <!-- Kayla Card -->
          <div 
            @click="teamMembers[0] && openTeamMember(teamMembers[0])"
            class="group service-card-green w-full max-w-xs"
          >
            <!-- Photo -->
            <div class="aspect-square overflow-hidden">
              <img 
                src="/images/kayla.webp" 
                alt="Kayla - Owner" 
                class="w-full h-full object-cover"
              />
            </div>
            <!-- Info -->
            <div class="p-6 bg-cream-50">
              <h3 class="text-xl font-bold text-earth-900 mb-1">Kayla</h3>
              <p class="text-forest-600 font-semibold mb-3">Owner</p>
              <div class="flex items-center text-earth-700 font-medium text-sm">
                View Profile
                <svg class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Member Popup -->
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
          v-if="selectedMember" 
          class="fixed inset-0 z-50 bg-earth-900/90 flex items-center justify-center p-4"
          @click.self="closeTeamMember"
        >
          <!-- Close Button -->
          <button 
            @click="closeTeamMember" 
            class="absolute top-6 right-6 text-cream-50 hover:text-cream-200 transition-colors z-10"
          >
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Popup Content -->
          <div class="bg-cream-50 rounded-2xl overflow-hidden max-w-lg w-full shadow-2xl">
            <div class="aspect-[4/3] overflow-hidden">
              <img 
                :src="selectedMember.image" 
                :alt="selectedMember.name"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="p-8">
              <h3 class="text-2xl font-bold text-earth-900 mb-1">{{ selectedMember.name }}</h3>
              <p class="text-rust-600 font-semibold mb-4">{{ selectedMember.role }}</p>
              <p class="text-earth-700 leading-relaxed mb-6">{{ selectedMember.bio }}</p>
              
              <!-- Contact Info -->
              <div class="space-y-3 border-t border-earth-200 pt-6">
                <a 
                  :href="`tel:${selectedMember.phone}`" 
                  class="flex items-center gap-3 text-earth-700 hover:text-rust-600 transition-colors"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {{ selectedMember.phone }}
                </a>
                <a 
                  :href="`mailto:${selectedMember.email}`" 
                  class="flex items-center gap-3 text-earth-700 hover:text-rust-600 transition-colors"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {{ selectedMember.email }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Features Section -->
    <section class="py-28 bg-cream-200">
      <div class="section-container">
        <div class="text-center mb-16">
          <span class="inline-block text-rust-600 font-semibold mb-4 tracking-wider uppercase text-sm">What You'll Find</span>
          <h2 class="text-3xl md:text-4xl text-earth-900 font-bold">
            Here's What Awaits You
          </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Feature 1: Launch Zone -->
          <div class="bg-cream-50 rounded-xl overflow-hidden shadow-md">
            <div class="h-1.5 bg-gradient-to-r from-rust-400 to-rust-600"></div>
            <div class="p-8">
              <div class="w-14 h-14 rounded-xl bg-rust-100 flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-earth-900 mb-3">Paramotor-Friendly Launch Zone</h3>
              <p class="text-earth-600 leading-relaxed">
                Flat, open, and smooth air located right on the lake—great for takeoffs, landings, and all the practice maneuvers you've been wanting to test. Improve your skills safely in an ideal environment.
              </p>
            </div>
          </div>

          <!-- Feature 2: Community -->
          <div class="bg-cream-50 rounded-xl overflow-hidden shadow-md">
            <div class="h-1.5 bg-gradient-to-r from-forest-400 to-forest-600"></div>
            <div class="p-8">
              <div class="w-14 h-14 rounded-xl bg-forest-100 flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-forest-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-earth-900 mb-3">A Place to Relax & Hang Out</h3>
              <p class="text-earth-600 leading-relaxed">
                Come for a sunrise flight and enjoy coffee with fellow pilots, or catch a sunset flight and cheers with a beer afterward. We're a paramotor community where everyone's welcome—no egos, just people who love to fly and support each other.
              </p>
            </div>
          </div>

          <!-- Feature 3: Training -->
          <div class="bg-cream-50 rounded-xl overflow-hidden shadow-md">
            <div class="h-1.5 bg-gradient-to-r from-sky-400 to-sky-600"></div>
            <div class="p-8">
              <div class="w-14 h-14 rounded-xl bg-sky-100 flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-earth-900 mb-3">Training & Events</h3>
              <p class="text-earth-600 leading-relaxed">
                Laid-back workshops, fly-ins, and chances to grow your skills while getting invaluable knowledge from seasoned pilots who are always around to help.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-28 bg-earth-900">
      <div class="section-container">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl text-cream-50 mb-4 font-bold">Ready to Join the Adventure?</h2>
          <p class="text-cream-300 text-lg mb-8">
            Whether you're looking to learn, fly, or just hang out with fellow pilots, Airborne Acres is the place to be.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <NuxtLink to="/tandem" class="btn-primary">
              Book a Discovery Flight
            </NuxtLink>
            <NuxtLink to="/training" class="btn-secondary">
              Explore Training
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
interface TeamMember {
  name: string
  role: string
  image: string
  bio: string
  phone: string
  email: string
}

const teamMembers: TeamMember[] = [
  {
    name: 'Kayla',
    role: 'Owner',
    image: '/images/kayla.webp',
    bio: "Hi! My name is Kayla and I am the owner/airport manager of Airborne Acres. I am a huge advocate for the aviation community, a full-time jet pilot and a part-time paramotor addict. I'm always excited to welcome new faces into the aviation community!",
    phone: '305-923-4238',
    email: 'ob_aviation@yahoo.com'
  }
]

const selectedMember = ref<TeamMember | null>(null)

const openTeamMember = (member: TeamMember) => {
  selectedMember.value = member
  document.body.style.overflow = 'hidden'
}

const closeTeamMember = () => {
  selectedMember.value = null
  document.body.style.overflow = ''
}

// Handle escape key
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && selectedMember.value) {
    closeTeamMember()
  }
}

useHead({
  title: 'About Us - Airborne Acres',
  meta: [
    { name: 'description', content: 'Learn about Airborne Acres - your paramotor home base. Discover our community, launch zone, and what makes us the perfect place to fly.' }
  ]
})
</script>
