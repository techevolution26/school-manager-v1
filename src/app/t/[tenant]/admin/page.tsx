// src/app/t/[tenant]/admin/page.tsx
import AdminPendingList from '@/components/AdminPendingList'

export default async function AdminPage({ params }: { params: { tenant: string } }) {
    // decode to avoid encoded values (safe)
    const awaitedParams = await params
    const tenant = decodeURIComponent(awaitedParams.tenant ?? '')
    return (
        <div className="max-w-5xl mx-auto p-6">
            <header className="mb-6">
                <h1 className="text-2xl font-bold">Admin — Pending users</h1>
                <p className="text-sm text-gray-600">Tenant: <span className="font-medium">{tenant}</span></p>
            </header>

            {/* Client component needs tenant prop */}
            {/* ts-expect-error Server -> Client prop pass */}
            <AdminPendingList tenant={tenant} />
        </div>
    )
}
