import { AuthCard } from '@/components/auth/AuthCard'
import { AuthFormLayout } from '@/components/auth/AuthFormLayout'
import { ResetPasswordForm } from './ResetPasswordForm'

export const metadata = {
  title: 'Reset password',
  description: 'Set a new password',
}

export default function ResetPasswordPage() {
  return (
    <div className="w-full max-w-md">
      <div className="space-y-8">
        <AuthCard
          title="Set new password"
          description="Enter your new password below"
        >
          <AuthFormLayout footerLinks={[{ href: '/login', label: 'Back to login' }]}>
            <ResetPasswordForm />
          </AuthFormLayout>
        </AuthCard>
      </div>
    </div>
  )
}
