// src/app/tenants/[tenant]/layout.tsx
import React from 'react'
import TenantHeader from '@/components/TenantHeader'

export default async function TenantLayout({
    children,
    params,
}: {
    children: React.ReactNode
    params: { tenant: any } | Promise<{ tenant: any }>
}) {
    // await because Next might pass params as a Promise in some setups
    const p = await params
    const raw = p?.tenant

    // Normalize tenant to a string slug (defensive)
    let tenantSlug = ''
    if (typeof raw === 'string') {
        tenantSlug = decodeURIComponent(raw)
    } else if (raw && typeof raw === 'object') {
        // object may be a Tenant model/record — try common fields
        tenantSlug = (raw.subdomain ?? raw.slug ?? raw.name ?? raw.id ?? '') + ''
    }

    return (
        <div className="min-h-screen">
            {/* pass only the normalized string slug to the client header */}
            {/* ts-expect-error Server -> Client prop: params passed as prop to client component */}
            <TenantHeader tenant={tenantSlug} />

            <main className="max-w-6xl mx-auto p-6">{children}</main>
        </div>
    )
}
