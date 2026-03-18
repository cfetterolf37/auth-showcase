import { Suspense } from 'react'
import Link from 'next/link'
import { AuthCard } from '@/components/auth/AuthCard'
import { AuthFormLayout } from '@/components/auth/AuthFormLayout'
import { VerifyEmailForm } from './VerifyEmailForm'

export const metadata = {
  title: 'Verify email',
  description: 'Verify your email address',
}

export default function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; error?: string }>
}) {
  return (
    <div className="w-full max-w-md">
      <div className="space-y-8">
        <Suspense fallback={null}>
          <VerifyEmailContent searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  )
}

async function VerifyEmailContent({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; error?: string }>
}) {
  const params = await searchParams
  const email = params.email ? decodeURIComponent(params.email) : undefined
  const linkExpired = params.error === 'link_expired'

  return (
    <AuthCard
      title={linkExpired ? 'Link expired' : 'Check your email'}
      description={
        linkExpired
          ? 'That verification link was already used or expired. Many email clients scan links automatically—try resending and use a different email (e.g. personal Gmail) or click the new link right away.'
          : email
            ? `We sent a verification link to ${email}`
            : 'We sent a verification link to your email address'
      }
    >
      <AuthFormLayout
        footerLinks={
          linkExpired
            ? [
                { href: '/signup', label: 'Sign up again' },
                { href: '/login', label: 'Back to login' },
              ]
            : [{ href: '/login', label: 'Back to login' }]
        }
      >
        <VerifyEmailForm email={email} />
      </AuthFormLayout>
    </AuthCard>
  )
}
