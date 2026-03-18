'use client'

import { useActionState } from 'react'
import { signUp } from '@/actions/auth'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { StatusBanner } from '@/components/ui/StatusBanner'

export function SignUpForm() {
  const [state, formAction, isPending] = useActionState(signUp, undefined)

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && (
        <StatusBanner variant="error">{state.error}</StatusBanner>
      )}
      <Input
        label="Full name"
        name="fullName"
        type="text"
        autoComplete="name"
        placeholder="Jane Doe"
        error={state?.fieldErrors?.fullName?.[0]}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={state?.fieldErrors?.email?.[0]}
      />
      <Input
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        placeholder="At least 8 characters, 1 letter, 1 number"
        error={state?.fieldErrors?.password?.[0]}
      />
      <Button type="submit" className="w-full" isLoading={isPending} disabled={isPending}>
        Sign up
      </Button>
    </form>
  )
}
