'use client'

import { useActionState } from 'react'
import { resetPassword } from '@/actions/auth'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { StatusBanner } from '@/components/ui/StatusBanner'

export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState(resetPassword, undefined)

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && (
        <StatusBanner variant="error">{state.error}</StatusBanner>
      )}
      <Input
        label="New password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        placeholder="At least 8 characters, 1 letter, 1 number"
        error={state?.fieldErrors?.password?.[0]}
      />
      <Input
        label="Confirm password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        required
        error={state?.fieldErrors?.confirmPassword?.[0]}
      />
      <Button type="submit" className="w-full" isLoading={isPending} disabled={isPending}>
        Update password
      </Button>
    </form>
  )
}
