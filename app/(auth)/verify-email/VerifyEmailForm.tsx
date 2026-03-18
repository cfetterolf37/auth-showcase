'use client'

import { useActionState } from 'react'
import { resendVerification } from '@/actions/auth'
import { Button } from '@/components/ui/Button'
import { StatusBanner } from '@/components/ui/StatusBanner'

export function VerifyEmailForm({ email }: { email?: string }) {
  const [state, formAction, isPending] = useActionState(resendVerification, undefined)

  if (!email) return null

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="email" value={email} />
      {state?.error && (
        <StatusBanner variant="error">{state.error}</StatusBanner>
      )}
      {state?.success && (
        <StatusBanner variant="success">{state.success}</StatusBanner>
      )}
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Didn't receive the email? Check your spam folder or resend.
      </p>
      <Button type="submit" variant="outline" className="w-full" isLoading={isPending} disabled={isPending}>
        Resend verification email
      </Button>
    </form>
  )
}
