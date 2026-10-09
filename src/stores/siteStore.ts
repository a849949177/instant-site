import type { Site } from '@/types'

const LOCAL_POSTERS = [
  '/assets/images/poster-01-urban-romance.png',
  '/assets/images/poster-02-costume.png',
  '/assets/images/poster-03-thriller.png',
  '/assets/images/poster-04-youth-sweet.png',
  '/assets/images/poster-05-revenge.png',
  '/assets/images/poster-06-xianxia.png'
]

const LOCAL_SCREENSHOTS = [
  '/assets/images/screenshot-01-player.png',
  '/assets/images/screenshot-02-category.png',
  '/assets/images/screenshot-03-homepage.png'
]

const LOCAL_ICONS = [
  '/assets/images/app-icon-01-clapper.png',
  '/assets/images/app-icon-02-goldplay.png',
  '/assets/images/app-icon-03-kawaii.png',
  '/assets/images/app-icon-04-neonmystery.png',
  '/assets/images/app-icon-05-warmhome.png',
  '/assets/images/app-icon-06-classicgold.png'
]

function normalizeImage(url: string, type: 'icon' | 'poster' | 'screenshot') {
  if (!url?.includes('coresg-normal.trae.ai')) return url
  if (type === 'poster') return LOCAL_POSTERS[0]
  if (type === 'screenshot') return LOCAL_SCREENSHOTS[0]
  return LOCAL_ICONS[0]
}

function normalizeSite(site: Site): Site {
  const posters = site.generatedContent?.dramaPosters || []
  const screenshots = site.generatedContent?.dramaScreenshots || []

  return {
    ...site,
    appIcon: normalizeImage(site.appIcon, 'icon'),
    generatedContent: {
      ...site.generatedContent,
      dramaPosters: posters.some(x => x?.includes('coresg-normal.trae.ai')) ? [...LOCAL_POSTERS] : posters,
      dramaScreenshots: screenshots.some(x => x?.includes('coresg-normal.trae.ai')) ? [...LOCAL_SCREENSHOTS] : screenshots
    }
  }
}

async function req<T = any>(url: string, opts: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...opts,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(opts.headers || {})
    }
  })
  if (!res.ok) {
    const msg = await res.text().catch(() => '')
    const err = new Error(msg || `HTTP ${res.status}`)
    ;(err as any).status = res.status
    throw err
  }
  return await res.json()
}

export async function createSite(data: {
  siteName: string
  appDownloadUrl: string
  appIcon: string
  templateId: string
  privacyUrl?: string
  supportEmail?: string
  adsTxtContent?: string
  customDomain?: string
}): Promise<Site> {
  return normalizeSite(await req<Site>('/api/sites', {
    method: 'POST',
    body: JSON.stringify(data)
  }))
}

export async function updateSite(
  id: string,
  data: Partial<Omit<Site, 'id' | 'slug' | 'createdAt'>>
): Promise<Site | null> {
  return normalizeSite(await req<Site>(`/api/sites/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }))
}

export async function deleteSite(id: string): Promise<void> {
  await req(`/api/sites/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export async function getSite(id: string): Promise<Site | null> {
  try {
    return normalizeSite(await req<Site>(`/api/sites/${encodeURIComponent(id)}`))
  } catch (e: any) {
    if (e.status === 404) return null
    throw e
  }
}

export async function getSiteBySlug(slug: string): Promise<Site | null> {
  try {
    const res = await fetch(`/sites/${encodeURIComponent(slug)}.json`)
    if (!res.ok) return null
    return normalizeSite((await res.json()) as Site)
  } catch {
    return null
  }
}

export async function getSiteByCurrentDomain(): Promise<Site | null> {
  try {
    const res = await fetch('/api/site-by-current-domain', { credentials: 'include' })
    if (!res.ok) return null
    const data = await res.json() as any
    return data?.site ? normalizeSite(data.site as Site) : null
  } catch {
    return null
  }
}

export async function getAllSites(): Promise<Site[]> {
  return (await req<Site[]>('/api/sites')).map(normalizeSite)
}

export async function exportAllAsJson(): Promise<string> {
  const data = await req<any>('/api/sites/export', { method: 'POST', body: '{}' })
  return JSON.stringify(data, null, 2)
}

export async function importFromJson(jsonStr: string): Promise<{ imported: number; skipped: number }> {
  let payload: any
  try {
    payload = JSON.parse(jsonStr)
  } catch {
    throw new Error('JSON格式无效')
  }
  return await req('/api/sites/import', {
    method: 'POST',
    body: JSON.stringify(payload)
  })
}
