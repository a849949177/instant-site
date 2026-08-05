import type { Site } from '@/types'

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
}): Promise<Site> {
  return await req<Site>('/api/sites', {
    method: 'POST',
    body: JSON.stringify(data)
  })
}

export async function updateSite(
  id: string,
  data: Partial<Omit<Site, 'id' | 'slug' | 'createdAt'>>
): Promise<Site | null> {
  return await req<Site>(`/api/sites/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  })
}

export async function deleteSite(id: string): Promise<void> {
  await req(`/api/sites/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export async function getSite(id: string): Promise<Site | null> {
  try {
    return await req<Site>(`/api/sites/${encodeURIComponent(id)}`)
  } catch (e: any) {
    if (e.status === 404) return null
    throw e
  }
}

export async function getSiteBySlug(slug: string): Promise<Site | null> {
  try {
    const res = await fetch(`/sites/${encodeURIComponent(slug)}.json`)
    if (!res.ok) return null
    return (await res.json()) as Site
  } catch {
    return null
  }
}

export async function getAllSites(): Promise<Site[]> {
  return await req<Site[]>('/api/sites')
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
