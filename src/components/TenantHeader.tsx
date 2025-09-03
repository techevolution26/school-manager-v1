// src/components/TenantHeader.tsx
'use client'
import React from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthProvider'

export default function TenantHeader({ tenant }: { tenant: string }) {
  const { user, logout } = useAuth()

  return (
    <header className="bg-white border-b p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="text-xl font-semibold">School Manager — {tenant}</div>

        <nav className="flex items-center gap-4">
          <Link className="text-sm" href={`/t/${tenant}`}>Dashboard</Link>
          <Link className="text-sm" href={`/t/${tenant}/classes`}>Classes</Link>
          <Link className="text-sm" href={`/t/${tenant}/students`}>Students</Link>
          <Link className="text-sm" href="/">Home</Link>
        </nav>

        <div className="ml-4 flex items-center gap-3">
          {user ? (
            <>
              <div className="text-sm">
                <div className="font-medium">{user.username}</div>
                <div className="text-xs text-gray-500">{user.role} • {user.tenant}</div>
              </div>
              <button onClick={logout} className="px-3 py-1 border rounded text-sm">Logout</button>
            </>
          ) : (
            <Link href="/login" className="px-3 py-1 text-sm border rounded">Sign in</Link>
          )}
        </div>
      </div>
    </header>
  )
}
