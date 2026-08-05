import { ref } from 'vue'

export const isLoggedIn = ref<boolean | null>(null)
export const currentUser = ref<string | null>(null)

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

export async function login(username: string, password: string): Promise<boolean> {
  try {
    const r = await req<{ ok: boolean; username: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    })
    isLoggedIn.value = !!r.ok
    currentUser.value = r.username || null
    return !!r.ok
  } catch (e: any) {
    isLoggedIn.value = false
    currentUser.value = null
    return false
  }
}

export async function logout(): Promise<void> {
  try {
    await req('/api/auth/logout', { method: 'POST', body: '{}' })
  } catch {}
  isLoggedIn.value = false
  currentUser.value = null
}

export async function checkAuth(): Promise<boolean> {
  try {
    const r = await req<{ ok: boolean; username?: string }>('/api/auth/check')
    isLoggedIn.value = !!r.ok
    currentUser.value = r.ok ? r.username || 'admin' : null
    return !!r.ok
  } catch {
    isLoggedIn.value = false
    currentUser.value = null
    return false
  }
}
