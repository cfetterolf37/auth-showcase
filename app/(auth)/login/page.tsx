import { Suspense } from 'react'
import Link from 'next/link'
import { LoginForm } from './LoginForm'
import { AuthCard } from '@/components/auth/AuthCard'
import { AuthFormLayout } from '@/components/auth/AuthFormLayout'
import { SocialSignIn } from '@/components/auth/SocialSignIn'

export const metadata = {
  title: 'Log in',
  description: 'Log in to your account',
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string; message?: string; error?: string }>
}) {
  return (
    <div className="w-full max-w-md">
      <div className="space-y-8">
        <Suspense fallback={null}>
          <LoginPageContent searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  )
}

async function LoginPageContent({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string; message?: string; error?: string }>
}) {
  const params = await searchParams
  return (
    <AuthCard
      title="Welcome back"
      description="Enter your credentials to access your account"
    >
      <AuthFormLayout footerLinks={[{ href: '/signup', label: 'Create an account' }]}>
        {params.message === 'password-updated' && (
          <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200">
            Password updated. You can now log in.
          </div>
        )}
        {(params.error === 'auth' || params.error === 'google') && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-900/30 dark:text-red-200">
            {params.error === 'google'
              ? 'Google sign-in failed. Please try again.'
              : 'Authentication failed. Please try again.'}
          </div>
        )}
        <LoginForm redirectTo={params.redirectTo} />
        <SocialSignIn />
      </AuthFormLayout>
    </AuthCard>
  )
}
