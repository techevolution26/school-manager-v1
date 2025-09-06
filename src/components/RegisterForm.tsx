'use client'

import React, { useState } from 'react'
import { post } from '@/lib/fetcher'
import { useRouter } from 'next/navigation'

export default function RegisterForm({ defaultTenant = 'primary' }: { defaultTenant?: string }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [tenant, setTenant] = useState(defaultTenant)
  const [role, setRole] = useState<'student' | 'teacher' | 'guardian'>('student')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault()
    setError(null)
    setMessage(null)

    if (password !== passwordConfirm) {
      setError('Password and confirmation do not match.')
      return
    }

    setLoading(true)
    try {
      const body = {
        name,
        email,
        password,
        password_confirmation: passwordConfirm,
        role
      }
      // post accepts optional headers as third arg
      const res = await post('/auth/register', body, { 'X-Tenant-ID': tenant })

      // backend returns { pending: true, message: 'Your account is pending approval.' }
      if (res && res.pending) {
        setMessage(res.message || 'Account created and pending approval. Wait for an admin to approve it.')
        // optional: redirect to login after a few seconds
        // setTimeout(() => router.push('/login'), 2500)
      } else {
        setMessage('Account created. Check your email or wait for approval.')
      }
    } catch (err: any) {
      console.error('register error', err)
      const msg = err?.payload?.message || err?.message || 'Registration failed'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Create Account</h2>

      {message && <div className="mb-3 p-2 bg-green-50 text-green-800 rounded">{message}</div>}
      {error && <div className="mb-3 p-2 bg-red-50 text-red-800 rounded">{error}</div>}

      <label className="block text-sm font-medium">Full name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border rounded mb-3" required />

      <label className="block text-sm font-medium">Email</label>
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full p-2 border rounded mb-3" required />

      <label className="block text-sm font-medium">Password</label>
      <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full p-2 border rounded mb-3" required />

      <label className="block text-sm font-medium">Confirm password</label>
      <input value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)} type="password" className="w-full p-2 border rounded mb-3" required />

      <label className="block text-sm font-medium">Tenant</label>
      <select value={tenant} onChange={(e) => setTenant(e.target.value)} className="w-full p-2 border rounded mb-3">
        <option value="primary">primary</option>
        <option value="secondary">secondary</option>
        <option value="university">university</option>
      </select>

      <label className="block text-sm font-medium">Role</label>
      <select value={role} onChange={(e) => setRole(e.target.value as any)} className="w-full p-2 border rounded mb-4">
        <option value="student">student</option>
        <option value="teacher">teacher</option>
        <option value="guardian">guardian</option>
      </select>

      <div className="flex items-center justify-between">
        <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">
          {loading ? 'Creating…' : 'Create account'}
        </button>
        <a className="text-sm text-blue-600 underline" href="/login">Sign in</a>
      </div>
    </form>
  )
}
