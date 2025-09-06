// src/context/AuthProvider.tsx
'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { post } from '@/lib/fetcher'

type Role = 'admin' | 'teacher' | 'student' | 'guardian'

export type User = {
  id: number
  tenant_id?: number
  name: string
  email: string
  role?: string
  roles?: string[] | { id: number; name: string }[]
  status?: string
}

type AuthContextValue = {
  user: User | null
  loading: boolean
  login: (payload: { email: string; password: string; tenant: string; device_name?: string }) => Promise<void>
  logout: (tenant?: string) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function setCookie(name: string, value: string, days = 1) {
  const maxAge = days * 24 * 60 * 60
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}`
}

function deleteCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0`
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // hydrate user from localStorage for client rendering
    try {
      const raw = localStorage.getItem('sm_user')
      if (raw) setUser(JSON.parse(raw))
    } catch (e) {

    }
  }, [])

  async function login(payload: { email: string; password: string; tenant: string; device_name?: string }) {
    setLoading(true)
    try {
      const body = {
        email: payload.email,
        password: payload.password,
        device_name: payload.device_name ?? 'next-web',
      }

      // call backend login (post returns parsed JSON or throws)
      // pass tenant header so IdentifyTenant resolves tenant on the server
      const res = await post('/auth/login', body, { 'X-Tenant-ID': payload.tenant })

      // token might be in access_token or token depending on backend
      const token = res?.access_token ?? res?.token ?? null
      const u = res?.user as User | undefined

      if (token) {
        // dev: persist readable cookie (for server/client fetcher). For prod i'll use  httpOnly cookie (Sanctum).
        setCookie('sm_token', token, 7)
      }

      if (u) {
        setUser(u)
        try {
          localStorage.setItem('sm_user', JSON.stringify(u))
        } catch (e) {
          // ignore
        }
      }

      // navigate to tenant route (we use the tenant slug passed from form)
      const tenantSlug = payload.tenant
      router.push(`/t/${tenantSlug}`)
    } catch (err) {
      // rethrow so UI component can show error
      throw err
    } finally {
      setLoading(false)
    }
  }

  function logout(tenant?: string) {
    setUser(null)
    try { localStorage.removeItem('sm_user') } catch (e) { }
    deleteCookie('sm_token')

    // include tenant header so IdentifyTenant resolves tenant for logout
    const headers: Record<string, string> = tenant ? { 'X-Tenant-ID': tenant } : {}
    fetch(`${process.env.NEXT_PUBLIC_API_BASE ?? 'http://localhost:8000'}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
      headers,
    }).catch(() => { })

    router.push('/')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
