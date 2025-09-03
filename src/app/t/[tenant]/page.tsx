// src/app/tenants/[tenant]/page.tsx
import { get } from '@/lib/fetcher'
import Link from 'next/link'

export default async function TenantDashboard({ params }: { params: { tenant: string } }) {
  const { tenant } = await params

  // example server fetches using the helper (safe in server runtime)
  // keep them simple for now (mock routes respond)
  const classes = await get<{ id: number; name: string }[]>(`/tenants/${tenant}/classes`).catch(() => [])
  const students = await get<{ id: number; name: string }[]>(`/tenants/${tenant}/students`).catch(() => [])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">{tenant} — Dashboard</h1>
      <p className="text-sm text-gray-600 mb-6">Quick overview (mock data)</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Classes</div>
          <div className="text-2xl font-semibold">{classes.length}</div>
          <div className="mt-2"><Link href={`/t/${tenant}/classes`} className="text-xs underline">Manage classes</Link></div>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Students</div>
          <div className="text-2xl font-semibold">{students.length}</div>
          <div className="mt-2"><Link href={`/t/${tenant}/students`} className="text-xs underline">View students</Link></div>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Announcements</div>
          <div className="text-2xl font-semibold">—</div>
          <div className="mt-2"><Link href={`/t/${tenant}/announcements`} className="text-xs underline">See announcements</Link></div>
        </div>
      </div>
    </div>
  )
}
