<template>
  <div>
    <!-- Hero Section -->
    <section class="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0">
        <img 
          src="/images/traning-2-high.webp" 
          alt="Paramotor training at Airborne Acres" 
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-earth-900/60 via-earth-900/40 to-earth-900"></div>
      </div>
      <div class="relative z-10 text-center px-4 max-w-4xl mx-auto pt-48 pb-12 md:pt-0 md:pb-0">
        <span class="inline-block px-4 py-2 bg-rust-500 text-cream-50 text-sm font-semibold rounded-full mb-6">
          2026 Classes Now Open
        </span>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-cream-50 mb-6">
          Learn to Fly
        </h1>
        <p class="text-xl md:text-2xl text-cream-200 mb-8 max-w-2xl mx-auto">
          Become a confident, certified paramotor pilot with our comprehensive training program
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#schedule" class="btn-rust-secondary">
            View 2026 Schedule
          </a>
        </div>
      </div>
    </section>

    <!-- Program Overview -->
    <section id="details" class="py-28 bg-cream-100">
      <div class="section-container">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span class="inline-block text-rust-600 font-semibold mb-4 tracking-wider uppercase text-sm">Complete Training Program</span>
            <h2 class="text-3xl md:text-4xl text-earth-900 mb-6 font-bold">
              Want to Learn How to Paramotor?
            </h2>
            <p class="text-lg text-earth-600 leading-relaxed mb-6">
              Our intensive training program will take you from complete beginner to confident, independent pilot. With experienced instructors, quality equipment, and a supportive community, you'll learn everything you need to fly safely and enjoy the sport for years to come.
            </p>
            <p class="text-lg text-earth-600 leading-relaxed mb-8">
              All equipment is provided — just show up with closed-toe shoes and a great attitude for learning!
            </p>
            
            <div class="grid sm:grid-cols-2 gap-4">
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-full bg-rust-100 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-earth-900">10-14 Days</h4>
                  <p class="text-earth-600 text-sm">Intensive hands-on training</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-full bg-rust-100 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-earth-900">Safety First</h4>
                  <p class="text-earth-600 text-sm">Comprehensive safety training</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-full bg-rust-100 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-earth-900">Small Classes</h4>
                  <p class="text-earth-600 text-sm">Personal attention & mentorship</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-full bg-rust-100 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-earth-900">Community Access</h4>
                  <p class="text-earth-600 text-sm">Join our pilot network for life</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="relative">
            <div class="aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
              <img 
                src="/images/hangar-class.webp" 
                alt="Training class in session" 
                class="w-full h-full object-cover"
              />
            </div>
            <div class="absolute -bottom-6 -left-6 bg-cream-50 rounded-xl shadow-lg overflow-hidden">
              <div class="h-1.5 bg-gradient-to-r from-rust-400 to-rust-600"></div>
              <div class="p-6">
                <div class="text-4xl font-bold text-rust-600">$3,000</div>
                <div class="text-earth-600">all-inclusive</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- What's Included -->
    <section class="py-28 bg-cream-200">
      <div class="section-container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl text-earth-900 mb-4 font-bold">Everything You Need</h2>
          <p class="text-xl text-earth-600">Your $3,000 covers it all — no hidden costs</p>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div class="bg-cream-50 rounded-xl overflow-hidden shadow-lg h-full">
            <div class="h-1.5 bg-gradient-to-r from-rust-400 to-rust-600"></div>
            <div class="p-6 text-center">
            <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-rust-500/10 flex items-center justify-center">
              <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 class="text-earth-900 font-semibold mb-2">Ground School</h3>
            <p class="text-earth-600 text-sm">Master aerodynamics, weather, and airspace regulations.</p>
            </div>
          </div>
          
          <div class="bg-cream-50 rounded-xl overflow-hidden shadow-lg h-full">
            <div class="h-1.5 bg-gradient-to-r from-rust-400 to-rust-600"></div>
            <div class="p-6 text-center">
            <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-rust-500/10 flex items-center justify-center">
              <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <h3 class="text-earth-900 font-semibold mb-2">Ground Handling</h3>
            <p class="text-earth-600 text-sm">Learn to control the wing safely on the ground.</p>
            </div>
          </div>
          
          <div class="bg-cream-50 rounded-xl overflow-hidden shadow-lg h-full">
            <div class="h-1.5 bg-gradient-to-r from-rust-400 to-rust-600"></div>
            <div class="p-6 text-center">
            <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-rust-500/10 flex items-center justify-center">
              <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h3 class="text-earth-900 font-semibold mb-2">Solo Flights</h3>
            <p class="text-earth-600 text-sm">Complete 25+ supervised flights during training.</p>
            </div>
          </div>
          
          <div class="bg-cream-50 rounded-xl overflow-hidden shadow-lg h-full">
            <div class="h-1.5 bg-gradient-to-r from-rust-400 to-rust-600"></div>
            <div class="p-6 text-center">
            <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-rust-500/10 flex items-center justify-center">
              <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <h3 class="text-earth-900 font-semibold mb-2">Weather Training</h3>
            <p class="text-earth-600 text-sm">Make smart go/no-go decisions based on conditions.</p>
            </div>
          </div>
          
          <div class="bg-cream-50 rounded-xl overflow-hidden shadow-lg h-full">
            <div class="h-1.5 bg-gradient-to-r from-rust-400 to-rust-600"></div>
            <div class="p-6 text-center">
            <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-rust-500/10 flex items-center justify-center">
              <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 class="text-earth-900 font-semibold mb-2">All Equipment</h3>
            <p class="text-earth-600 text-sm">Motors, wings, helmets, and radios all provided.</p>
            </div>
          </div>
          
          <div class="bg-cream-50 rounded-xl overflow-hidden shadow-lg h-full">
            <div class="h-1.5 bg-gradient-to-r from-rust-400 to-rust-600"></div>
            <div class="p-6 text-center">
            <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-rust-500/10 flex items-center justify-center">
              <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 class="text-earth-900 font-semibold mb-2">Community</h3>
            <p class="text-earth-600 text-sm">Join our active network of local pilots for life.</p>
            </div>
          </div>
        </div>

        <!-- Deposit Info -->
        <div class="bg-gradient-to-r from-rust-600 to-rust-700 rounded-xl p-8 text-center max-w-2xl mx-auto">
          <h3 class="text-2xl font-bold text-cream-50 mb-2">Reserve Your Spot</h3>
          <p class="text-cream-100 text-lg mb-4">$1,000 deposit to secure your class date</p>
          <p class="text-cream-200 text-sm">(Deposit is included in the $3,000 total — not an additional fee)</p>
        </div>
      </div>
    </section>

    <!-- Class Schedule -->
    <section id="schedule" class="py-28 bg-earth-900">
      <div class="section-container">
        <div class="text-center mb-12">
          <span class="inline-block text-rust-400 font-semibold mb-4 tracking-wider uppercase text-sm">Limited Availability</span>
          <h2 class="text-3xl md:text-4xl text-cream-50 mb-4 font-bold">2026 Class Schedule</h2>
          <p class="text-xl text-cream-200 max-w-2xl mx-auto">Only 6 classes per year — spots fill up fast!</p>
        </div>
        
        <div class="max-w-4xl mx-auto">
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="bg-earth-800 rounded-xl p-6 border border-earth-700 shadow-lg">
              <div class="text-sm text-rust-400 font-semibold mb-1">Class 1 • 14 Days</div>
              <div class="text-xl font-bold text-cream-50 mb-2">Apr 17 – May 1</div>
              <p class="text-cream-200 text-sm">Extended spring session</p>
            </div>
            <div class="bg-earth-800 rounded-xl p-6 border border-earth-700 shadow-lg">
              <div class="text-sm text-rust-400 font-semibold mb-1">Class 2 • 14 Days</div>
              <div class="text-xl font-bold text-cream-50 mb-2">May 22 – Jun 5</div>
              <p class="text-cream-200 text-sm">Late spring session</p>
            </div>
            <div class="bg-earth-800 rounded-xl p-6 border border-earth-700 shadow-lg">
              <div class="text-sm text-rust-400 font-semibold mb-1">Class 3 • 10 Days</div>
              <div class="text-xl font-bold text-cream-50 mb-2">Jun 20 – Jun 30</div>
              <p class="text-cream-200 text-sm">Prime summer weather</p>
            </div>
            <div class="bg-earth-800 rounded-xl p-6 border border-earth-700 shadow-lg">
              <div class="text-sm text-rust-400 font-semibold mb-1">Class 4 • 10 Days</div>
              <div class="text-xl font-bold text-cream-50 mb-2">Jul 24 – Aug 2</div>
              <p class="text-cream-200 text-sm">Peak summer session</p>
            </div>
            <div class="bg-earth-800 rounded-xl p-6 border border-earth-700 shadow-lg">
              <div class="text-sm text-rust-400 font-semibold mb-1">Class 5 • 10 Days</div>
              <div class="text-xl font-bold text-cream-50 mb-2">Aug 21 – Aug 30</div>
              <p class="text-cream-200 text-sm">Late summer session</p>
            </div>
            <div class="bg-earth-800 rounded-xl p-6 border border-earth-700 shadow-lg">
              <div class="text-sm text-rust-400 font-semibold mb-1">Class 6 • 14 Days</div>
              <div class="text-xl font-bold text-cream-50 mb-2">Sep 4 – Sep 18</div>
              <p class="text-cream-200 text-sm">Extended fall session</p>
            </div>
          </div>
          
          <div class="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-6">
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 class="font-semibold text-amber-800 mb-1">How the Schedule Works</h4>
                <p class="text-amber-700 text-sm">Early and late season classes are 14 days (weather is less predictable). Mid-summer classes are 10 days. We train from mid-afternoon until sunset every day, weather permitting.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-28 bg-cream-100">
      <div class="section-container">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-12">
            <h2 class="text-3xl md:text-4xl text-earth-900 mb-4 font-bold">Frequently Asked Questions</h2>
          </div>
          
          <div class="space-y-4">
            <div 
              v-for="(faq, index) in faqs" 
              :key="index"
              class="bg-cream-50 rounded-xl shadow-md overflow-hidden transition-all duration-300"
              :class="{ 'shadow-lg': activeFaqIndex === index }"
            >
              <button 
                @click="toggleFaq(index)"
                class="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <h3 class="text-earth-900 font-semibold text-lg">{{ faq.question }}</h3>
                <div 
                  class="w-8 h-8 rounded-full bg-rust-100 text-rust-600 flex items-center justify-center transition-transform duration-300 pointer-events-none flex-shrink-0 ml-4"
                  :class="{ 'rotate-180': activeFaqIndex === index }"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              
              <div 
                class="grid transition-[grid-template-rows] duration-300 ease-in-out"
                :class="activeFaqIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
              >
                <div class="overflow-hidden">
                  <div class="px-6 pb-6 pt-0 text-earth-600 leading-relaxed border-t border-cream-100/50">
                    {{ faq.answer }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA / Apply -->
    <section id="apply" class="py-28 bg-earth-900">
      <div class="section-container">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl text-cream-50 mb-4 font-bold">Ready to Become a Pilot?</h2>
          <p class="text-xl text-cream-200 mb-8">Reserve your spot in one of our 2026 training classes</p>
          
          <div class="bg-earth-800 rounded-xl p-8 border border-earth-700">
            <div class="text-5xl font-bold text-rust-400 mb-2">$3,000</div>
            <p class="text-cream-300 mb-2">All-inclusive training program</p>
            <p class="text-cream-400 text-sm mb-6">$1,000 deposit to reserve • Only 6 classes per year</p>
            
            <div class="flex justify-center mb-4">
              <a href="mailto:info@airborneacres.com?subject=Training Class Inquiry" class="btn-rust-secondary">
                Reserve Your Spot
              </a>
            </div>
            <p class="text-cream-400 text-sm">Questions? Reach out — we're happy to help</p>
          </div>
          
          <div class="mt-8">
            <p class="text-cream-300">Not ready to commit? Try a discovery flight first!</p>
            <NuxtLink to="/tandem" class="text-sky-400 font-semibold hover:text-sky-300 transition-colors inline-flex items-center gap-2 mt-2">
              Book a tandem flight for $200
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Paramotor Training | Learn to Fly | Airborne Acres',
  ogTitle: 'Paramotor Training | Learn to Fly | Airborne Acres',
  description: 'Learn to paramotor with our comprehensive 10-14 day training program. $3,000 all-inclusive. 2026 classes now open. Western New York.',
  ogDescription: 'Learn to paramotor with our comprehensive 10-14 day training program. $3,000 all-inclusive. 2026 classes now open. Western New York.',
})

const activeFaqIndex = ref<number | null>(null)

const faqs = [
  {
    question: 'Do I need to buy equipment before the class?',
    answer: 'No! All equipment is provided and included in the price. You don\'t need to purchase anything beforehand. We\'ll help you choose the right gear for you after training if you decide to continue flying.'
  },
  {
    question: 'What\'s the typical day like during training?',
    answer: 'We start mid-afternoon and train until sunset. This is when conditions are typically best for learning. Expect a mix of ground school, ground handling practice, and flying (weather permitting).'
  },
  {
    question: 'Why are some classes 10 days and some 14 days?',
    answer: 'Weather in early spring and late fall is less predictable, so we schedule extra days to ensure you get enough flying time. Mid-summer classes have more reliable weather, so 10 days is typically sufficient.'
  },
  {
    question: 'What if weather cancels a training day?',
    answer: 'Weather days happen! That\'s why our class dates span multiple days. We work around weather to ensure you complete your training. Safety always comes first.'
  },
  {
    question: 'Is the deposit refundable?',
    answer: 'The deposit secures your spot in the class. Please contact us to discuss our cancellation policy and any specific circumstances.'
  },
  {
    question: 'What do I need to bring?',
    answer: 'Just closed-toe shoes and a good attitude! We recommend comfortable clothes you can move in. We provide all training equipment.'
  }
]

const toggleFaq = (index: number) => {
  activeFaqIndex.value = activeFaqIndex.value === index ? null : index
}
</script>
