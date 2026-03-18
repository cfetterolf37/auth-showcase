import Link from 'next/link'
import { AuthCard } from '@/components/auth/AuthCard'
import { AuthFormLayout } from '@/components/auth/AuthFormLayout'
import { ForgotPasswordForm } from './ForgotPasswordForm'

export const metadata = {
  title: 'Forgot password',
  description: 'Reset your password',
}

export default function ForgotPasswordPage() {
  return (
    <div className="w-full max-w-md">
      <div className="space-y-8">
        <AuthCard
          title="Reset password"
          description="Enter your email and we'll send you a reset link"
        >
          <AuthFormLayout footerLinks={[{ href: '/login', label: 'Back to login' }]}>
            <ForgotPasswordForm />
          </AuthFormLayout>
        </AuthCard>
      </div>
    </div>
  )
}
