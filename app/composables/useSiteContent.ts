import type { SiteContent, HeroContent, AboutContent, ClassesContent, CommunityContent } from '~/types/content'

export const useSiteContent = () => {
  const client = useSupabaseClient()
  
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchContent = async <T>(key: string): Promise<T | null> => {
    loading.value = true
    error.value = null
    
    try {
      const { data, error: fetchError } = await client
        .from('site_content')
        .select('value')
        .eq('key', key)
        .single()

      if (fetchError) {
        error.value = fetchError.message
        return null
      }

      return data?.value as T
    } catch (e) {
      error.value = 'Failed to fetch content'
      return null
    } finally {
      loading.value = false
    }
  }

  const fetchAllContent = async () => {
    loading.value = true
    error.value = null
    
    try {
      const { data, error: fetchError } = await client
        .from('site_content')
        .select('*')

      if (fetchError) {
        error.value = fetchError.message
        return null
      }

      return data as SiteContent[]
    } catch (e) {
      error.value = 'Failed to fetch content'
      return null
    } finally {
      loading.value = false
    }
  }

  const updateContent = async (key: string, value: Record<string, unknown>): Promise<boolean> => {
    loading.value = true
    error.value = null
    
    try {
      const { error: updateError } = await client
        .from('site_content')
        .update({ value, updated_at: new Date().toISOString() })
        .eq('key', key)

      if (updateError) {
        error.value = updateError.message
        return false
      }

      return true
    } catch (e) {
      error.value = 'Failed to update content'
      return false
    } finally {
      loading.value = false
    }
  }

  // Convenience methods for specific content types
  const getHeroContent = () => fetchContent<HeroContent>('hero')
  const getAboutContent = () => fetchContent<AboutContent>('about')
  const getClassesContent = () => fetchContent<ClassesContent>('classes')
  const getCommunityContent = () => fetchContent<CommunityContent>('community')

  return {
    loading,
    error,
    fetchContent,
    fetchAllContent,
    updateContent,
    getHeroContent,
    getAboutContent,
    getClassesContent,
    getCommunityContent,
  }
}
