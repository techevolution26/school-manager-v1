// src/app/tenants/[tenant]/classes/page.tsx
import { get } from '@/lib/fetcher'

export default async function ClassesPage({ params }: { params: { tenant: string } }) {
  const { tenant } = await params
  const classes = await get<{ id: number; name: string }[]>(`/tenants/${tenant}/classes`).catch(() => [])
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Classes — {tenant}</h2>
      <ul className="space-y-2">
        {classes.map((c) => (
          <li key={c.id} className="p-3 bg-white rounded shadow">{c.name}</li>
        ))}
      </ul>
    </div>
  )
}
