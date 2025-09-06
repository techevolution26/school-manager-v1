// src/components/TenantHeader.tsx
'use client'
import React from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthProvider'

export default function TenantHeader({ tenant }: { tenant: string }) {
  const { user, logout } = useAuth()

  //  display name
  const displayName = (user?.name ?? user?.email ?? 'Guest')

  // roles might be an array of strings OR objects {id,name,...} (defensive)
  function firstRoleName() {
    if (!user) return undefined
    const r = (user as any).roles
    if (Array.isArray(r) && r.length > 0) {
      const first = r[0]
      return typeof first === 'string' ? first : (first?.name ?? first?.role ?? undefined)
    }
    // fallback to `role` column
    return (user as any).role
  }

  const roleName = firstRoleName()
  const isAdmin = roleName === 'admin' || (Array.isArray((user as any)?.roles) && (user as any).roles.some((x: any) => (typeof x === 'string' ? x === 'admin' : x?.name === 'admin')))

  async function handleLogout() {
    // send tenant slug so backend IdentifyTenant resolves tenant for logout
    try {
      await logout(tenant)
    } catch (err) {
      // ignore; logout may still clear client state
      console.error('logout error', err)
    }
  }

  return (
    <header className="bg-white border-b p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="text-xl font-semibold">School Manager — {tenant || '—'}</div>

        <nav className="flex items-center gap-4">
          <Link className="text-sm" href={`/t/${tenant}`}>Dashboard</Link>
          <Link className="text-sm" href={`/t/${tenant}/classes`}>Classes</Link>
          <Link className="text-sm" href={`/t/${tenant}/students`}>Students</Link>
          <Link className="text-sm" href="/">Home</Link>
          {isAdmin && (
            <Link className="text-sm font-medium text-red-600" href={`/t/${tenant}/admin`}>admin</Link>
          )}
        </nav>

        <div className="ml-4 flex items-center gap-3">
          {user ? (
            <>
              <div className="text-sm">
                <div className="font-medium">{displayName}</div>
                <div className="text-xs text-gray-500">{roleName ?? '—'}</div>
              </div>
              <button onClick={handleLogout} className="px-3 py-1 border rounded text-sm">Logout</button>
            </>
          ) : (
            <Link href="/login" className="px-3 py-1 text-sm border rounded">Sign in</Link>
          )}
        </div>
      </div>
    </header>
  )
}
