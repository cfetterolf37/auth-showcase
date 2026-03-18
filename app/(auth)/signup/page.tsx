import { AuthCard } from '@/components/auth/AuthCard'
import { AuthFormLayout } from '@/components/auth/AuthFormLayout'
import { SignUpForm } from './SignUpForm'
import { SocialSignIn } from '@/components/auth/SocialSignIn'

export const metadata = {
  title: 'Sign up',
  description: 'Create a new account',
}

export default function SignUpPage() {
  return (
    <div className="w-full max-w-md">
      <div className="space-y-8">
        <AuthCard
          title="Create an account"
          description="Enter your details to get started"
        >
          <AuthFormLayout footerLinks={[{ href: '/login', label: 'Already have an account?' }]}>
            <SignUpForm />
            <SocialSignIn />
          </AuthFormLayout>
        </AuthCard>
      </div>
    </div>
  )
}
