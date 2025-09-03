// src/hooks/useTenants.ts
import { useQuery } from '@tanstack/react-query'
import { get } from '@/lib/fetcher'

export function useTenants() {
  return useQuery({
    queryKey: ['tenants'],
    queryFn: async () => {
      return await get<{ id: string; name: string }[]>('/tenants')
    },
    staleTime: 1000 * 60, // optional per-hook override
  })
}
