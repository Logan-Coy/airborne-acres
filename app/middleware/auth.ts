export default defineNuxtRouteMiddleware((to) => {
  const user = useSupabaseUser()
  
  // Protect all /admin routes except /admin/login
  if (to.path.startsWith('/admin') && to.path !== '/admin/login') {
    if (!user.value) {
      return navigateTo('/admin/login')
    }
  }
})
