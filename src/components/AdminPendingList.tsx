// src/components/AdminPendingList.tsx
'use client'

import React, { useEffect, useState } from 'react'
import { get, patch } from '@/lib/fetcher'
import { useAuth } from '@/context/AuthProvider'

type UserItem = {
    id: number
    name: string
    email: string
    role?: string
    status?: string
}

export default function AdminPendingList({ tenant }: { tenant: string }) {
    const { user } = useAuth()
    const [users, setUsers] = useState<UserItem[] | null>(null)
    const [loading, setLoading] = useState(false)
    const [actionId, setActionId] = useState<number | null>(null)
    const [error, setError] = useState<string | null>(null)

    // normalize tenant into string slug
    const safeTenant = ((): string => {
        if (!tenant) return ''
        try {
            const dec = decodeURIComponent(tenant)
            return (dec ?? '').trim()
        } catch {
            return (tenant ?? '').toString().trim()
        }
    })()

    // compute current role safely
    const currentRole = (() => {
        if (!user) return undefined
        const r = (user as any).roles
        if (Array.isArray(r) && r.length > 0) {
            const first = r[0]
            return typeof first === 'string' ? first : (first?.name ?? (user as any).role)
        }
        return (user as any).role
    })()

    // compute isAdmin in a guarded way (no access to user.roles if user is null)
    const isAdmin = (() => {
        if (!user) return false
        if (Array.isArray((user as any).roles)) {
            return (user as any).roles.some((r: any) => (typeof r === 'string' ? r === 'admin' : r?.name === 'admin'))
        }
        return (user as any).role === 'admin'
    })()

    async function fetchPending() {
        setError(null)
        setLoading(true)
        if (!safeTenant) {
            setError('Invalid tenant identifier — cannot query backend')
            setUsers([])
            setLoading(false)
            return
        }

        try {
            const data = await get<UserItem[]>(`/admin/users/pending`, { 'X-Tenant-ID': safeTenant })
            setUsers(data)
        } catch (err: any) {
            console.error('fetchPending error', err)
            setError(err?.payload?.message || err?.message || 'Failed to load pending users')
            setUsers([])
        } finally {
            setLoading(false)
        }
    }

    async function approve(userId: number) {
        setActionId(userId)
        try {
            await patch(`/admin/users/${userId}`, { status: 'active' }, { 'X-Tenant-ID': safeTenant })
            await fetchPending()
        } catch (err: any) {
            console.error('approve err', err)
            setError(err?.payload?.message || err?.message || 'Approve failed')
        } finally {
            setActionId(null)
        }
    }

    async function suspend(userId: number) {
        setActionId(userId)
        try {
            await patch(`/admin/users/${userId}`, { status: 'suspended' }, { 'X-Tenant-ID': safeTenant })
            await fetchPending()
        } catch (err: any) {
            console.error('suspend err', err)
            setError(err?.payload?.message || err?.message || 'Suspend failed')
        } finally {
            setActionId(null)
        }
    }

    useEffect(() => {
        fetchPending()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [safeTenant])

    if (loading && users === null) {
        return <div className="p-4 bg-white rounded shadow">Loading pending users…</div>
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Pending users</h3>
                <div>
                    <button onClick={fetchPending} className="px-3 py-1 border rounded text-sm">Refresh</button>
                </div>
            </div>

            {error && <div className="mb-3 p-2 bg-red-50 text-red-700 rounded">{error}</div>}

            {!users || users.length === 0 ? (
                <div className="p-3 bg-yellow-50 rounded">No pending users</div>
            ) : (
                <div className="space-y-3">
                    {users.map((u) => (
                        <div key={u.id} className="p-3 bg-white rounded shadow flex items-center justify-between">
                            <div>
                                <div className="font-medium">{u.name}</div>
                                <div className="text-xs text-gray-500">{u.email} • {u.role ?? '—'}</div>
                            </div>

                            {isAdmin ? (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => approve(u.id)}
                                        disabled={actionId === u.id}
                                        className="px-3 py-1 bg-green-600 text-white rounded text-sm"
                                    >
                                        {actionId === u.id ? 'Approving…' : 'Approve'}
                                    </button>
                                    <button
                                        onClick={() => suspend(u.id)}
                                        disabled={actionId === u.id}
                                        className="px-3 py-1 bg-yellow-500 text-white rounded text-sm"
                                    >
                                        {actionId === u.id ? 'Processing…' : 'Suspend'}
                                    </button>
                                </div>
                            ) : (
                                <div className="text-xs text-gray-500">No permission</div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
