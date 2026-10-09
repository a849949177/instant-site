export interface GeneratedContent {
  tagline: string
  description: string
  highlights: string[]
  dramaPosters: string[]
  dramaScreenshots: string[]
  testimonials: { name: string; text: string }[]
}

export interface Site {
  id: string
  slug: string
  siteName: string
  appDownloadUrl: string
  appIcon: string
  templateId: string
  privacyUrl?: string
  supportEmail?: string
  adsTxtContent?: string
  customDomain?: string
  generatedContent: GeneratedContent
  createdAt: number
  updatedAt: number
}

export interface Template {
  id: string
  name: string
  description: string
  thumbnail: string
  category: string
  render: (site: Site) => string
}
