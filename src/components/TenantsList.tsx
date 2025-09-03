// src/components/TenantsList.tsx
'use client'

import React from 'react'
import Link from 'next/link'
import { useTenants } from '@/hooks/useTenants'

export default function TenantsList() {
    const { data: tenants, error, isLoading } = useTenants()

    if (isLoading) return <div className="p-4 bg-white rounded shadow">Loading tenants…</div>
    if (error) return <div className="p-4 bg-red-100 rounded">Error loading tenants</div>

    return (
        <div className="space-y-2">
            {tenants && tenants.length > 0 ? (
                tenants.map((t) => (
                    <div key={t.id} className="p-3 bg-white rounded shadow flex items-center justify-between">
                        <div>
                            <div className="font-medium">{t.name}</div>
                            <div className="text-xs text-gray-500">/t/{t.id}</div>
                        </div>
                        <div>
                            <Link href={`/t/${t.id}`} className="text-sm underline mr-2">Open</Link>
                            <Link href={`/t/${t.id}/classes`} className="text-sm underline">Classes</Link>
                        </div>
                    </div>
                ))
            ) : (
                <div className="p-3 bg-yellow-50 rounded">No tenants found</div>
            )}
        </div>
    )
}
