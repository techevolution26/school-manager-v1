import RegisterForm from '@/components/RegisterForm'

export default function RegisterPage() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Register — School Manager</h1>
        <p className="text-sm text-gray-600">Create a new account (will be pending admin approval).</p>
      </header>

      {/* Client component */}
      {/* ts-expect-error Server -> Client prop pass */}
      <RegisterForm defaultTenant="primary" />
    </div>
  )
}
