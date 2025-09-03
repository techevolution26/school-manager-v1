// src/hooks/useStudents.ts
import { useQuery } from '@tanstack/react-query'
import { get } from '@/lib/fetcher'

export function useStudents(tenant: string | undefined) {
    return useQuery({
        queryKey: ['students', tenant],
        enabled: Boolean(tenant),
        queryFn: async () => {
            return await get<{ id: number; name: string }[]>(`/tenants/${tenant}/students`)
        },
        staleTime: 1000 * 30,
    })
}
