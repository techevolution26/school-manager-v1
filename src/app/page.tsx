// src/app/page.tsx
import Link from 'next/link'
import TenantsList from '@/components/TenantsList'

export default async function Page() {
  return (
    <div className="max-w-5xl mx-auto p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">school_manager</h1>
        <p className="text-sm text-gray-600 mt-1">
          Admin frontend — quick links and tenant overview. Use the Tenants list to open the tenant dashboard.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2 mb-8">
        <NavCard title="Marketing" href="/marketing" desc="Public landing / marketing page (SSG / ISR candidate)" />
        <NavCard title="Tenant dashboard (example)" href="/t/primary" desc="Tenant dashboard (SSR server component)" />
        <NavCard title="Classes (tenant)" href="/t/primary/classes" desc="Classes list (server fetch from /api)" />
        <NavCard title="Students (tenant)" href="/t/primary/students" desc="Students list (server fetch from /api)" />
        <NavCard title="Tenants API" href="/api/tenants" desc="Server route that returns available tenants (JSON)" />
        <NavCard title="Auth API" href="/api/auth/login" desc="Authentication endpoint (POST) — use client form to sign in" />
      </section>

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-3">Tenants</h2>
        <TenantsList />
      </div>

      <footer className="mt-10 text-xs text-gray-500">
        Tip: Change <code>NEXT_PUBLIC_API_BASE</code> in <code>.env.local</code> to point at a real backend when ready.
      </footer>
    </div>
  )
}

function NavCard({ title, href, desc }: { title: string; href: string; desc: string }) {
  return (
    <Link href={href} className="block p-4 bg-white rounded shadow hover:shadow-lg transition">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-gray-600 mt-1">{desc}</div>
      <div className="text-xs text-blue-600 mt-3">Open →</div>
    </Link>
  )
}
