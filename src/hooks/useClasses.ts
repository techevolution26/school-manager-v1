// src/hooks/useClasses.ts
import { useQuery } from '@tanstack/react-query'
import { get } from '@/lib/fetcher'

export function useClasses(tenant: string | undefined) {
  return useQuery({
    queryKey: ['classes', tenant],
    enabled: Boolean(tenant),
    queryFn: async () => {
      return await get<{ id: number; name: string }[]>(`/tenants/${tenant}/classes`)
    },
    staleTime: 1000 * 30,
  })
}
