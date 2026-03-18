'use client'

import { useActionState } from 'react'
import { forgotPassword, type AuthState } from '@/actions/auth'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { StatusBanner } from '@/components/ui/StatusBanner'

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(forgotPassword, undefined as AuthState)

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && (
        <StatusBanner variant="error">{state.error}</StatusBanner>
      )}
      {state?.success && (
        <StatusBanner variant="success">{state.success}</StatusBanner>
      )}
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={state?.fieldErrors?.email?.[0]}
      />
      <Button type="submit" className="w-full" isLoading={isPending} disabled={isPending}>
        Send reset link
      </Button>
    </form>
  )
}
