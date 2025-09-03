// src/components/LoginForm.tsx
'use client'

import React, { useState } from 'react'
import { useAuth } from '@/context/AuthProvider'

export default function LoginForm() {
    const { login, loading } = useAuth()
    const [username, setUsername] = useState('dev-user')
    const [tenant, setTenant] = useState('primary')
    const [role, setRole] = useState<'admin' | 'teacher' | 'student' | 'guardian'>('admin')

    async function handleSubmit(e?: React.FormEvent) {
        if (e) e.preventDefault()
        await login({ username, tenant, role })
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-sm">
            <label className="text-sm font-medium">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="p-2 border rounded" />

            <label className="text-sm font-medium">Tenant</label>
            <select value={tenant} onChange={(e) => setTenant(e.target.value)} className="p-2 border rounded">
                <option value="primary">primary</option>
                <option value="secondary">secondary</option>
                <option value="university">university</option>
            </select>

            <label className="text-sm font-medium">Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value as any)} className="p-2 border rounded">
                <option value="admin">admin</option>
                <option value="teacher">teacher</option>
                <option value="student">student</option>
                <option value="guardian">guardian</option>
            </select>

            <div className="pt-2">
                <button type="submit" className="px-3 py-2 bg-blue-600 text-white rounded" disabled={loading}>
                    {loading ? 'Signing in…' : 'Sign in'}
                </button>
            </div>
        </form>
    )
}
