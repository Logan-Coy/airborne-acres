export interface SiteContent {
  id: number
  key: string
  value: Record<string, unknown>
  updated_at: string
}

export interface HeroContent {
  headline: string
  subheadline: string
  cta_text: string
  cta_link: string
}

export interface AboutContent {
  title: string
  content: string
}

export interface ClassPackage {
  name: string
  price: string
  description: string
  features: string[]
  featured: boolean
}

export interface ClassesContent {
  title: string
  subtitle: string
  packages: ClassPackage[]
}

export interface CommunityFeature {
  title: string
  description: string
}

export interface CommunityContent {
  title: string
  subtitle: string
  features: CommunityFeature[]
}
