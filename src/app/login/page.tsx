// src/app/login/page.tsx
import React from 'react'
import LoginForm from '@/components/LoginForm'

export const metadata = {
  title: 'Login — school_manager'
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Sign in</h1>
        <p className="text-sm text-gray-600 mb-4">Sign in to access your tenant dashboard.</p>
        <LoginForm />
      </div>
    </div>
  )
}
