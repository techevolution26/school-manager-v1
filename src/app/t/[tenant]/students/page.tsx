// src/app/tenants/[tenant]/students/page.tsx
import { get } from '@/lib/fetcher'

export default async function StudentsPage({ params }: { params: { tenant: string } }) {
  const { tenant } = await params
  const students = await get<{ id: number; name: string }[]>(`/tenants/${tenant}/students`).catch(() => [])
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Students — {tenant}</h2>
      <ul className="space-y-2">
        {students.map((s) => (
          <li key={s.id} className="p-3 bg-white rounded shadow">{s.name}</li>
        ))}
      </ul>
    </div>
  )
}
