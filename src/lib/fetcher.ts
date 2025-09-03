// src/lib/fetcher.ts
// Universal helper that works both in Next server components and the browser.
// Use NEXT_PUBLIC_API_BASE to switch backend origin later (can be relative '/api' in dev).

const PUBLIC_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '/api'
const INTERNAL_HOST = process.env.NEXT_INTERNAL_HOST // optional e.g. http://localhost:3000

function resolveBaseForServer() {
  if (/^https?:\/\//.test(PUBLIC_BASE)) return PUBLIC_BASE.replace(/\/$/, '')
  if (INTERNAL_HOST) return INTERNAL_HOST.replace(/\/$/, '') + PUBLIC_BASE
  const port = process.env.PORT ?? '3000'
  return `http://localhost:${port}`.replace(/\/$/, '') + PUBLIC_BASE
}

function getBase() {
  if (typeof window !== 'undefined') return PUBLIC_BASE.replace(/\/$/, '')
  return resolveBaseForServer()
}

function buildUrl(path: string) {
  const base = getBase()
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}

export async function get<T = any>(path: string): Promise<T> {
  const url = buildUrl(path)
  if (typeof window === 'undefined') {
    // eslint-disable-next-line no-console
    console.log(`[fetcher] GET ${url}`)
  }
  const res = await fetch(url, { cache: 'no-store' })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`GET ${url} failed: ${res.status} ${res.statusText} ${text}`)
  }
  return (await res.json()) as T
}

export async function post<T = any>(path: string, body?: any): Promise<T> {
  const url = buildUrl(path)
  const res = await fetch(url, {
    method: 'POST',
    body: body ? JSON.stringify(body) : undefined,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`POST ${url} failed: ${res.status} ${res.statusText} ${text}`)
  }
  return (await res.json()) as T
}
