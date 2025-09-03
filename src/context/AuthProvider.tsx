// src/context/AuthProvider.tsx
'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { post } from '@/lib/fetcher'

type Role = 'admin' | 'teacher' | 'student' | 'guardian'

export type User = {
  username: string
  role: Role
  tenant: string
}

type AuthContextValue = {
  user: User | null
  loading: boolean
  login: (payload: { username: string; tenant: string; role: Role }) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // load from localStorage (dev only) so client knows user
    try {
      const raw = localStorage.getItem('sm_user')
      if (raw) setUser(JSON.parse(raw))
    } catch (err) {
      // ignore
    }
  }, [])

  async function login(payload: { username: string; tenant: string; role: Role }) {
    setLoading(true)
    try {
      // call mock API which sets a cookie (httpOnly) and returns the user object
      const res = await post('/auth/login', payload)
      // res should include the user object for client-side convenience
      const u = res?.user as User | undefined
      if (u) {
        setUser(u)
        try {
          localStorage.setItem('sm_user', JSON.stringify(u))
        } catch (e) { }
      }
      // navigate to tenant dashboard
      router.push(`/t/${payload.tenant}`)
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    setUser(null)
    try {
      localStorage.removeItem('sm_user')
    } catch (e) { }
    // clear cookie via client route (not strictly necessary in mock)
    fetch('/api/auth/logout', { method: 'POST' }).catch(() => { })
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
