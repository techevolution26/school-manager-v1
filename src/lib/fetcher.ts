// src/lib/fetcher.ts
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? 'http://localhost:8000'

function readTokenFromCookie(): string | null {
  if (typeof document === 'undefined') return null
  const m = document.cookie.match(/(?:^|; )sm_token=([^;]+)/)
  return m ? decodeURIComponent(m[1]) : null
}

export async function request<T = any>(path: string, opts: { method?: string; body?: any; headers?: Record<string, string> } = {}) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const url = normalizedPath.startsWith('/api') ? `${API_BASE}${normalizedPath}` : `${API_BASE}/api${normalizedPath}`

  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(opts.headers ?? {}),
  }

  const token = readTokenFromCookie()
  if (token && !headers['Authorization']) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(url, {
    method: opts.method ?? 'GET',
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    credentials: 'include',
  })

  const text = await res.text().catch(() => '')
  const data = text ? (() => { try { return JSON.parse(text) } catch { return text } })() : null

  if (!res.ok) {
    const err: any = new Error((data && (data as any).message) ? (data as any).message : `HTTP ${res.status}`)
    err.status = res.status
    err.payload = data
    throw err
  }

  return data as T
}

// wrappers now accept optional headers where useful
export const get = <T = any>(path: string, headers?: Record<string, string>) => request<T>(path, { method: 'GET', headers })
export const post = <T = any>(path: string, body?: any, headers?: Record<string, string>) => request<T>(path, { method: 'POST', body, headers })
export const patch = <T = any>(path: string, body?: any, headers?: Record<string, string>) => request<T>(path, { method: 'PATCH', body, headers })
export const del = <T = any>(path: string, headers?: Record<string, string>) => request<T>(path, { method: 'DELETE', headers })
