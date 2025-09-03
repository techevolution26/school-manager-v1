// src/lib/tenant.ts

export function getTenantFromPath(pathname: string | undefined) {
    if (!pathname) return 'public'
    const parts = pathname.split('/').filter(Boolean)
    if (parts[0] === 't' && parts[1]) return parts[1]
    return 'public'
}