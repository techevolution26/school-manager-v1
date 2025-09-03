// src/app/tenants/[tenant]/layout.tsx
import React from 'react'
import TenantHeader from '@/components/TenantHeader'

export default async function TenantLayout({
    children,
    params,
}: {
    children: React.ReactNode
    params: { tenant: string } | Promise<{ tenant: string }>
}) {
    const { tenant } = await params

    return (
        <div className="min-h-screen">
            {/* client header can read auth and show logout */}
            {/* ts-expect-error Server -> Client prop: params passed as prop to client component */}
            <TenantHeader tenant={tenant} />

            <main className="max-w-6xl mx-auto p-6">{children}</main>
        </div>
    )
}
