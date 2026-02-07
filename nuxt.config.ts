// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/supabase', '@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  supabase: {
    redirect: false, // We'll handle redirects manually for more control
  },
  app: {
    head: {
      title: 'Airborne Acres | Paramotoring Training & Community',
      meta: [
        { name: 'description', content: 'Start your pilot journey at Airborne Acres. Paramotoring training, sunrise launches, and a welcoming community.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },
})