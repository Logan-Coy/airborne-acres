<template>
  <div>
    <HeroSection :content="heroContent" />
    <AboutSection :content="aboutContent" />
    <ClassesSection :content="classesContent" />
    <CommunitySection :content="communityContent" />
  </div>
</template>

<script setup lang="ts">
import type { HeroContent, AboutContent, ClassesContent, CommunityContent } from '~/types/content'

// Static content - edit directly here for now
// When ready for CMS, uncomment the Supabase fetching below
const heroContent: HeroContent = {
  headline: 'Soar Above the Ordinary',
  subheadline: 'Experience the freedom of powered paragliding at Airborne Acres',
  cta_text: 'Start Your Pilot Journey',
  cta_link: '#classes'
}

const aboutContent: AboutContent = {
  title: 'Welcome to Airborne Acres',
  content: "Airborne Acres is a paramotor community based in western New York, built by and for people who love to fly. Whether you're a seasoned pilot or just curious about getting into the sport, you'll find a welcoming crew, shared knowledge, and plenty of opportunities to get in the air. We are located right in between Buffalo and Rochester New York on beautiful Lake Ontario."
}

const classesContent: ClassesContent = {
  title: 'Training Packages',
  subtitle: 'From first flight to confident pilot',
  packages: [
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
}

const communityContent: CommunityContent = {
  title: 'The Airborne Acres Lifestyle',
  subtitle: 'Join a community of adventurers',
  features: [
    { title: 'Sunrise Launches', description: 'Start your day soaring through golden morning light' },
    { title: 'Fire Pit Gatherings', description: 'Share stories and plan adventures with fellow pilots' },
    { title: 'X-Country Missions', description: 'Explore breathtaking landscapes on group expeditions' },
    { title: 'Pilot Network', description: 'Connect with experienced mentors and flying buddies' }
  ]
}

/* 
  ============================================
  SUPABASE CMS INTEGRATION (for later)
  ============================================
  To enable dynamic content from Supabase:
  
  1. Run the seed SQL in supabase/schema.sql
  2. Replace the static content above with:
  
  const { getHeroContent, getAboutContent, getClassesContent, getCommunityContent } = useSiteContent()
  
  const heroContent = ref<HeroContent | null>(null)
  const aboutContent = ref<AboutContent | null>(null)
  const classesContent = ref<ClassesContent | null>(null)
  const communityContent = ref<CommunityContent | null>(null)
  
  onMounted(async () => {
    const [hero, about, classes, community] = await Promise.all([
      getHeroContent(),
      getAboutContent(),
      getClassesContent(),
      getCommunityContent()
    ])
    
    heroContent.value = hero
    aboutContent.value = about
    classesContent.value = classes
    communityContent.value = community
  })
*/

useSeoMeta({
  title: 'Airborne Acres | Paramotoring Training & Community',
  ogTitle: 'Airborne Acres | Paramotoring Training & Community',
  description: 'Start your pilot journey at Airborne Acres. Paramotoring training, sunrise launches, and a welcoming community of adventurers.',
  ogDescription: 'Start your pilot journey at Airborne Acres. Paramotoring training, sunrise launches, and a welcoming community of adventurers.',
})
</script>
