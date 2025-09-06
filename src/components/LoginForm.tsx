'use client'


import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthProvider'


export default function LoginForm() {
    const { login, loading } = useAuth()
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [tenant, setTenant] = useState('primary')
    const [error, setError] = useState<string | null>(null)


    async function handleSubmit(e?: React.FormEvent) {
        if (e) e.preventDefault()
        setError(null)
        try {
            await login({ email, password, tenant })
            // AuthProvider navigates; optionally you can router.push yourself
        } catch (err: any) {
            console.error(err)
            const msg = err?.payload?.message || err?.message || 'Login failed'
            setError(msg)
        }
    }


    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-white rounded shadow">
            <h2 className="text-xl font-semibold mb-4">Sign in</h2>
            {error && <div className="mb-3 p-2 bg-red-50 text-sm text-red-700 rounded">{error}</div>}


            <label className="block text-sm font-medium">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full p-2 border rounded mb-3" />


            <label className="block text-sm font-medium">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full p-2 border rounded mb-3" />


            <label className="block text-sm font-medium">Tenant</label>
            <select value={tenant} onChange={(e) => setTenant(e.target.value)} className="w-full p-2 border rounded mb-4">
                <option value="primary">primary</option>
                <option value="secondary">secondary</option>
                <option value="university">university</option>
            </select>


            <div className="flex items-center justify-between">
                <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">
                    {loading ? 'Signing in…' : 'Sign in'}
                </button>
                <a className="text-sm text-blue-600 underline" href="/register">Create account</a>
            </div>
        </form>
    )
}