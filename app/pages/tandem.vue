<template>
  <div>
    <!-- Hero Section -->
    <section class="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0">
        <img 
          src="/images/gallery-3.webp" 
          alt="Tandem paramotor flight over Lake Ontario" 
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-earth-900/60 via-earth-900/40 to-earth-900"></div>
      </div>
      <div class="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span class="inline-block px-4 py-2 bg-sky-500 text-cream-50 text-sm font-semibold rounded-full mb-6">
          No Experience Required
        </span>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-cream-50 mb-6">
          Tandem Discovery Flight
        </h1>
        <p class="text-xl md:text-2xl text-cream-200 mb-8 max-w-2xl mx-auto">
          Experience the thrill of powered paragliding with a certified instructor — your first step into the world of flight
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#book" class="btn-primary text-lg px-8 py-4">
            Book Your Flight — $200
          </a>
          <a href="#details" class="btn-secondary text-lg px-8 py-4">
            Learn More
          </a>
        </div>
      </div>
    </section>

    <!-- What is a Discovery Flight -->
    <section id="details" class="py-20 bg-cream-100">
      <div class="section-container">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span class="inline-block text-sky-600 font-semibold mb-4 tracking-wider uppercase text-sm">What to Expect</span>
            <h2 class="text-3xl md:text-4xl text-earth-900 mb-6 font-bold">
              What is a Discovery Flight?
            </h2>
            <p class="text-lg text-earth-600 leading-relaxed mb-6">
              A discovery flight is your first, hands-on introduction to paramotoring. Fly tandem with a certified instructor to feel what powered paragliding is really like — and see the world from above before committing to training or equipment.
            </p>
            <p class="text-lg text-earth-600 leading-relaxed mb-8">
              It's the perfect way to find out if paramotor flight is right for you, in a safe, controlled, and unforgettable experience.
            </p>
            
            <div class="grid sm:grid-cols-2 gap-4">
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-earth-900">Safe & Controlled</h4>
                  <p class="text-earth-600 text-sm">Fly with experienced, certified instructors</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-earth-900">Stunning Views</h4>
                  <p class="text-earth-600 text-sm">Scenic Lake Ontario from above</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-earth-900">No Commitment</h4>
                  <p class="text-earth-600 text-sm">Try before you commit to training</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-earth-900">Unforgettable</h4>
                  <p class="text-earth-600 text-sm">A memory that lasts a lifetime</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="relative">
            <div class="aspect-[4/3] rounded-rustic-lg overflow-hidden shadow-rustic-lg">
              <img 
                src="/images/tandem-training.webp" 
                alt="Tandem flight preparation" 
                class="w-full h-full object-cover"
              />
            </div>
            <div class="absolute -bottom-6 -left-6 bg-white rounded-rustic-lg shadow-rustic-lg p-6">
              <div class="text-4xl font-bold text-sky-600">$200</div>
              <div class="text-earth-600">per person</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- What's Included -->
    <section class="py-20 bg-earth-900">
      <div class="section-container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl text-cream-50 mb-4 font-bold">What's Included</h2>
          <p class="text-xl text-cream-200">Everything you need for an amazing first flight</p>
        </div>
        
        <div class="grid md:grid-cols-4 gap-6 mb-12">
          <div class="bg-earth-800 rounded-rustic-lg p-6 text-center border border-earth-700">
            <div class="w-14 h-14 mx-auto mb-4 rounded-full bg-sky-500/20 flex items-center justify-center">
              <svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 class="text-cream-50 font-semibold mb-2">Safety Briefing</h3>
            <p class="text-cream-300 text-sm">Ground safety overview before takeoff</p>
          </div>
          
          <div class="bg-earth-800 rounded-rustic-lg p-6 text-center border border-earth-700">
            <div class="w-14 h-14 mx-auto mb-4 rounded-full bg-sky-500/20 flex items-center justify-center">
              <svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 class="text-cream-50 font-semibold mb-2">Equipment Overview</h3>
            <p class="text-cream-300 text-sm">Learn about the gear and how it works</p>
          </div>
          
          <div class="bg-earth-800 rounded-rustic-lg p-6 text-center border border-earth-700">
            <div class="w-14 h-14 mx-auto mb-4 rounded-full bg-sky-500/20 flex items-center justify-center">
              <svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-cream-50 font-semibold mb-2">Scenic Flight</h3>
            <p class="text-cream-300 text-sm">Beautiful views of Lake Ontario</p>
          </div>
          
          <div class="bg-earth-800 rounded-rustic-lg p-6 text-center border border-earth-700">
            <div class="w-14 h-14 mx-auto mb-4 rounded-full bg-sky-500/20 flex items-center justify-center">
              <svg class="w-7 h-7 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h3 class="text-cream-50 font-semibold mb-2">Free Reschedule</h3>
            <p class="text-cream-300 text-sm">Weather cancellations rescheduled free</p>
          </div>
        </div>

        <!-- Group Discount -->
        <div class="bg-gradient-to-r from-sky-600 to-sky-700 rounded-rustic-lg p-8 text-center">
          <div class="flex items-center justify-center gap-3 mb-2">
            <svg class="w-8 h-8 text-cream-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h3 class="text-2xl font-bold text-cream-50">Bring a Friend & Save!</h3>
          </div>
          <p class="text-cream-100 text-lg">Book 2 or more flights on the same day and get <span class="font-bold">$25 off each flight</span></p>
        </div>
      </div>
    </section>

    <!-- Who It's For -->
    <section class="py-20 bg-cream-200">
      <div class="section-container">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl text-earth-900 mb-4 font-bold">Who It's For</h2>
          <p class="text-xl text-earth-600">A discovery flight is perfect for...</p>
        </div>
        
        <div class="grid md:grid-cols-4 gap-6">
          <div class="bg-white rounded-rustic-lg p-6 text-center shadow-rustic">
            <div class="text-4xl mb-4">🌟</div>
            <h3 class="text-earth-900 font-semibold mb-2">First-Time Flyers</h3>
            <p class="text-earth-600 text-sm">Never been in the air? This is the perfect introduction.</p>
          </div>
          <div class="bg-white rounded-rustic-lg p-6 text-center shadow-rustic">
            <div class="text-4xl mb-4">🤔</div>
            <h3 class="text-earth-900 font-semibold mb-2">The Curious</h3>
            <p class="text-earth-600 text-sm">Wondering what paramotoring is all about? Find out firsthand.</p>
          </div>
          <div class="bg-white rounded-rustic-lg p-6 text-center shadow-rustic">
            <div class="text-4xl mb-4">🎁</div>
            <h3 class="text-earth-900 font-semibold mb-2">Gift Givers</h3>
            <p class="text-earth-600 text-sm">An unforgettable gift for the adventurer in your life.</p>
          </div>
          <div class="bg-white rounded-rustic-lg p-6 text-center shadow-rustic">
            <div class="text-4xl mb-4">🎓</div>
            <h3 class="text-earth-900 font-semibold mb-2">Future Students</h3>
            <p class="text-earth-600 text-sm">Considering training? Try it first before you commit.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Requirements -->
    <section class="py-20 bg-cream-100">
      <div class="section-container">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-12">
            <h2 class="text-3xl md:text-4xl text-earth-900 mb-4 font-bold">Requirements & Restrictions</h2>
            <p class="text-xl text-earth-600">A few things to know before you fly</p>
          </div>
          
          <div class="bg-white rounded-rustic-lg shadow-rustic-lg overflow-hidden">
            <div class="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-cream-200">
              <div class="p-6 text-center">
                <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-rust-100 flex items-center justify-center">
                  <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                </div>
                <h3 class="text-earth-900 font-bold text-lg mb-2">Weight Limit</h3>
                <p class="text-earth-600">Maximum 230 lbs</p>
              </div>
              <div class="p-6 text-center">
                <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-rust-100 flex items-center justify-center">
                  <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 class="text-earth-900 font-bold text-lg mb-2">Age Requirement</h3>
                <p class="text-earth-600">18+ (or with guardian)</p>
              </div>
              <div class="p-6 text-center">
                <div class="w-12 h-12 mx-auto mb-4 rounded-full bg-rust-100 flex items-center justify-center">
                  <svg class="w-6 h-6 text-rust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  </svg>
                </div>
                <h3 class="text-earth-900 font-bold text-lg mb-2">Safety First</h3>
                <p class="text-earth-600">No drugs or alcohol</p>
              </div>
            </div>
          </div>
          
          <div class="mt-8 bg-amber-50 border border-amber-200 rounded-rustic-lg p-6">
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h4 class="font-semibold text-amber-800 mb-1">Weather Dependent</h4>
                <p class="text-amber-700 text-sm">Flights depend on wind and weather conditions. If your flight is canceled due to safety concerns, you will be rescheduled at no charge.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-20 bg-cream-200">
      <div class="section-container">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-12">
            <h2 class="text-3xl md:text-4xl text-earth-900 mb-4 font-bold">Frequently Asked Questions</h2>
          </div>
          
          <div class="space-y-4">
            <div class="bg-white rounded-rustic-lg shadow-rustic p-6">
              <h3 class="text-earth-900 font-semibold mb-2">How long is the flight?</h3>
              <p class="text-earth-600">Flight duration varies based on conditions, but typically ranges from 15-30 minutes in the air, plus ground briefing beforehand.</p>
            </div>
            <div class="bg-white rounded-rustic-lg shadow-rustic p-6">
              <h3 class="text-earth-900 font-semibold mb-2">What should I wear?</h3>
              <p class="text-earth-600">Wear comfortable clothes and closed-toe shoes. Dress in layers as it can be cooler at altitude. We recommend long pants.</p>
            </div>
            <div class="bg-white rounded-rustic-lg shadow-rustic p-6">
              <h3 class="text-earth-900 font-semibold mb-2">What if the weather is bad?</h3>
              <p class="text-earth-600">Safety is our priority. If weather conditions aren't suitable for flying, we'll reschedule your flight at no additional cost.</p>
            </div>
            <div class="bg-white rounded-rustic-lg shadow-rustic p-6">
              <h3 class="text-earth-900 font-semibold mb-2">Can I bring my phone/camera?</h3>
              <p class="text-earth-600">We recommend securing any loose items, but yes, you can bring a phone or GoPro if properly secured. Ask your instructor for tips.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA / Booking -->
    <section id="book" class="py-20 bg-earth-900">
      <div class="section-container">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl text-cream-50 mb-4 font-bold">Ready to Fly?</h2>
          <p class="text-xl text-cream-200 mb-8">Book your tandem discovery flight today and experience the freedom of flight</p>
          
          <div class="bg-earth-800 rounded-rustic-lg p-8 border border-earth-700">
            <div class="text-5xl font-bold text-sky-400 mb-2">$200</div>
            <p class="text-cream-300 mb-6">per person • Group discounts available</p>
            
            <a href="mailto:info@airborneacres.com?subject=Tandem Discovery Flight Booking" class="btn-primary text-lg px-8 py-4 w-full block mb-4">
              Book Now
            </a>
            <p class="text-cream-400 text-sm">Or call/text to schedule your flight</p>
          </div>
          
          <div class="mt-8">
            <p class="text-cream-300">Loved your flight? Ready for more?</p>
            <NuxtLink to="/training" class="text-rust-400 font-semibold hover:text-rust-300 transition-colors inline-flex items-center gap-2 mt-2">
              Learn about our pilot training program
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
  title: 'Tandem Discovery Flight | Airborne Acres',
  ogTitle: 'Tandem Discovery Flight | Airborne Acres',
  description: 'Experience the thrill of paramotoring with a tandem discovery flight over Lake Ontario. No experience needed. $200 per person.',
  ogDescription: 'Experience the thrill of paramotoring with a tandem discovery flight over Lake Ontario. No experience needed. $200 per person.',
})
</script>
