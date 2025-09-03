// src/app/layout.tsx
import './globals.css'
import React from 'react'
import Providers from './providers'
import { AuthProvider } from '@/context/AuthProvider'

export const metadata = {
  title: 'school_manager',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* AuthProvider is a client component; OK to include here */}
        {/* Providers is a client component — it can wrap AuthProvider and app UI */}
        <Providers>
          <AuthProvider>
            {children}
          </AuthProvider>
        </Providers>
      </body>
    </html>
  )
}
