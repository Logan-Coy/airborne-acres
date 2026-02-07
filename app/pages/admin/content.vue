<template>
  <div>
    <!-- Loading state -->
    <div v-if="loading && !allContent.length" class="flex items-center justify-center py-20">
      <div class="flex items-center gap-3 text-white/60">
        <svg class="animate-spin w-6 h-6" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Loading content...</span>
      </div>
    </div>
    
    <!-- Content sections -->
    <div v-else class="space-y-8">
      <!-- Success message -->
      <Transition
        enter-active-class="transition-all duration-300"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-300"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="successMessage" class="bg-green-500/10 border border-green-500/20 rounded-lg p-4 flex items-center gap-3">
          <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-green-400">{{ successMessage }}</p>
        </div>
      </Transition>
      
      <!-- Hero Section Editor -->
      <div class="glass-card p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-semibold text-white">Hero Section</h2>
          <button 
            @click="saveSection('hero')" 
            :disabled="saving === 'hero'"
            class="px-4 py-2 rounded-lg bg-safety-500 text-white font-medium hover:bg-safety-600 transition-colors disabled:opacity-50"
          >
            {{ saving === 'hero' ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
        
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-white/80 mb-2">Headline</label>
            <input
              v-model="heroData.headline"
              type="text"
              class="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-safety-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-white/80 mb-2">CTA Button Text</label>
            <input
              v-model="heroData.cta_text"
              type="text"
              class="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-safety-500"
            />
          </div>
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-white/80 mb-2">Subheadline</label>
            <textarea
              v-model="heroData.subheadline"
              rows="2"
              class="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-safety-500 resize-none"
            ></textarea>
          </div>
        </div>
      </div>
      
      <!-- About Section Editor -->
      <div class="glass-card p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-semibold text-white">About Section</h2>
          <button 
            @click="saveSection('about')" 
            :disabled="saving === 'about'"
            class="px-4 py-2 rounded-lg bg-safety-500 text-white font-medium hover:bg-safety-600 transition-colors disabled:opacity-50"
          >
            {{ saving === 'about' ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
        
        <div class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-white/80 mb-2">Section Title</label>
            <input
              v-model="aboutData.title"
              type="text"
              class="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-safety-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-white/80 mb-2">About Content</label>
            <textarea
              v-model="aboutData.content"
              rows="5"
              class="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-safety-500 resize-none"
            ></textarea>
          </div>
        </div>
      </div>
      
      <!-- Classes Section Editor -->
      <div class="glass-card p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-semibold text-white">Training Packages</h2>
          <button 
            @click="saveSection('classes')" 
            :disabled="saving === 'classes'"
            class="px-4 py-2 rounded-lg bg-safety-500 text-white font-medium hover:bg-safety-600 transition-colors disabled:opacity-50"
          >
            {{ saving === 'classes' ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
        
        <div class="space-y-6">
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-white/80 mb-2">Section Title</label>
              <input
                v-model="classesData.title"
                type="text"
                class="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-safety-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-white/80 mb-2">Subtitle</label>
              <input
                v-model="classesData.subtitle"
                type="text"
                class="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-safety-500"
              />
            </div>
          </div>
          
          <!-- Package cards -->
          <div class="space-y-4">
            <h3 class="text-sm font-medium text-white/60 uppercase tracking-wider">Packages</h3>
            
            <div 
              v-for="(pkg, index) in classesData.packages" 
              :key="index"
              class="p-4 rounded-lg bg-white/5 border border-white/10"
              :class="{ 'border-safety-500/50': pkg.featured }"
            >
              <div class="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label class="block text-xs font-medium text-white/60 mb-1">Package Name</label>
                  <input
                    v-model="pkg.name"
                    type="text"
                    class="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-safety-500"
                  />
                </div>
                <div>
                  <label class="block text-xs font-medium text-white/60 mb-1">Price</label>
                  <input
                    v-model="pkg.price"
                    type="text"
                    class="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-safety-500"
                  />
                </div>
              </div>
              <div class="mb-4">
                <label class="block text-xs font-medium text-white/60 mb-1">Description</label>
                <input
                  v-model="pkg.description"
                  type="text"
                  class="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-safety-500"
                />
              </div>
              <div class="mb-4">
                <label class="block text-xs font-medium text-white/60 mb-1">Features (one per line)</label>
                <textarea
                  :value="pkg.features.join('\n')"
                  @input="pkg.features = ($event.target as HTMLTextAreaElement).value.split('\n').filter(f => f.trim())"
                  rows="3"
                  class="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-safety-500 resize-none"
                ></textarea>
              </div>
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  v-model="pkg.featured"
                  class="w-4 h-4 rounded bg-white/5 border-white/20 text-safety-500 focus:ring-safety-500"
                />
                <span class="text-sm text-white/80">Featured package</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SiteContent, HeroContent, AboutContent, ClassesContent, ClassPackage } from '~/types/content'

definePageMeta({
  layout: 'admin'
})

const { fetchAllContent, updateContent, loading } = useSiteContent()

const allContent = ref<SiteContent[]>([])
const saving = ref<string | null>(null)
const successMessage = ref('')

// Reactive data for each section
const heroData = reactive<HeroContent>({
  headline: '',
  subheadline: '',
  cta_text: '',
  cta_link: '#classes'
})

const aboutData = reactive<AboutContent>({
  title: '',
  content: ''
})

const classesData = reactive<ClassesContent>({
  title: '',
  subtitle: '',
  packages: []
})

onMounted(async () => {
  const content = await fetchAllContent()
  if (content) {
    allContent.value = content
    
    // Populate reactive data
    const hero = content.find(c => c.key === 'hero')?.value as HeroContent
    if (hero) {
      heroData.headline = hero.headline || ''
      heroData.subheadline = hero.subheadline || ''
      heroData.cta_text = hero.cta_text || ''
      heroData.cta_link = hero.cta_link || '#classes'
    }
    
    const about = content.find(c => c.key === 'about')?.value as AboutContent
    if (about) {
      aboutData.title = about.title || ''
      aboutData.content = about.content || ''
    }
    
    const classes = content.find(c => c.key === 'classes')?.value as ClassesContent
    if (classes) {
      classesData.title = classes.title || ''
      classesData.subtitle = classes.subtitle || ''
      classesData.packages = classes.packages || []
    }
  }
})

const saveSection = async (section: string) => {
  saving.value = section
  successMessage.value = ''
  
  let data: Record<string, unknown>
  
  switch (section) {
    case 'hero':
      data = { ...heroData }
      break
    case 'about':
      data = { ...aboutData }
      break
    case 'classes':
      data = { 
        title: classesData.title,
        subtitle: classesData.subtitle,
        packages: classesData.packages 
      }
      break
    default:
      return
  }
  
  const success = await updateContent(section, data)
  
  if (success) {
    successMessage.value = `${section.charAt(0).toUpperCase() + section.slice(1)} section updated successfully!`
    setTimeout(() => {
      successMessage.value = ''
    }, 3000)
  }
  
  saving.value = null
}
</script>
